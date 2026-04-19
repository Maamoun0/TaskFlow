"use client";

import Link from "next/link";
import { CheckCircle, ArrowRight, Zap, Target, ShieldCheck, Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function LandingPage() {
  const { t, isRtl } = useLanguage();

  return (
    <div className={`min-h-screen bg-[#020617] text-white flex flex-col font-sans selection:bg-blue-500/30 overflow-x-hidden ${isRtl ? 'text-right' : 'text-left'}`}>
      {/* Background Orbs */}
      <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-blue-600/10 via-transparent to-transparent pointer-events-none" />
      <div className="fixed -top-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed top-1/2 -right-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-10 h-24 flex items-center justify-between px-10 md:px-20 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
           <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-2 shadow-lg shadow-blue-500/20">
             <CheckCircle className="h-6 w-6 text-white" />
           </div>
           <span className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">{t('logo.name')}</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
           <Link href="#features" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">{t('nav.features')}</Link>
           <Link href="#pricing" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">{t('nav.pricing')}</Link>
           <div className="h-4 w-px bg-slate-800" />
           <Link href="/login" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">{t('nav.login')}</Link>
           <Link href="/register" className="relative group bg-white text-black px-8 py-3 rounded-2xl text-sm font-black transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5 overflow-hidden">
             <span className="relative z-10">{t('nav.register')}</span>
             <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity" />
           </Link>
        </div>
      </nav>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto py-24">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-10 animate-in fade-in slide-in-from-top-4 duration-1000">
          <Star className="h-3 w-3 fill-current" />
          {t('landing.badge')}
        </div>

        <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          {t('landing.title1')} <br/><span className="text-blue-500">{t('landing.title2')}</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 font-semibold mb-14 max-w-3xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          {t('landing.desc')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <Link 
            href="/register" 
            className="group relative bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl text-lg font-black transition-all shadow-2xl shadow-blue-500/30 flex items-center gap-3"
          >
            {t('landing.cta')}
            <ArrowRight className={`h-6 w-6 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
          </Link>
          <button className="px-10 py-5 rounded-2xl text-lg font-black text-white bg-slate-800/30 border border-slate-700 hover:bg-slate-800/50 transition-all backdrop-blur-sm">
            {t('landing.demo')}
          </button>
        </div>

        {/* Features Preview */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-700">
          {[
            { icon: Zap, title: t('feat.speed'), desc: t('feat.speed.desc') },
            { icon: Target, title: t('feat.focus'), desc: t('feat.focus.desc') },
            { icon: ShieldCheck, title: t('feat.security'), desc: t('feat.security.desc') },
          ].map((feat, i) => (
            <div key={i} className={`bg-[#0B1121]/50 backdrop-blur-md border border-slate-800 p-8 rounded-[2.5rem] group hover:bg-slate-800/40 transition-all duration-300 ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className="bg-blue-600/10 p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform">
                <feat.icon className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-black text-white mb-3">{feat.title}</h3>
              <p className="text-slate-500 font-semibold leading-relaxed text-sm">{feat.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 py-16 px-10 border-t border-slate-800/60 bg-[#030712]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-blue-500" />
            <span className="text-xl font-black text-white">{t('logo.name')}</span>
          </div>
          <div className="flex gap-10 text-xs font-black text-slate-500 uppercase tracking-widest">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <p className="text-xs font-bold text-slate-600">
             {t('footer.rights')}
          </p>
        </div>
      </footer>
    </div>
  );
}
