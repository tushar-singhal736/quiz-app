import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { categoryIcon } from "../utils/helpers";

const SUBJECTS = [
  {name:"DSA",        desc:"Arrays, Trees, Graphs, DP",         border:"#16a34a", qs:25, diff:"hard"},
  {name:"DBMS",       desc:"SQL, ACID, Normalization",           border:"#7c3aed", qs:25, diff:"medium"},
  {name:"OS",         desc:"Scheduling, Memory, Deadlock",       border:"#2563eb", qs:25, diff:"hard"},
  {name:"COA",        desc:"Pipelining, Cache, RISC/CISC",       border:"#e11d48", qs:25, diff:"hard"},
  {name:"Networks",   desc:"OSI, TCP/IP, Routing, TLS",          border:"#0891b2", qs:25, diff:"medium"},
  {name:"SystemDesign",desc:"Scalability, CAP, Microservices",   border:"#6366f1", qs:25, diff:"hard"},
  {name:"JavaScript", desc:"Closures, Async, Prototypes",        border:"#ca8a04", qs:25, diff:"medium"},
  {name:"Python",     desc:"OOP, Generators, Decorators",        border:"#16a34a", qs:25, diff:"medium"},
  {name:"Java",       desc:"JVM, Collections, Threads",          border:"#ea580c", qs:25, diff:"medium"},
  {name:"C/C++",      desc:"Pointers, STL, Memory Mgmt",         border:"#0284c7", qs:25, diff:"hard"},
  {name:"React",      desc:"Hooks, Context, Performance",        border:"#0ea5e9", qs:25, diff:"medium"},
  {name:"Node.js",    desc:"Event Loop, Streams, JWT",           border:"#65a30d", qs:25, diff:"medium"},
  {name:"TypeScript", desc:"Types, Generics, Utility Types",     border:"#3b82f6", qs:25, diff:"medium"},
  {name:"Mathematics",desc:"Calculus, Probability, LA",          border:"#a21caf", qs:25, diff:"medium"},
  {name:"Git",        desc:"Branching, Rebase, Workflows",       border:"#f97316", qs:25, diff:"easy"},
];

const STATS = [
  {value:"15",     label:"Subjects"},
  {value:"375+",   label:"Questions"},
  {value:"3",      label:"Difficulty Levels"},
  {value:"MERN",   label:"Tech Stack"},
];

const FEATURES = [
  {icon:"⏱️", title:"Timed Questions",        desc:"Per-question countdown with visual progress bar."},
  {icon:"📊", title:"Instant Analytics",       desc:"Score breakdown, accuracy, time taken per quiz."},
  {icon:"🏆", title:"Global Leaderboard",      desc:"Rank against others with a podium-style board."},
  {icon:"💡", title:"Answer Explanations",     desc:"Understand why each answer is correct in detail."},
  {icon:"🌙", title:"Dark Mode",               desc:"Full dark theme, persisted across sessions."},
  {icon:"🔐", title:"JWT Authentication",       desc:"Secure login & registration with bcrypt + JWT."},
];

const DIFF_COLORS = {easy:"var(--success)",medium:"var(--accent)",hard:"var(--danger)"};

