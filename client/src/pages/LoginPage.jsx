import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading, error, user, setError } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);

  useEffect(() => { if (user) navigate("/"); }, [user, navigate]);
  useEffect(() => () => setError?.(null), [setError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(form.email, form.password);
    if (res.success) navigate("/quizzes");
  };

  return (
    <div style={{minHeight:"calc(100vh - 60px)",display:"flex",background:"var(--bg)"}}>
      {/* Left panel */}
      <div style={{flex:"1 1 50%",background:"linear-gradient(135deg,#4f46e5 0%,#7c3aed 50%,#ec4899 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"3rem",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
        <div style={{position:"absolute",bottom:-60,left:-60,width:250,height:250,borderRadius:"50%",background:"rgba(255,255,255,0.04)"}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:380,color:"#fff",textAlign:"center"}}>
          <div style={{width:56,height:56,borderRadius:14,background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,fontWeight:800,margin:"0 auto 1.5rem",border:"1px solid rgba(255,255,255,0.2)"}}>Q</div>
          <h2 style={{fontSize:"1.75rem",fontWeight:800,marginBottom:"0.75rem",color:"#fff",letterSpacing:"-0.03em"}}>Welcome back to Quizz.</h2>
          <p style={{color:"rgba(255,255,255,0.7)",fontSize:"0.9375rem",lineHeight:1.65,marginBottom:"2rem"}}>Continue your CS journey — 375+ questions across 15 subjects awaiting.</p>
          <div style={{display:"flex",flexDirection:"column",gap:"0.75rem"}}>
            {[["⚡","375+ Questions","Across 15 subjects"],["🏆","Leaderboard","Compete globally"],["💡","Explanations","Learn, don't just guess"]].map(([icon,title,sub])=>(
              <div key={title} style={{display:"flex",alignItems:"center",gap:"0.875rem",background:"rgba(255,255,255,0.08)",borderRadius:10,padding:"0.75rem 1rem",textAlign:"left",border:"1px solid rgba(255,255,255,0.1)"}}>
                <span style={{fontSize:20}}>{icon}</span>
                <div><div style={{fontWeight:700,fontSize:"0.875rem",color:"#fff"}}>{title}</div><div style={{fontSize:"0.75rem",color:"rgba(255,255,255,0.6)"}}>{sub}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{flex:"1 1 50%",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem",background:"var(--bg)"}}>
        <div style={{width:"100%",maxWidth:420,animation:"slideUp 0.35s ease-out"}}>
          <div style={{marginBottom:"2rem"}}>
            <h1 style={{fontSize:"1.625rem",fontWeight:800,letterSpacing:"-0.03em",marginBottom:"0.375rem"}}>Sign in to your account</h1>
            <p style={{color:"var(--text3)",fontSize:"0.875rem"}}>Don't have an account? <Link to="/register" style={{color:"var(--primary)",fontWeight:600}}>Sign up free</Link></p>
          </div>

          {error && (
            <div style={{background:"#fee2e2",border:"1px solid #fecaca",borderRadius:"var(--radius)",padding:"0.75rem 1rem",color:"#991b1b",fontSize:"0.8125rem",marginBottom:"1.25rem",display:"flex",gap:"0.5rem"}}>
              <span>⚠️</span>{error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{display:"flex",flexDirection:"column",gap:"1.125rem"}}>
            <div>
              <label style={{display:"block",fontSize:"0.8125rem",fontWeight:600,color:"var(--text2)",marginBottom:"0.4rem"}}>Email address</label>
              <input type="email" required placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="input"/>
            </div>

            <div>
              <label style={{display:"block",fontSize:"0.8125rem",fontWeight:600,color:"var(--text2)",marginBottom:"0.4rem"}}>Password</label>
              <div style={{position:"relative"}}>
                <input type={showPass?"text":"password"} required placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="input" style={{paddingRight:"2.75rem"}}/>
                <button type="button" onClick={()=>setShowPass(!showPass)} style={{position:"absolute",right:"0.75rem",top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--text4)",fontSize:"1rem",padding:0,display:"flex",alignItems:"center"}}>
                  {showPass?"🙈":"👁️"}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading} style={{width:"100%",padding:"0.75rem",fontSize:"0.9375rem",marginTop:"0.25rem",borderRadius:"var(--radius)"}}>
              {loading ? <span style={{display:"flex",alignItems:"center",gap:"0.5rem",justifyContent:"center"}}><svg style={{animation:"spin 0.7s linear infinite"}} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>Signing in...</span> : "Sign in →"}
            </button>
          </form>

          <div style={{marginTop:"1.5rem",paddingTop:"1.5rem",borderTop:"1px solid var(--border)",textAlign:"center"}}>
            <p style={{fontSize:"0.8125rem",color:"var(--text3)"}}>Or continue without an account —{" "}<Link to="/quizzes" style={{color:"var(--primary)",fontWeight:600}}>browse as guest</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}
