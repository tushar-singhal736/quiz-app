import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const pwStrength = (p) => {
  let s=0;
  if(p.length>=6)s++;if(/[A-Z]/.test(p))s++;if(/[0-9]/.test(p))s++;if(/[^A-Za-z0-9]/.test(p))s++;
  return s;
};
const STRENGTH_META = [{},
  {label:"Weak",color:"#ef4444"},
  {label:"Fair",color:"#f97316"},
  {label:"Good",color:"#f59e0b"},
  {label:"Strong",color:"#10b981"}
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading, error, user, setError } = useAuth();
  const [form, setForm] = useState({name:"",email:"",password:"",confirm:""});
  const [showPass, setShowPass] = useState(false);
  const [localError, setLocalError] = useState("");

  useEffect(()=>{if(user)navigate("/");},[user,navigate]);
  useEffect(()=>()=>setError?.(null),[setError]);

  const strength = pwStrength(form.password);
  const smeta = STRENGTH_META[strength] || {};

  const handleSubmit = async (e) => {
    e.preventDefault();setLocalError("");
    if(form.password!==form.confirm){setLocalError("Passwords do not match.");return;}
    if(form.password.length<6){setLocalError("Password must be at least 6 characters.");return;}
    const res = await register(form.name,form.email,form.password);
    if(res.success)navigate("/quizzes");
  };

  const anyError = localError || error;

  return (
    <div style={{minHeight:"calc(100vh - 60px)",display:"flex",background:"var(--bg)"}}>
      {/* Left */}
      <div style={{flex:"1 1 50%",background:"linear-gradient(135deg,#0ea5e9 0%,#4f46e5 50%,#7c3aed 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"3rem",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-80,right:-80,width:300,height:300,borderRadius:"50%",background:"rgba(255,255,255,0.06)"}}/>
        <div style={{position:"absolute",bottom:-60,left:-60,width:250,height:250,borderRadius:"50%",background:"rgba(255,255,255,0.04)"}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:380,color:"#fff",textAlign:"center"}}>
          <div style={{fontSize:"3rem",marginBottom:"1.5rem"}}>🚀</div>
          <h2 style={{fontSize:"1.75rem",fontWeight:800,marginBottom:"0.75rem",color:"#fff",letterSpacing:"-0.03em"}}>Start your CS prep journey</h2>
          <p style={{color:"rgba(255,255,255,0.7)",fontSize:"0.9375rem",lineHeight:1.65,marginBottom:"2rem"}}>Create a free account to track progress, compete on leaderboards, and master every CS topic.</p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.75rem",textAlign:"left"}}>
            {[["📚","15 Subjects"],["❓","375+ Questions"],["📊","Progress Tracking"],["🏆","Leaderboard"]].map(([icon,label])=>(
              <div key={label} style={{display:"flex",alignItems:"center",gap:"0.5rem",background:"rgba(255,255,255,0.1)",borderRadius:8,padding:"0.625rem 0.875rem",border:"1px solid rgba(255,255,255,0.15)"}}>
                <span style={{fontSize:16}}>{icon}</span>
                <span style={{fontSize:"0.8125rem",fontWeight:600,color:"#fff"}}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right */}
      <div style={{flex:"1 1 50%",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem",background:"var(--bg)"}}>
        <div style={{width:"100%",maxWidth:420,animation:"slideUp 0.35s ease-out"}}>
          <div style={{marginBottom:"2rem"}}>
            <h1 style={{fontSize:"1.625rem",fontWeight:800,letterSpacing:"-0.03em",marginBottom:"0.375rem"}}>Create your account</h1>
            <p style={{color:"var(--text3)",fontSize:"0.875rem"}}>Already have one? <Link to="/login" style={{color:"var(--primary)",fontWeight:600}}>Sign in</Link></p>
          </div>

          {anyError && (
            <div style={{background:"#fee2e2",border:"1px solid #fecaca",borderRadius:"var(--radius)",padding:"0.75rem 1rem",color:"#991b1b",fontSize:"0.8125rem",marginBottom:"1.25rem",display:"flex",gap:"0.5rem"}}>
              <span>⚠️</span>{anyError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
            <div>
              <label style={{display:"block",fontSize:"0.8125rem",fontWeight:600,color:"var(--text2)",marginBottom:"0.4rem"}}>Full name</label>
              <input type="text" required placeholder="Tushar Sharma" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="input"/>
            </div>
            <div>
              <label style={{display:"block",fontSize:"0.8125rem",fontWeight:600,color:"var(--text2)",marginBottom:"0.4rem"}}>Email address</label>
              <input type="email" required placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="input"/>
            </div>
            <div>
              <label style={{display:"block",fontSize:"0.8125rem",fontWeight:600,color:"var(--text2)",marginBottom:"0.4rem"}}>Password</label>
              <div style={{position:"relative"}}>
                <input type={showPass?"text":"password"} required placeholder="Min. 6 characters" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="input" style={{paddingRight:"2.75rem"}}/>
                <button type="button" onClick={()=>setShowPass(!showPass)} style={{position:"absolute",right:"0.75rem",top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--text4)",fontSize:"1rem",padding:0}}>
                  {showPass?"🙈":"👁️"}
                </button>
              </div>
              {form.password.length>0&&(
                <div style={{marginTop:"0.5rem"}}>
                  <div style={{display:"flex",gap:3,marginBottom:"0.25rem"}}>
                    {[1,2,3,4].map(i=><div key={i} style={{flex:1,height:3,borderRadius:99,background:strength>=i?smeta.color:"var(--bg3)",transition:"background 0.3s"}}/>)}
                  </div>
                  {smeta.label&&<span style={{fontSize:"0.75rem",color:smeta.color,fontWeight:600}}>{smeta.label}</span>}
                </div>
              )}
            </div>
            <div>
              <label style={{display:"block",fontSize:"0.8125rem",fontWeight:600,color:"var(--text2)",marginBottom:"0.4rem"}}>Confirm password</label>
              <input type="password" required placeholder="Repeat password" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} className="input"
                style={{borderColor:form.confirm&&form.confirm!==form.password?"var(--danger)":undefined}}/>
              {form.confirm&&form.confirm!==form.password&&<p style={{margin:"0.3rem 0 0",fontSize:"0.75rem",color:"var(--danger)",fontWeight:500}}>Passwords don't match</p>}
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{width:"100%",padding:"0.75rem",fontSize:"0.9375rem",borderRadius:"var(--radius)",marginTop:"0.25rem"}}>
              {loading?"Creating account...":"Create Account →"}
            </button>
          </form>

          <p style={{marginTop:"1.25rem",fontSize:"0.75rem",color:"var(--text4)",textAlign:"center"}}>
            By signing up, you agree to our <span style={{color:"var(--primary)",cursor:"pointer"}}>Terms of Service</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