export default function HomePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div>
      {/* ── Hero ── */}
      <section style={{background:"var(--surface)",borderBottom:"1px solid var(--border)",padding:"5rem 1.5rem 4rem"}}>
        <div style={{maxWidth:760,margin:"0 auto",textAlign:"center"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",background:"var(--primary-light)",border:"1px solid var(--primary-border)",borderRadius:99,padding:"0.3rem 0.875rem",marginBottom:"1.75rem"}}>
            <span style={{width:6,height:6,borderRadius:"50%",background:"var(--primary)",display:"inline-block",animation:"pulse 2s infinite"}}/>
            <span style={{fontSize:"0.75rem",fontWeight:700,color:"var(--primary)",letterSpacing:"0.04em",textTransform:"uppercase"}}>375+ Questions · 15 Subjects · MERN Stack</span>
          </div>

          <h1 style={{fontSize:"clamp(2.25rem,6vw,3.75rem)",fontWeight:800,letterSpacing:"-0.04em",lineHeight:1.1,marginBottom:"1.25rem",color:"var(--text)"}}>
            The Ultimate{" "}
            <span style={{background:"linear-gradient(135deg,#4f46e5,#7c3aed,#ec4899)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>CS Quiz</span>
            {" "}Platform
          </h1>

          <p style={{fontSize:"1.125rem",color:"var(--text3)",maxWidth:560,margin:"0 auto 2.5rem",lineHeight:1.7}}>
            Master DSA, DBMS, OS, COA, Networks, System Design, JavaScript, Python and more — through timed, interactive quizzes with detailed explanations.
          </p>

          <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn btn-primary btn-lg" onClick={()=>navigate("/quizzes")}>
              Start Practicing
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            {!user && <Link to="/register" className="btn btn-secondary btn-lg">Create Free Account</Link>}
            <button className="btn btn-ghost btn-lg" onClick={()=>navigate("/leaderboard")}>🏆 Leaderboard</button>
          </div>

          {/* Social proof */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"1.5rem",marginTop:"2.5rem",flexWrap:"wrap"}}>
            {STATS.map(s=>(
              <div key={s.label} style={{textAlign:"center"}}>
                <div style={{fontSize:"1.5rem",fontWeight:800,color:"var(--text)",letterSpacing:"-0.03em"}}>{s.value}</div>
                <div style={{fontSize:"0.75rem",color:"var(--text3)",fontWeight:500,marginTop:1}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{padding:"4rem 1.5rem",maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
          <h2 style={{fontSize:"1.75rem",fontWeight:800,letterSpacing:"-0.03em",marginBottom:"0.5rem"}}>Everything you need to ace your exams</h2>
          <p style={{color:"var(--text3)",fontSize:"0.9375rem"}}>Built for focused, exam-ready practice sessions.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:"1rem"}}>
          {FEATURES.map((f,i)=>(
            <div key={f.title} className="card" style={{padding:"1.5rem",animation:`slideUp 0.4s ease-out ${i*0.05}s both`}}>
              <div style={{fontSize:28,marginBottom:"0.75rem"}}>{f.icon}</div>
              <h3 style={{fontSize:"0.9375rem",fontWeight:700,marginBottom:"0.375rem",color:"var(--text)"}}>{f.title}</h3>
              <p style={{fontSize:"0.8125rem",color:"var(--text3)",lineHeight:1.6,margin:0}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Subjects ── */}
      <section style={{padding:"0 1.5rem 4rem",maxWidth:1200,margin:"0 auto"}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"1.75rem",flexWrap:"wrap",gap:"1rem"}}>
          <div>
            <h2 style={{fontSize:"1.75rem",fontWeight:800,letterSpacing:"-0.03em",marginBottom:"0.375rem"}}>All 15 Subjects</h2>
            <p style={{color:"var(--text3)",fontSize:"0.9375rem",margin:0}}>25 questions each · Detailed explanations · Multiple difficulties</p>
          </div>
          <button className="btn btn-secondary" onClick={()=>navigate("/quizzes")}>View All →</button>
        </div>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:"0.875rem"}}>
          {SUBJECTS.map((s,i)=>(
            <button key={s.name} onClick={()=>navigate(`/quizzes?category=${s.name}`)}
              style={{background:"var(--surface)",border:`1px solid var(--border)`,borderRadius:"var(--radius-lg)",padding:"1.25rem",cursor:"pointer",textAlign:"left",transition:"all 0.18s ease",animation:`slideUp 0.4s ease-out ${i*0.03}s both`}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=s.border;e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="var(--shadow-lg)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}
            >
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"0.75rem"}}>
                <span style={{fontSize:22}}>{categoryIcon(s.name)}</span>
                <span style={{fontSize:"0.625rem",fontWeight:700,color:DIFF_COLORS[s.diff],background:`${DIFF_COLORS[s.diff]}18`,padding:"0.15rem 0.5rem",borderRadius:99,textTransform:"uppercase",letterSpacing:"0.05em"}}>{s.diff}</span>
              </div>
              <div style={{fontWeight:700,fontSize:"0.9rem",color:"var(--text)",marginBottom:"0.25rem"}}>{s.name}</div>
              <div style={{fontSize:"0.75rem",color:"var(--text3)",marginBottom:"0.625rem",lineHeight:1.4}}>{s.desc}</div>
              <div style={{fontSize:"0.6875rem",color:"var(--text4)",fontWeight:600}}>{s.qs} questions</div>
            </button>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      {!user && (
        <section style={{padding:"0 1.5rem 4rem",maxWidth:1200,margin:"0 auto"}}>
          <div style={{background:"linear-gradient(135deg,#4f46e5,#7c3aed)",borderRadius:"var(--radius-xl)",padding:"3rem 2rem",textAlign:"center",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-40,right:-40,width:200,height:200,borderRadius:"50%",background:"rgba(255,255,255,0.05)"}}/>
            <div style={{position:"absolute",bottom:-60,left:-20,width:160,height:160,borderRadius:"50%",background:"rgba(255,255,255,0.05)"}}/>
            <div style={{position:"relative",zIndex:1}}>
              <h2 style={{fontSize:"1.75rem",fontWeight:800,color:"#fff",marginBottom:"0.625rem",letterSpacing:"-0.03em"}}>Ready to start your prep?</h2>
              <p style={{color:"rgba(255,255,255,0.75)",marginBottom:"2rem",fontSize:"1rem"}}>Join and track your progress across all 15 subjects.</p>
              <div style={{display:"flex",gap:"0.75rem",justifyContent:"center",flexWrap:"wrap"}}>
                <Link to="/register" className="btn btn-lg" style={{background:"#fff",color:"#4f46e5",fontWeight:700}}>Get Started Free →</Link>
                <button className="btn btn-lg" onClick={()=>navigate("/quizzes")} style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"1px solid rgba(255,255,255,0.3)"}}>Browse Quizzes</button>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
