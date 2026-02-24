import { GoogleGenerativeAI } from '@google/generative-ai';
import { supabase } from './supabase';
import type { TerminalLog, ApiCall, AnalysisResult, RiskAnalysis } from '../types';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY || '');

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const now = () => new Date().toISOString();

export async function performAnalysis(
    file: File,
    email: string,
    contractType: string,
    onLog: (log: TerminalLog) => void,
    onApiCall: (call: ApiCall) => void,
    onProgress: (progress: number) => void,
): Promise<AnalysisResult> {
    const startTime = Date.now();

    // 1. Upload to Supabase Storage
    onLog({ time: now(), icon: '📄', message: `Uploading contract: ${file.name}`, type: 'loading' });
    onProgress(10);

    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
    const filePath = fileName; // Upload to the root of the bucket

    const { data: uploadData, error: uploadError } = await supabase.storage
        .from('contracts')
        .upload(filePath, file, {
            contentType: file.type,
            upsert: true
        });

    if (uploadError) {
        console.error('Supabase Upload Detailed Error:', uploadError);
        onLog({
            time: now(),
            icon: '❌',
            message: `Upload failed: ${uploadError.message}. Details: ${JSON.stringify(uploadError)}`,
            type: 'error'
        });
        throw uploadError;
    }

    const { data: { publicUrl } } = supabase.storage.from('contracts').getPublicUrl(filePath);
    onLog({ time: now(), icon: '✅', message: `File uploaded to ${filePath}`, type: 'success' });
    onProgress(20);

    onApiCall({
        endpoint: 'supabase/storage/upload',
        method: 'POST',
        duration: 0,
        status: 200,
        request: { bucket: 'contracts', path: filePath },
        response: { publicUrl }
    });

    // 2. OCR with Gemini
    onLog({ time: now(), icon: '🔍', message: 'Extracting text with Gemini 2.0...', type: 'loading' });
    onProgress(40);

    let extractedText = "";
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const reader = new FileReader();
        const fileBase64Promise = new Promise<string>((resolve) => {
            reader.onload = () => resolve((reader.result as string).split(',')[1]);
            reader.readAsDataURL(file);
        });
        const fileBase64 = await fileBase64Promise;

        const result = await model.generateContent([
            {
                inlineData: {
                    data: fileBase64,
                    mimeType: file.type || "application/pdf"
                }
            },
            { text: "Extract all text from this contract. Be precise." }
        ]);
        extractedText = result.response.text();
        onLog({ time: now(), icon: '✅', message: 'Text extraction complete', type: 'success' });
    } catch (err: any) {
        onLog({ time: now(), icon: '❌', message: `OCR failed: ${err.message}`, type: 'error' });
        throw err;
    }
    onProgress(60);

    // 3. Analysis with Groq (Llama 3.3)
    onLog({ time: now(), icon: '🤖', message: 'Analyzing contract with Llama 3.3...', type: 'loading' });

    let analysis: any;
    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: `You are a legal expert analyzer. Analyze the provided contract text and return a JSON object following this EXACT structure:
            {
              "contractData": {
                "parties": [{"name": "string", "role": "string", "address": "string"}],
                "dates": {"effective_date": "string", "expiration_date": "string", "notice_period": "string"},
                "payment": {"amount": "string", "schedule": "string", "method": "string", "currency": "string"},
                "obligations": {"party_a": ["string"], "party_b": ["string"]},
                "termination": {"conditions": ["string"], "notice_required": "string", "penalties": "string"},
                "liability": {"limitation": "string", "indemnification": "string", "insurance": "string"},
                "other_clauses": {"confidentiality": "string", "non_compete": "string", "governing_law": "string"}
              },
              "riskAnalysis": {
                "risk_score": number (0-10),
                "risk_level": "Low" | "Medium" | "High",
                "critical_issues": [{"issue": "string", "severity": "high"|"medium"|"low", "clause": "string", "explanation": "string", "recommendation": "string"}],
                "missing_protections": [{"protection": "string", "importance": "string", "recommendation": "string"}],
                "unfavorable_terms": [{"term": "string", "why_unfavorable": "string", "negotiation_tip": "string"}],
                "positive_aspects": ["string"],
                "summary": "string"
              }
            }`
                    },
                    {
                        role: "user",
                        content: `Contract Type: ${contractType}\n\nText Content:\n${extractedText}`
                    }
                ],
                response_format: { type: "json_object" }
            })
        });

        const data = await response.json();
        analysis = JSON.parse(data.choices[0].message.content);
        onLog({ time: now(), icon: '✅', message: 'Analysis complete', type: 'success' });
    } catch (err: any) {
        onLog({ time: now(), icon: '❌', message: `Groq analysis failed: ${err.message}`, type: 'error' });
        throw err;
    }
    onProgress(80);

    // 4. Store Results in Supabase
    onLog({ time: now(), icon: '💾', message: 'Saving report to database...', type: 'loading' });

    const { error: dbError } = await supabase
        .from('contracts')
        .insert({
            user_email: email,
            contract_type: contractType,
            file_url: publicUrl,
            analysis_result: analysis,
            risk_score: analysis.riskAnalysis.risk_score,
            status: 'completed'
        });

    if (dbError) {
        onLog({ time: now(), icon: '❌', message: `Database save failed: ${dbError.message}`, type: 'error' });
        // Don't throw here, we still have the results in memory
    } else {
        onLog({ time: now(), icon: '✅', message: 'Report saved to Supabase', type: 'success' });
    }

    const processingTime = Date.now() - startTime;
    onProgress(100);

    return {
        ...analysis,
        processingTime
    };
}
