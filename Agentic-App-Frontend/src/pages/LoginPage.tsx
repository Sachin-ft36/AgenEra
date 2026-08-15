import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLearningStore } from '../store/useLearningStore';
import { useRoadmapStore } from '../store/useRoadmapStore';
import { Terminal, Lock, Mail, Eye, EyeOff, Code2, ArrowRight, Server, BrainCircuit, Bot, Loader2, CheckCircle2 } from 'lucide-react';

type AuthState = 'default' | 'loading' | 'restoring' | 'forgot_password' | 'reset_sent' | 'success';

export default function LoginPage() {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useLearningStore();

  const [authState, setAuthState] = useState<AuthState>('default');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [restoreStep, setRestoreStep] = useState(0);

  const validateEmail = (email: string) => {
    if (!email) return 'Enter your email address.';
    if (!/\S+@\S+\.\S+/.test(email)) return 'Enter a valid email address.';
    return null;
  };

  const validatePassword = (password: string) => {
    if (!password) return 'Enter your password.';
    if (password.length < 8) return 'Password must be at least 8 characters.';
    return null;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    const eError = validateEmail(email);
    const pError = validatePassword(password);
    
    setEmailError(eError);
    setPasswordError(pError);
    
    if (eError || pError) return;

    if (email === 'wrong@example.com') {
      setEmailError('Email or password is incorrect.');
      setPasswordError('Email or password is incorrect.');
      return;
    }

    // Simulate login flow
    setAuthState('loading');
    setTimeout(() => {
      setAuthState('restoring');
    }, 1500);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    const eError = validateEmail(email);
    setEmailError(eError);
    if (eError) return;

    setAuthState('loading');
    setTimeout(() => {
      setAuthState('reset_sent');
    }, 1000);
  };

  // Restoring animation sequence
  useEffect(() => {
    if (authState === 'restoring') {
      const steps = [
        () => setRestoreStep(1), // USER ID
        () => setRestoreStep(2), // ROADMAP PROGRESS
        () => setRestoreStep(3), // CURRENT DAY
        () => setRestoreStep(4), // CURRENT LESSON
        () => {
          setIsAuthenticated(true);
          const isNewUser = !localStorage.getItem('user_has_logged_in');
          localStorage.setItem('user_has_logged_in', 'true');
          
          if (isNewUser) {
            navigate('/pricing');
          } else {
            const lastDay = localStorage.getItem('last_active_day') || 'day001';
            navigate(`/learning?day=${lastDay}`);
          }
        }
      ];

      let delay = 0;
      steps.forEach((step) => {
        delay += 300; // 300ms per step
        setTimeout(step, delay);
      });
    }
  }, [authState, navigate, setIsAuthenticated]);

  // Nodes for the visual journey
  const nodes = [
    { label: 'Python', icon: <Terminal className="w-4 h-4" />, active: true },
    { label: 'DSA', icon: <Code2 className="w-4 h-4" />, active: false },
    { label: 'Backend', icon: <Server className="w-4 h-4" />, active: false },
    { label: 'AI/ML', icon: <BrainCircuit className="w-4 h-4" />, active: false },
    { label: 'Agentic AI', icon: <Bot className="w-4 h-4" />, active: false },
  ];

  if (authState === 'restoring') {
    // Calculate real data from store for the UI
    const { dayData, activeMissionId, completedTasks } = useLearningStore.getState();
    const activeDayTitle = dayData?.title || 'Programming Foundation';
    
    // Quick progress calculation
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
    const realProgress = totalTasks > 0 ? Math.round((finishedTasks / totalTasks) * 100) : 0;
    const activeMission = dayData?.missions?.find((m: any) => m.id === activeMissionId) || dayData?.missions?.[0];
    const lessonTitle = activeMission?.title || 'Current Lesson';

    return (
      <div className="min-h-screen bg-[#05060A] text-white flex items-center justify-center font-sans">
        <div className="max-w-md w-full p-8 flex flex-col items-center">
          <div className="w-16 h-16 relative mb-8">
             <div className="absolute inset-0 rounded-full border-t-2 border-l-2 border-purple-500 animate-spin"></div>
             <div className="absolute inset-2 rounded-full border-r-2 border-b-2 border-blue-500 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
             <div className="absolute inset-0 flex items-center justify-center">
               <Code2 className="w-6 h-6 text-purple-400" />
             </div>
          </div>
          <h2 className="text-2xl font-bold mb-8">Restoring your engineering journey...</h2>
          
          <div className="w-full space-y-4 font-mono text-sm">
            <div className={`flex items-center gap-3 transition-opacity duration-300 ${restoreStep >= 1 ? 'opacity-100' : 'opacity-0'}`}>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-slate-300">Authenticated user context</span>
            </div>
            <div className={`flex items-center gap-3 transition-opacity duration-300 ${restoreStep >= 2 ? 'opacity-100' : 'opacity-0'}`}>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-slate-300">Loading roadmap progress... {realProgress}%</span>
            </div>
            <div className={`flex items-center gap-3 transition-opacity duration-300 ${restoreStep >= 3 ? 'opacity-100' : 'opacity-0'}`}>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-slate-300">Syncing active day: {activeDayTitle}</span>
            </div>
            <div className={`flex items-center gap-3 transition-opacity duration-300 ${restoreStep >= 4 ? 'opacity-100' : 'opacity-0'}`}>
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="text-slate-300">Opening {lessonTitle}...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05060A] text-white flex flex-col md:flex-row font-sans overflow-hidden">
      
      {/* LEFT COLUMN: BRAND EXPERIENCE */}
      <div className="hidden md:flex flex-1 flex-col justify-between p-12 lg:p-20 border-r border-[rgba(255,255,255,0.08)] bg-[#05060A] relative z-10 overflow-hidden">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="mt-0">
          <div className="flex items-center gap-2 mb-12">
            <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-1.5 rounded-lg">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-wide">AgenEra</span>
          </div>

          <div className="text-purple-400 font-bold tracking-widest text-xs uppercase mb-4">Your Engineering Journey</div>
          <h1 className="text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-6">
            Continue becoming<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">an AI Engineer.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-md leading-relaxed">
            Your lessons, projects, mastery progress, and 180-day roadmap stay connected to your account.
          </p>
        </div>

        {/* Visual Roadmap */}
        <div className="mt-8">
           <div className="flex items-center gap-0">
             {nodes.map((node, i) => (
               <React.Fragment key={i}>
                 <div className={`flex flex-col items-center gap-2 relative ${node.active ? 'opacity-100' : 'opacity-40'}`}>
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${node.active ? 'bg-purple-900/40 border-purple-500/50 text-purple-300' : 'bg-slate-900/50 border-slate-700/50 text-slate-500'}`}>
                     {node.icon}
                   </div>
                 </div>
                 {i < nodes.length - 1 && (
                   <div className={`h-[2px] w-12 lg:w-16 ${node.active ? 'bg-gradient-to-r from-purple-500/50 to-slate-700' : 'bg-slate-800'}`}></div>
                 )}
               </React.Fragment>
             ))}
           </div>
           
           <div className="mt-16 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
             180 Days • One Engineering Journey
           </div>
        </div>
      </div>

      {/* RIGHT COLUMN: LOGIN CARD */}
      <div className="flex-1 flex flex-col items-center p-6 sm:p-12 lg:pt-8 relative z-10 bg-[#05060A] md:bg-transparent">
        
        {/* Mobile Header (Hidden on Desktop) */}
        <div className="md:hidden flex items-center gap-2 mb-10 w-full max-w-md">
          <div className="bg-gradient-to-br from-purple-500 to-blue-600 p-1.5 rounded-lg">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-wide">AgenEra</span>
        </div>

        <div className="w-full max-w-[400px] animate-in fade-in slide-in-from-bottom-4 duration-700 scale-95 origin-top">
          
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-1.5">
              {authState === 'forgot_password' ? 'Reset your password' : 'Welcome back'}
            </h2>
            <p className="text-slate-400 text-sm">
              {authState === 'forgot_password' 
                ? "Enter your email and we'll send you a secure password reset link." 
                : 'Continue where you left off.'}
            </p>
          </div>

          {authState === 'reset_sent' ? (
            <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.08)] rounded-[20px] p-8 shadow-2xl">
               <div className="w-16 h-16 bg-emerald-900/30 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Mail className="w-8 h-8 text-emerald-400" />
               </div>
               <h3 className="text-xl font-bold text-center mb-2">Check your email</h3>
               <p className="text-slate-400 text-center mb-8">
                 Follow the link sent to <span className="text-white font-medium">{email}</span> to create a new password.
               </p>
               <button 
                  onClick={() => setAuthState('default')}
                  className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-colors"
                >
                  Back to Login
                </button>
            </div>
          ) : (
            <div className="bg-[#0D0F16] border border-[rgba(255,255,255,0.08)] rounded-[20px] p-6 sm:p-8 shadow-2xl relative">
              <form onSubmit={authState === 'forgot_password' ? handleForgotPassword : handleLogin} className="space-y-5">
                
                {/* EMAIL */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className={`w-5 h-5 ${emailError ? 'text-red-400' : 'text-slate-500'}`} />
                    </div>
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setEmailError(null); }}
                      className={`w-full bg-[#11131B] border ${emailError ? 'border-red-500/50 focus:border-red-500' : 'border-[rgba(255,255,255,0.08)] focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50'} rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-slate-500 outline-none transition-all`}
                      placeholder="you@example.com"
                    />
                  </div>
                  {emailError && <div className="text-red-400 text-xs font-medium pl-1 mt-1">{emailError}</div>}
                </div>

                {/* PASSWORD */}
                {authState !== 'forgot_password' && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className={`w-5 h-5 ${passwordError ? 'text-red-400' : 'text-slate-500'}`} />
                      </div>
                      <input 
                        type={showPassword ? 'text' : 'password'} 
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setPasswordError(null); }}
                        className={`w-full bg-[#11131B] border ${passwordError ? 'border-red-500/50 focus:border-red-500' : 'border-[rgba(255,255,255,0.08)] focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50'} rounded-xl py-3.5 pl-11 pr-12 text-white placeholder-slate-500 outline-none transition-all`}
                        placeholder="Enter your password"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {passwordError && <div className="text-red-400 text-xs font-medium pl-1 mt-1">{passwordError}</div>}
                  </div>
                )}

                {/* OPTIONS */}
                {authState !== 'forgot_password' && (
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <div className="w-4 h-4 rounded border border-slate-600 bg-[#11131B] group-hover:border-purple-500 transition-colors flex items-center justify-center">
                         <CheckCircle2 className="w-3 h-3 text-transparent group-active:text-purple-500" />
                      </div>
                      <span className="text-sm text-slate-400 group-hover:text-slate-300">Remember me</span>
                    </label>
                    <button 
                      type="button" 
                      onClick={() => setAuthState('forgot_password')}
                      className="text-sm text-purple-400 hover:text-purple-300 font-medium transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* CTA */}
                <button 
                  type="submit"
                  disabled={authState === 'loading'}
                  className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                >
                  {authState === 'loading' ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Please wait...</>
                  ) : (
                    <>{authState === 'forgot_password' ? 'Send Reset Link' : 'Continue Learning'} <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
                
                {authState === 'forgot_password' && (
                  <button 
                    type="button"
                    onClick={() => { setAuthState('default'); setEmailError(null); }}
                    className="w-full py-3 text-slate-400 hover:text-white font-medium text-sm"
                  >
                    Back to Login
                  </button>
                )}
              </form>

              {/* SOCIAL & SIGNUP */}
              {authState === 'default' && (
                <div className="mt-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 h-px bg-[rgba(255,255,255,0.08)]"></div>
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-widest">or continue with</div>
                    <div className="flex-1 h-px bg-[rgba(255,255,255,0.08)]"></div>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="flex-1 py-4 bg-[#11131B] hover:bg-[#1a1d27] border border-[rgba(255,255,255,0.05)] text-slate-300 rounded-2xl font-medium flex flex-col items-center justify-center gap-2 transition-colors">
                      <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Google
                    </button>
                    <button className="flex-1 py-4 bg-[#11131B] hover:bg-[#1a1d27] border border-[rgba(255,255,255,0.05)] text-slate-300 rounded-2xl font-medium flex flex-col items-center justify-center gap-2 transition-colors">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.05 2.95.72 3.94 1.84-3.2 1.97-2.6 5.92.51 7.15-.81 1.69-1.74 3.31-3.1 4.02zm-3.69-14c-.16-1.72 1.3-3.41 3.02-3.51.27 1.93-1.63 3.54-3.02 3.51z"/>
                      </svg>
                      Apple
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* CREATE ACCOUNT LINK */}
          {authState === 'default' && (
             <div className="mt-8 text-center text-slate-400">
               New to AgenEra?{' '}
               <button className="text-white font-bold hover:text-purple-400 transition-colors">
                 Create your account
               </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
