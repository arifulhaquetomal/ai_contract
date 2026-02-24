import { useEffect, useState, useRef } from 'react';
import type { TerminalLog, ApiCall, PerformanceData } from '../types';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  Shield, Upload, Terminal as TerminalIcon, Eye, BarChart3,
  Lightbulb, Zap, Github, Linkedin, Twitter,
  ArrowRight, Sparkles, CheckCircle2
} from 'lucide-react';
import Terminal from '../components/Terminal';
import DebugConsole from '../components/DebugConsole';

// ===== NAVBAR =====
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-gray-950/80 backdrop-blur-md border-b border-gray-800 py-3' : 'bg-transparent py-5'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            ContractGuard
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Process', 'FAQ', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <Link
          to="/analyze"
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          Try Now Free
        </Link>
      </div>
    </nav>
  );
}

// ===== HERO SECTION =====
function Hero() {
  const staticLogs: TerminalLog[] = [
    { time: new Date().toISOString(), icon: '📄', message: 'Analyzing contract structure...', type: 'info' },
    { time: new Date().toISOString(), icon: '🔍', message: 'Extracting text with Gemini AI...', type: 'success' },
    { time: new Date().toISOString(), icon: '⚠', message: 'Risk: Unlimited liability clause detected', type: 'warning' },
    { time: new Date().toISOString(), icon: '✅', message: 'Analysis complete. Report ready.', type: 'success' }
  ];

  const staticApiCalls: ApiCall[] = [
    { endpoint: '/api/upload', method: 'POST', duration: 245, status: 200 },
    { endpoint: '/api/extract', method: 'POST', duration: 1200, status: 200 },
    { endpoint: '/api/analyze', method: 'POST', duration: 850, status: 200 }
  ];

  const staticPerformance: PerformanceData = {
    total: 3500,
    breakdown: { upload: 500, ocr: 1500, analysis: 1000, report: 500 }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-blue-950/20 to-purple-950/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(37,99,235,0.1),_transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-10 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm mb-4">
                <Sparkles className="w-4 h-4" />
                <span>State-of-the-Art Legal Intelligence</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-7xl font-black leading-[1.1] tracking-tight"
            >
              <span className="text-white">AI Contract</span>
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Intelligence
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Automate your legal review with millisecond-accuracy.
              Upload documents, watch the AI process, and get structured risk reports instantly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start"
            >
              <Link
                to="/analyze"
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl text-xl transition-all duration-300 shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                Try Now Free
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                100% Free Demo
              </div>
            </motion.div>
          </div>

          {/* Right Content - The Console */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2rem] blur-3xl opacity-50 group-hover:opacity-70 transition duration-1000" />
            <div className="relative grid grid-rows-[350px_250px] gap-4">
              {/* Terminal */}
              <div className="shadow-2xl shadow-black/50 overflow-hidden transform group-hover:translate-y-[-4px] transition-transform duration-500">
                <Terminal logs={staticLogs} isProcessing={false} />
              </div>
              {/* Debug Console */}
              <div className="shadow-2xl shadow-black/50 overflow-hidden transform group-hover:translate-y-[4px] transition-transform duration-500">
                <DebugConsole apiCalls={staticApiCalls} performance={staticPerformance} errors={[]} />
              </div>
            </div>

            {/* Context Badge */}
            <div className="absolute -bottom-6 -right-6 px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl z-20 hidden md:flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-mono text-gray-300">Live Engine Visualization</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ===== HOW IT WORKS =====
function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      icon: <Upload className="w-8 h-8" />,
      title: 'Seamless Upload',
      description: 'Drag & drop any PDF or image. Our Gemini-powered OCR handles the rest with pixel-perfect accuracy.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      icon: <TerminalIcon className="w-8 h-8" />,
      title: 'Neural Analysis',
      description: 'Llama 3.3 dissects every clause, identifying risks and extracting key terms in milliseconds.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: 'Actionable Insights',
      description: 'Receive a comprehensive score and specific negotiation tips to protect your interests.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-500/10',
    },
  ];

  return (
    <section id="process" className="py-32 relative bg-gray-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Engineered for{' '}
            <span className="text-blue-500">Precision</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            We’ve combined the world’s most powerful AI models to create an
            unparalleled legal analysis experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative group p-10 rounded-3xl bg-gray-900/50 border border-gray-800/50 hover:border-blue-500/30 transition-all duration-500"
            >
              <div className={`w-16 h-16 rounded-2xl ${step.bgColor} flex items-center justify-center text-white bg-gradient-to-br ${step.color} mb-8 shadow-xl shadow-blue-500/10 group-hover:scale-110 transition-transform duration-500`}>
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed">{step.description}</p>
              <div className="mt-8 text-6xl font-black text-gray-800/20 group-hover:text-blue-500/10 transition-colors duration-500 select-none">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FEATURES SECTION =====
function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: <TerminalIcon className="w-6 h-6" />, title: 'Real-Time Logging', description: 'Monitor the AI pipeline as it processes each page, providing full visibility and trust.', color: 'text-green-400 bg-green-400/10' },
    { icon: <Eye className="w-6 h-6" />, title: 'Deep Debugging', description: 'Access raw API metrics and response payloads for ultimate technical control.', color: 'text-cyan-400 bg-cyan-400/10' },
    { icon: <Shield className="w-6 h-6" />, title: 'Risk Intelligence', description: '0-10 calibrated scale identifying exactly where your exposure lies.', color: 'text-red-400 bg-red-400/10' },
    { icon: <BarChart3 className="w-6 h-6" />, title: 'Data Structuring', description: 'Instantly convert dense legal text into clean, searchable, structured JSON.', color: 'text-blue-400 bg-blue-400/10' },
    { icon: <Lightbulb className="w-6 h-6" />, title: 'Strategic Edge', description: 'Negotiation playbooks generated based on specific contract weaknesses.', color: 'text-yellow-400 bg-yellow-400/10' },
    { icon: <Zap className="w-6 h-6" />, title: 'Ultra Low Latency', description: 'Powered by Groq LPUs for near-instant inference speed on complex models.', color: 'text-purple-400 bg-purple-400/10' },
  ];

  return (
    <section id="features" className="py-32 bg-gray-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Built for the{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Modern Enterprise
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            Go beyond simple text summaries. Get deep, actionable insights with a tool designed for developers and legal teams alike.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-8 bg-gray-900/40 border border-gray-800 rounded-2xl hover:bg-gray-900/60 hover:border-gray-700 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{feature.title}</h3>
              <p className="text-gray-400 text-base leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function Testimonials() {
  const testimonials = [
    {
      quote: "The terminal interface is a game changer. I finally know exactly what the AI is analyzing instead of just getting a random score.",
      author: "Sarah Chen",
      role: "Lead Counsel, TechStream",
      avatar: "SC"
    },
    {
      quote: "Contracts that used to take us 2 days to review now take 30 seconds. The risk detection is remarkably accurate.",
      author: "Marcus Thorne",
      role: "Founder, ScaleLegal",
      avatar: "MT"
    },
    {
      quote: "High-performance AI meets a beautiful developer-focused UI. It’s the tool I didn't know I needed until I used it.",
      author: "Elena Rodriguez",
      role: "CTO, Finova",
      avatar: "ER"
    }
  ];

  return (
    <section className="py-32 bg-gray-950 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold text-white">Loved by Global Teams</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="p-8 bg-gray-900/30 border border-gray-800 rounded-3xl relative">
              <Sparkles className="absolute top-6 right-6 w-5 h-5 text-blue-500/20" />
              <p className="text-gray-300 italic mb-8 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center font-bold text-blue-400">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.author}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FAQ SECTION =====
function FAQ() {
  const faqs = [
    { q: "Is my data secure?", a: "Yes. Documents are processed in-memory and encrypted. We don’t train our models on your private contracts." },
    { q: "Which AI models do you use?", a: "We use Gemini 1.5 Pro for visual extraction (OCR) and Llama 3.3 70B via Groq for high-speed analysis." },
    { q: "Does this replace a lawyer?", a: "No. ContractGuard is a speed-multiplyer for review. It highlights risks but should not replace professional legal advice." },
    { q: "Can it handle handwritten contracts?", a: "Yes, our Gemini-powered OCR is state-of-the-art and handles poor quality scans and handwriting with high confidence." }
  ];

  return (
    <section id="faq" className="py-32 bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-4xl font-bold text-white mb-16 text-center">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="p-8 bg-gray-900/50 border border-gray-800 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-2">{faq.q}</h3>
              <p className="text-gray-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== TECH STACK =====
function TechStack() {
  const techs = [
    { name: 'React 19', color: 'text-cyan-400 border-cyan-400/30 bg-cyan-400/5' },
    { name: 'TypeScript', color: 'text-blue-400 border-blue-400/30 bg-blue-400/5' },
    { name: 'Tailwind CSS 4', color: 'text-teal-400 border-teal-400/30 bg-teal-400/5' },
    { name: 'Gemini AI', color: 'text-purple-400 border-purple-400/30 bg-purple-400/5' },
    { name: 'Groq LPUs', color: 'text-orange-400 border-orange-400/30 bg-orange-400/5' },
    { name: 'Vite 7', color: 'text-green-400 border-green-400/30 bg-green-400/5' },
  ];

  return (
    <section className="py-24 bg-gray-950 border-t border-gray-900" id="pricing">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-xs mb-8 uppercase tracking-[0.3em] font-bold">Cutting Edge Foundation</p>
        <div className="flex flex-wrap justify-center gap-4">
          {techs.map((tech, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className={`px-6 py-3 rounded-xl border text-sm font-bold tracking-tight ${tech.color}`}
            >
              {tech.name}
            </motion.span>
          ))}
        </div>
        <div className="mt-20 p-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-[3rem] text-center shadow-2xl shadow-blue-500/20">
          <h3 className="text-3xl font-bold text-white mb-4">Ready to scale your legal review?</h3>
          <p className="text-blue-100 mb-10 text-lg opacity-80">Join 500+ professionals using ContractGuard today.</p>
          <Link
            to="/analyze"
            className="px-10 py-5 bg-white text-blue-600 font-bold rounded-2xl text-xl hover:bg-blue-50 transition-all shadow-xl active:scale-95"
          >
            Get Started Now — It's Free
          </Link>
        </div>
      </div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-8 h-8 text-blue-500" />
              <span className="font-bold text-2xl text-white">ContractGuard</span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed">
              Automating legal intelligence for the digital age. Built for scale,
              security, and absolute transparency.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Legal AI Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-600 text-sm">© 2024 ContractGuard AI. All rights reserved.</p>
          <div className="flex items-center gap-6 text-gray-500">
            <a href="#" className="hover:text-white transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter className="w-6 h-6" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ===== MAIN LANDING PAGE =====
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Testimonials />
      <FAQ />
      <TechStack />
      <Footer />
    </div>
  );
}
