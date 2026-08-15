import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Code2, ArrowRight } from 'lucide-react';
import { useLearningStore } from '../store/useLearningStore';

const roadmapData = [
  {
    month: '01',
    title: 'Programming Foundation',
    desc: 'Build the programming mental model.',
    tags: ['Python', 'Fundamentals', 'Engineering Habits', 'Debugging']
  },
  {
    month: '02',
    title: 'Data Structures & Algorithms',
    desc: 'Learn to solve problems systematically.',
    tags: ['Data Structures', 'Algorithms', 'Problem Solving', 'Complexity']
  },
  {
    month: '03',
    title: 'Backend Engineering',
    desc: 'Build real software systems.',
    tags: ['FastAPI', 'Databases', 'REST APIs', 'Authentication']
  },
  {
    month: '04',
    title: 'AI & Machine Learning',
    desc: 'Understand how modern AI systems work.',
    tags: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision']
  },
  {
    month: '05',
    title: 'Agentic AI',
    desc: 'Build AI systems that can reason and use tools.',
    tags: ['LLMs', 'AI Agents', 'RAG', 'Tools & Memory']
  },
  {
    month: '06',
    title: 'Projects & Interview',
    desc: 'Turn your skills into production-ready projects.',
    tags: ['Real Projects', 'System Design', 'DSA', 'Technical Interviews']
  }
];

export default function PublicRoadmapPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useLearningStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="h-screen overflow-y-auto bg-[#030303] text-white font-sans selection:bg-purple-500/30 relative">
      
      {/* Subtle Dark Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Very subtle glow at the top center */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* NAV BAR */}
        <nav className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.02)] bg-[#030303]/80 backdrop-blur-xl sticky top-0 z-50">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 rounded bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]">
              <Code2 className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">AgenEra</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <Link to="/public-roadmap" className="text-sm font-medium text-purple-400 transition-colors">Roadmap</Link>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Curriculum</a>
            <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Projects</a>
            <Link to="/pricing" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Pricing</Link>
          </div>

          <div className="flex items-center gap-4">
            {!isAuthenticated ? (
              <button 
                onClick={() => navigate('/login')}
                className="text-sm font-bold bg-white text-black hover:bg-slate-200 px-5 py-2.5 rounded-xl transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                Login
              </button>
            ) : (
              <button 
                onClick={() => navigate('/')}
                className="text-sm font-bold bg-slate-800 hover:bg-slate-700 text-white px-5 py-2.5 rounded-xl transition-colors"
              >
                Dashboard
              </button>
            )}
          </div>
        </nav>

        <main className="max-w-5xl mx-auto px-4 md:px-6 py-16 flex-1 w-full">
        {/* HERO SECTION */}
        <section className="text-center mb-24 mt-8">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-bold tracking-widest uppercase">
            THE 6-MONTH JOURNEY
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
            From Python Beginner to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">AI Engineer</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            A structured 180-day path designed to build strong programming fundamentals, engineering skills, AI knowledge, and real-world project ability.
          </p>
        </section>

        {/* ROADMAP TIMELINE */}
        <section className="relative mb-24 max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[31px] md:left-[39px] top-12 bottom-12 w-[2px] bg-gradient-to-b from-purple-500 via-blue-500 to-[#05060A]"></div>
          
          <div className="flex flex-col gap-8 md:gap-12">
            {roadmapData.map((item, index) => (
              <div key={index} className="relative flex items-stretch gap-4 md:gap-8 group">
                
                {/* Timeline Node */}
                <div className="relative z-10 w-16 md:w-20 flex-shrink-0 flex justify-center pt-8">
                  <div className="w-5 h-5 rounded-full bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.6)] border-4 border-[#05060A] relative z-20 group-hover:scale-125 transition-transform duration-300">
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex-1 py-2">
                  <div className="bg-[#0D0F16] border border-slate-800 p-6 md:p-8 rounded-2xl hover:border-purple-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.05)] w-full">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-4">
                      <div className="flex flex-col">
                        <span className="text-purple-400 font-bold text-sm tracking-widest uppercase">
                          Month {item.month}
                        </span>
                      </div>
                      <div className="hidden md:block w-px h-6 bg-slate-800"></div>
                      <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                    
                    <p className="text-slate-400 text-sm md:text-base mb-6">
                      {item.desc}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#161822] text-slate-300 border border-[rgba(255,255,255,0.05)] shadow-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* FINAL DESTINATION */}
        <section className="text-center max-w-2xl mx-auto mb-24">
          <div className="bg-gradient-to-b from-purple-900/20 to-[#05060A] border border-purple-500/20 rounded-3xl p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-purple-500/10 blur-[80px] rounded-full"></div>
            <div className="relative z-10">
              <p className="text-xs font-bold text-purple-400 tracking-widest uppercase mb-4">Destination</p>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">AI ENGINEER</h2>
              <p className="text-slate-400 text-lg">
                Strong foundations. Real projects. Modern AI skills.
              </p>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="text-center pb-24">
          <button onClick={() => navigate('/pricing')} className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            Start the Journey <ArrowRight className="w-5 h-5" />
          </button>
        </section>
        
      </main>
      </div>
    </div>
  );
}
