import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLearningStore } from '../store/useLearningStore';
import { 
  Code2, Terminal, Server, BrainCircuit, Bot, LayoutTemplate, 
  CheckCircle2, ArrowRight, Zap, Play, Check, X, CreditCard, Loader2
} from 'lucide-react';

export default function SubscriptionPage() {
  const navigate = useNavigate();
  const { isAuthenticated, subscriptionStatus, setSubscriptionStatus, dayData, completedTasks } = useLearningStore();

  const [billingCycle, setBillingCycle] = useState<'monthly' | '6months'>('6months');
  
  // Calculate real values
  const currentDayMeta = {
    label: dayData?.title ? 'Day 007' : 'Day 001', // Example fallback
    title: dayData?.title || 'Programming Foundation'
  };
  
  // Quick progress calculation based on tasks
  let totalTasks = 0;
  let finishedTasks = 0;
  if (dayData?.missions) {
    dayData.missions.forEach((m: any) => {
      if (m.tasks) {
        m.tasks.forEach((t: any) => {
          totalTasks++;
          const tKey = t.id ? `${m.id}_${t.id}` : t.id;
          if (completedTasks[t.id] || completedTasks[tKey]) {
            finishedTasks++;
          }
        });
      }
    });
  }
  const roadmapPercent = totalTasks > 0 ? Math.round((finishedTasks / totalTasks) * 100) : 0;
  const completedDaysCount = finishedTasks > 0 ? 1 : 0; // Simplified for now since we only track one day mostly

  // Checkout Modal State
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutState, setCheckoutState] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');

  const handleCtaClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    if (subscriptionStatus === 'ACTIVE') {
      navigate('/');
      return;
    }

    // Open mock checkout
    setShowCheckout(true);
    setCheckoutState('idle');
  };

  const processPayment = () => {
    setCheckoutState('processing');
    setTimeout(() => {
      // 90% success rate for mock
      if (Math.random() > 0.1) {
        setCheckoutState('success');
        setSubscriptionStatus('ACTIVE');
      } else {
        setCheckoutState('failed');
      }
    }, 2000);
  };

  const monthlyPrice = 1999;
  const sixMonthPrice = 9999; // Saves ~16%
  const saveAmount = (monthlyPrice * 6) - sixMonthPrice;

  return (
    <div className="h-screen overflow-y-auto bg-[#05060A] text-white font-sans selection:bg-purple-500/30">
      
      {/* TOP NAVIGATION */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.08)] bg-[#05060A]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center font-bold text-white">
            <Code2 className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">AgenEra</span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <Link to="/public-roadmap" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Roadmap</Link>
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Curriculum</a>
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Projects</a>
          <Link to="/pricing" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Pricing</Link>
        </div>

        <div className="flex items-center gap-4">
          {!isAuthenticated ? (
            <button 
              onClick={() => navigate('/login')}
              className="text-sm font-bold bg-purple-600 hover:bg-purple-500 text-white px-5 py-2 rounded-lg transition-colors"
            >
              Login
            </button>
          ) : (
            <button 
              onClick={() => navigate('/')}
              className="text-sm font-bold bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-lg transition-colors"
            >
              Dashboard
            </button>
          )}
        </div>
      </nav>

      {/* HEADER */}
      <section className="pt-4 pb-2 px-6 text-center max-w-4xl mx-auto relative z-10">
        <h1 className="text-2xl md:text-3xl font-black mb-1 leading-tight tracking-tight">
          Unlock Your Engineering Journey.
        </h1>
        <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto">
          Get complete access to the structured 180-day curriculum, hands-on projects, and AI-assisted learning.
        </p>
      </section>

      {/* BILLING SELECTOR */}
      <section className="flex justify-center mb-6 relative z-10 px-6">
        <div className="bg-[#11131B] p-1 rounded-xl border border-[rgba(255,255,255,0.08)] inline-flex relative scale-95">
          <button 
            onClick={() => setBillingCycle('monthly')}
            className={`relative z-10 px-6 py-2 rounded-lg text-sm font-bold tracking-wide transition-all ${billingCycle === 'monthly' ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]' : 'text-slate-500 hover:text-slate-300'}`}
          >
            Monthly
          </button>
          <button 
            onClick={() => setBillingCycle('6months')}
            className={`relative z-10 px-6 py-2 rounded-lg text-sm font-bold tracking-wide transition-all flex items-center gap-2 ${billingCycle === '6months' ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)]' : 'text-slate-500 hover:text-slate-300'}`}
          >
            6 Months
            <span className="bg-emerald-500/20 text-emerald-400 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-emerald-500/30">
              Save ₹{saveAmount}
            </span>
          </button>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="px-6 max-w-4xl mx-auto mb-20 grid md:grid-cols-2 gap-6 items-start relative z-10">
        
        {/* FREE PLAN */}
        <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.08)] rounded-[20px] p-6 md:p-8">
          <h3 className="text-lg font-bold mb-1">Free</h3>
          <p className="text-slate-400 text-xs mb-5">Experience the engineering workspace.</p>
          
          <div className="mb-6">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black">₹0</span>
            </div>
            <div className="text-slate-500 text-xs mt-1">Forever free</div>
          </div>
          
          <button 
            onClick={() => !isAuthenticated ? navigate('/login') : navigate('/')}
            className="w-full py-3 bg-[#11131B] hover:bg-[#1a1d27] border border-[rgba(255,255,255,0.08)] text-white rounded-lg font-bold transition-all mb-6 text-sm"
          >
            {!isAuthenticated ? 'Start Free' : 'Go to Dashboard'}
          </button>
          
          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-slate-500 shrink-0" /> Limited lessons</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-slate-500 shrink-0" /> Basic Python foundation</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-slate-500 shrink-0" /> Basic progress tracking</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-slate-500 shrink-0" /> Selected practice</div>
          </div>
        </div>

        {/* PRO PLAN */}
        <div className="bg-[#0D0F16] border border-purple-500/40 rounded-[20px] p-6 md:p-8 relative shadow-[0_0_40px_rgba(147,51,234,0.15)] transform md:-translate-y-2">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[9px] font-bold uppercase tracking-widest py-1 px-3 rounded-full border border-purple-400/30 whitespace-nowrap">
            FULL AI ENGINEER JOURNEY
          </div>
          
          <h3 className="text-lg font-bold mb-1">Pro</h3>
          <p className="text-purple-300/80 text-xs mb-5">The complete 180-day structured curriculum.</p>
          
          <div className="mb-6">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black">
                ₹{billingCycle === 'monthly' ? monthlyPrice.toLocaleString() : sixMonthPrice.toLocaleString()}
              </span>
            </div>
            <div className="text-slate-400 text-xs mt-1">
              {billingCycle === 'monthly' ? 'Billed monthly' : 'Billed once for 6 months'}
            </div>
          </div>
          
          <button 
            onClick={handleCtaClick}
            className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] mb-6 text-sm"
          >
            {isAuthenticated ? (
              subscriptionStatus === 'ACTIVE' ? 'Continue Learning' : 'Unlock Full Journey'
            ) : (
              'Start Your Journey'
            )}
            <ArrowRight className="w-3 h-3" />
          </button>
          
          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-purple-400 shrink-0" /> <span className="font-medium text-white">Full 180-day curriculum</span></div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-purple-400 shrink-0" /> Complete Python foundation</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-purple-400 shrink-0" /> DSA & Backend curriculum</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-purple-400 shrink-0" /> AI & ML & Agentic AI curriculum</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-purple-400 shrink-0" /> Coding & Debugging labs</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-purple-400 shrink-0" /> Projects & Interview Prep</div>
            <div className="flex items-start gap-2"><Check className="w-4 h-4 text-purple-400 shrink-0" /> Persistent progress tracking</div>
          </div>
        </div>

      </section>

      {/* LEARNING SYSTEM DIFFERENTIATOR */}
      <section className="px-6 max-w-5xl mx-auto mb-32">
        <h2 className="text-3xl font-bold text-center mb-4">Not just videos.</h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          Passive consumption doesn't create engineers. AgenEra is built around an active, hands-on learning loop.
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 font-mono text-sm md:text-base">
          {['LEARN', 'PREDICT', 'CODE', 'RUN', 'DEBUG', 'TEST', 'EXPLAIN', 'MASTER'].map((step, idx, arr) => (
            <React.Fragment key={step}>
              <div className="bg-[#11131B] border border-slate-700/50 px-4 py-2 rounded-lg text-emerald-400 font-bold shadow-inner">
                {step}
              </div>
              {idx < arr.length - 1 && (
                <ArrowRight className="w-4 h-4 text-slate-600 hidden md:block" />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* WHAT'S INCLUDED GRID */}
      <section className="px-6 max-w-5xl mx-auto mb-32">
        <h2 className="text-3xl font-bold mb-10 text-center">Everything you need for the journey.</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl hover:border-purple-500/30 transition-colors">
            <Terminal className="w-6 h-6 text-purple-400 mb-4" />
            <h3 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">Python Foundation</h3>
            <p className="text-slate-400 text-sm">Build the programming mental model and understand how code executes.</p>
          </div>
          <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl hover:border-purple-500/30 transition-colors">
            <Bug className="w-6 h-6 text-emerald-400 mb-4" />
            <h3 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">Engineering Habits</h3>
            <p className="text-slate-400 text-sm">Learn to inspect, predict, test, and debug like a professional.</p>
          </div>
          <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl hover:border-purple-500/30 transition-colors">
            <Code2 className="w-6 h-6 text-blue-400 mb-4" />
            <h3 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">DSA</h3>
            <p className="text-slate-400 text-sm">Build problem-solving ability with fundamental data structures and algorithms.</p>
          </div>
          <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl hover:border-purple-500/30 transition-colors">
            <Server className="w-6 h-6 text-amber-400 mb-4" />
            <h3 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">Backend</h3>
            <p className="text-slate-400 text-sm">Build real APIs, interact with databases, and architect systems.</p>
          </div>
          <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl hover:border-purple-500/30 transition-colors">
            <BrainCircuit className="w-6 h-6 text-rose-400 mb-4" />
            <h3 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">AI & Machine Learning</h3>
            <p className="text-slate-400 text-sm">Understand the mathematical and structural foundations behind modern AI.</p>
          </div>
          <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-6 rounded-2xl hover:border-purple-500/30 transition-colors">
            <Bot className="w-6 h-6 text-purple-400 mb-4" />
            <h3 className="font-bold text-white mb-2 uppercase tracking-wide text-sm">Agentic AI</h3>
            <p className="text-slate-400 text-sm">Build agents, tools, workflows, memory, and intelligent systems.</p>
          </div>
        </div>
      </section>

      {/* 6-MONTH ROADMAP */}
      <section className="px-6 max-w-5xl mx-auto mb-32">
        <h2 className="text-3xl font-bold mb-4 text-center">One connected curriculum.</h2>
        <p className="text-slate-400 text-center mb-10 max-w-2xl mx-auto">
          You are not buying random disconnected courses. You are unlocking a structured, linear roadmap to mastery.
        </p>
        <div className="flex flex-col gap-4 max-w-2xl mx-auto relative">
          <div className="absolute left-6 top-10 bottom-10 w-px bg-slate-800 -z-10"></div>
          
          {[
            { m: '01', title: 'Programming Foundation', details: 'Python • Engineering Habits • Debugging' },
            { m: '02', title: 'Data Structures & Algorithms', details: 'Arrays • Trees • Graphs • DP' },
            { m: '03', title: 'Backend Development', details: 'APIs • Databases • Architecture' },
            { m: '04', title: 'AI & Machine Learning', details: 'Transformers • Embeddings • Fine-tuning' },
            { m: '05', title: 'Agentic AI', details: 'Agents • Workflows • RAG • Memory' },
            { m: '06', title: 'Projects & Interview Prep', details: 'Full Stack AI Apps • System Design' }
          ].map((month, idx) => (
            <div key={idx} className="flex items-center gap-6 bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl">
              <div className="w-12 h-12 bg-[#11131B] border border-slate-700 rounded-lg flex flex-col items-center justify-center shrink-0">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Month</span>
                <span className="font-mono font-bold text-white leading-none">{month.m}</span>
              </div>
              <div>
                <h4 className="font-bold text-white text-sm md:text-base">{month.title}</h4>
                <p className="text-slate-400 text-xs md:text-sm mt-1">{month.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PERSONALIZED PROGRESS (IF AUTHENTICATED) */}
      {isAuthenticated && subscriptionStatus !== 'ACTIVE' && (
        <section className="px-6 max-w-3xl mx-auto mb-32 bg-purple-900/10 border border-purple-500/20 p-8 rounded-[24px] text-center">
          <h2 className="text-2xl font-bold mb-4">You're currently on {currentDayMeta.label}.</h2>
          <div className="flex justify-center gap-8 mb-6 font-mono">
            <div>
              <div className="text-purple-400 text-2xl font-bold">{completedDaysCount} / 180</div>
              <div className="text-slate-500 text-[10px] uppercase tracking-wider">Days Complete</div>
            </div>
            <div>
              <div className="text-emerald-400 text-2xl font-bold">{roadmapPercent}%</div>
              <div className="text-slate-500 text-[10px] uppercase tracking-wider">Roadmap</div>
            </div>
            <div>
              <div className="text-blue-400 text-2xl font-bold text-left">{currentDayMeta.title}</div>
              <div className="text-slate-500 text-[10px] uppercase tracking-wider text-left">Last Active Topic</div>
            </div>
          </div>
          <p className="text-slate-300 mb-6">Unlock the full curriculum to continue your persistent progress.</p>
          <button 
            onClick={() => { setShowCheckout(true); setCheckoutState('idle'); }}
            className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]"
          >
            Unlock My Journey
          </button>
        </section>
      )}
      
      {/* SUBSCRIPTION STATUS (IF ACTIVE) */}
      {isAuthenticated && subscriptionStatus === 'ACTIVE' && (
        <section className="px-6 max-w-3xl mx-auto mb-32 bg-emerald-900/10 border border-emerald-500/20 p-8 rounded-[24px] text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2 text-white">You're subscribed</h2>
          <p className="text-slate-400 mb-6">Your AgenEra journey is active and fully unlocked.</p>
          <button 
            onClick={() => navigate('/')}
            className="px-8 py-3 bg-[#11131B] border border-slate-700 hover:bg-slate-800 text-white rounded-xl font-bold transition-all"
          >
            Continue Learning
          </button>
        </section>
      )}

      {/* FAQ */}
      <section className="px-6 max-w-3xl mx-auto mb-32">
        <h2 className="text-3xl font-bold mb-10 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            { q: 'How long is the program?', a: '180 days of structured curriculum, assuming 1-2 hours of focused work per day.' },
            { q: 'Do I need prior programming experience?', a: 'No. The curriculum starts from absolute Python fundamentals and builds up to advanced Agentic AI.' },
            { q: 'What happens to my progress?', a: 'All your progress, completed lessons, coding labs, and XP are persistently saved to your account.' },
            { q: 'Can I cancel?', a: 'Yes. You can cancel your subscription at any time from your account settings. You will retain access until the end of your billing period.' },
          ].map((faq, idx) => (
            <div key={idx} className="bg-[#0D0F16] border border-[rgba(255,255,255,0.05)] p-6 rounded-xl">
              <h4 className="font-bold text-white mb-2">{faq.q}</h4>
              <p className="text-slate-400 text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TRUST / TRANSPARENCY */}
      <footer className="border-t border-[rgba(255,255,255,0.05)] bg-[#0A0C11] py-12 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-4 h-4 text-purple-400" />
              <span className="font-bold text-white">AgenEra</span>
            </div>
            <p className="text-slate-500">The structured path to becoming an AI Engineer.</p>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Billing</h5>
            <ul className="space-y-2 text-slate-400">
              <li>Auto-renews monthly</li>
              <li>Cancel anytime</li>
              <li>7-day refund policy</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Included</h5>
            <ul className="space-y-2 text-slate-400">
              <li>Full 180-day curriculum</li>
              <li>Integrated IDE & Labs</li>
              <li>Project Portfolio</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Legal</h5>
            <ul className="space-y-2 text-slate-400">
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* CHECKOUT MODAL */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0D0F16] border border-slate-700/80 rounded-2xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-300">
            
            {checkoutState === 'idle' && (
              <>
                <button 
                  onClick={() => setShowCheckout(false)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-3 mb-6">
                  <CreditCard className="w-6 h-6 text-purple-400" />
                  <h3 className="text-xl font-bold">Secure Checkout</h3>
                </div>
                <div className="bg-[#11131B] border border-slate-700 rounded-xl p-4 mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Plan</span>
                    <span className="font-bold text-white">Pro ({billingCycle === 'monthly' ? 'Monthly' : '6 Months'})</span>
                  </div>
                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-slate-400">Price</span>
                    <span className="font-bold text-white">₹{billingCycle === 'monthly' ? monthlyPrice.toLocaleString() : sixMonthPrice.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-slate-700/50 pt-4 flex justify-between">
                    <span className="text-white font-bold">Total Due</span>
                    <span className="font-black text-xl text-white">₹{billingCycle === 'monthly' ? monthlyPrice.toLocaleString() : sixMonthPrice.toLocaleString()}</span>
                  </div>
                </div>
                <button 
                  onClick={processPayment}
                  className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-all"
                >
                  Confirm Payment
                </button>
              </>
            )}

            {checkoutState === 'processing' && (
              <div className="flex flex-col items-center justify-center py-8">
                <Loader2 className="w-10 h-10 text-purple-500 animate-spin mb-4" />
                <h3 className="text-lg font-bold mb-2">Processing Payment...</h3>
                <p className="text-slate-400 text-sm text-center">Please do not close this window.</p>
              </div>
            )}

            {checkoutState === 'success' && (
              <div className="flex flex-col items-center justify-center py-6 text-center animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-900/30 border border-emerald-500/30 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">You're all set.</h3>
                <p className="text-slate-300 mb-8">Your AgenEra journey is now unlocked.</p>
                <button 
                  onClick={() => { setShowCheckout(false); navigate('/'); }}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                >
                  Continue Learning <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {checkoutState === 'failed' && (
              <div className="flex flex-col items-center justify-center py-6 text-center animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-rose-900/30 border border-rose-500/30 rounded-full flex items-center justify-center mb-6">
                  <X className="w-8 h-8 text-rose-400" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-rose-400">Payment couldn't be completed</h3>
                <p className="text-slate-400 mb-8">Please check your payment details and try again.</p>
                <div className="flex gap-4 w-full">
                  <button 
                    onClick={() => setShowCheckout(false)}
                    className="flex-1 py-3 bg-[#11131B] hover:bg-slate-800 border border-slate-700 text-white rounded-xl font-bold transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={() => setCheckoutState('idle')}
                    className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-all"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

// Ensure Bug icon is available
function Bug(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m8 2 1.88 1.88" />
      <path d="M14.12 3.88 16 2" />
      <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
      <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
      <path d="M12 20v-9" />
      <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
      <path d="M17.47 9c1.93-.2 3.53-1.9 3.53-4" />
      <path d="M8 12H4.62" />
      <path d="M16 12h3.38" />
      <path d="M8 15H5.5" />
      <path d="M16 15h2.5" />
    </svg>
  );
}
