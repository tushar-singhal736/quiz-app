import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/quizzes", label: "Quizzes" },
  { to: "/leaderboard", label: "Leaderboard" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const initials = user?.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0,2) || "U";

  return (
    <>
    <nav className="site-nav" style={{background:"var(--surface)",borderBottom:"1px solid var(--border)",position:"sticky",top:0,zIndex:200,backdropFilter:"blur(12px)"}}>
      <div style={{maxWidth:1200,margin:"0 auto",padding:"0 1.5rem",height:60,display:"flex",alignItems:"center",gap:"1.5rem"}}>
        
        {/* Logo */}
        <Link to="/" style={{display:"flex",alignItems:"center",gap:"0.5rem",flexShrink:0}}>
          <div style={{width:32,height:32,borderRadius:8,background:"linear-gradient(135deg,#4f46e5,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:800,color:"#fff",letterSpacing:"-0.05em"}}>Q</div>
          <span style={{fontWeight:800,fontSize:"1.05rem",color:"var(--text)",letterSpacing:"-0.03em"}}>Quizz<span style={{color:"var(--primary)"}}>.</span></span>
        </Link>

        {/* Desktop Links */}
        <div className="nav-links" style={{display:"flex",alignItems:"center",gap:"0.25rem",flex:1}}>
          {NAV_LINKS.map(link => {
            const active = pathname === link.to;
            return (
              <Link key={link.to} to={link.to} style={{padding:"0.4rem 0.875rem",borderRadius:"var(--radius)",fontSize:"0.875rem",fontWeight:active?700:500,color:active?"var(--primary)":"var(--text3)",background:active?"var(--primary-light)":"transparent",transition:"all 0.15s"}}>
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right */}
        <div className="nav-actions" style={{display:"flex",alignItems:"center",gap:"0.5rem",flexShrink:0}}>
          {/* Theme */}
          <button onClick={toggleTheme} className="btn btn-icon btn-ghost nav-theme-toggle" title={isDark?"Light mode":"Dark mode"} aria-label={isDark?"Switch to light mode":"Switch to dark mode"} style={{fontSize:16,width:36,height:36}}>
            {isDark ? "🌙" : "☀️"}
          </button>

          {user ? (
            <div ref={dropRef} className="nav-auth" style={{position:"relative"}}>
              <button onClick={() => setDropOpen(d=>!d)} style={{display:"flex",alignItems:"center",gap:"0.5rem",padding:"0.35rem 0.75rem 0.35rem 0.35rem",borderRadius:99,border:"1px solid var(--border)",background:"var(--surface)",cursor:"pointer",transition:"all 0.15s"}}
                onMouseEnter={e=>e.currentTarget.style.borderColor="var(--primary)"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border)"}
              >
                <div style={{width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,var(--primary),#7c3aed)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.7rem",fontWeight:800}}>{initials}</div>
                <span style={{fontSize:"0.8125rem",fontWeight:600,color:"var(--text2)",maxWidth:90,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name.split(" ")[0]}</span>
                <svg width="12" height="12" fill="none" stroke="var(--text3)" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
              </button>

              {dropOpen && (
                <div style={{position:"absolute",right:0,top:"calc(100% + 8px)",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"var(--radius-lg)",boxShadow:"var(--shadow-xl)",minWidth:200,zIndex:300,overflow:"hidden",animation:"scaleIn 0.15s ease-out"}}>
                  <div style={{padding:"0.875rem 1rem",borderBottom:"1px solid var(--border)"}}>
                    <div style={{fontWeight:700,fontSize:"0.875rem",color:"var(--text)"}}>{user.name}</div>
                    <div style={{fontSize:"0.75rem",color:"var(--text3)",marginTop:2}}>{user.email}</div>
                  </div>
                  <div style={{padding:"0.375rem"}}>
                    <Link to="/quizzes" onClick={()=>setDropOpen(false)} style={{display:"flex",alignItems:"center",gap:"0.625rem",padding:"0.5rem 0.75rem",borderRadius:"var(--radius-sm)",fontSize:"0.8125rem",color:"var(--text2)",fontWeight:500,transition:"background 0.1s"}}
                      onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                    >
                      <span>📚</span> My Quizzes
                    </Link>
                    <Link to="/leaderboard" onClick={()=>setDropOpen(false)} style={{display:"flex",alignItems:"center",gap:"0.625rem",padding:"0.5rem 0.75rem",borderRadius:"var(--radius-sm)",fontSize:"0.8125rem",color:"var(--text2)",fontWeight:500,transition:"background 0.1s"}}
                      onMouseEnter={e=>e.currentTarget.style.background="var(--surface2)"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                    >
                      <span>🏆</span> Leaderboard
                    </Link>
                    <div style={{height:1,background:"var(--border)",margin:"0.375rem 0"}}/>
                    <button onClick={()=>{logout();setDropOpen(false);navigate("/login");}} style={{display:"flex",alignItems:"center",gap:"0.625rem",padding:"0.5rem 0.75rem",borderRadius:"var(--radius-sm)",fontSize:"0.8125rem",color:"var(--danger)",fontWeight:600,background:"none",border:"none",cursor:"pointer",width:"100%",transition:"background 0.1s"}}
                      onMouseEnter={e=>e.currentTarget.style.background="#fee2e2"}
                      onMouseLeave={e=>e.currentTarget.style.background="transparent"}
                    >
                      <span>→</span> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-auth" style={{display:"flex",gap:"0.375rem"}}>
              <Link to="/login" className="btn btn-secondary btn-sm">Log in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign up free</Link>
            </div>
          )}
          <button type="button" className="nav-menu-toggle" aria-label={mobileOpen?"Close navigation menu":"Open navigation menu"} aria-expanded={mobileOpen} onClick={()=>setMobileOpen(open=>!open)}>
            {mobileOpen ? (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            )}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="nav-mobile-menu">
          {NAV_LINKS.map(link=>(
            <Link key={link.to} to={link.to} onClick={()=>setMobileOpen(false)} className={pathname===link.to?"nav-mobile-link active":"nav-mobile-link"}>{link.label}</Link>
          ))}
          {user ? (
            <button className="nav-mobile-link nav-mobile-signout" onClick={()=>{logout();setMobileOpen(false);navigate("/login");}}>Sign out</button>
          ) : (
            <div className="nav-mobile-auth">
              <Link to="/login" onClick={()=>setMobileOpen(false)} className="btn btn-secondary">Log in</Link>
              <Link to="/register" onClick={()=>setMobileOpen(false)} className="btn btn-primary">Sign up free</Link>
            </div>
          )}
        </div>
      )}
    </nav>
    </>
  );
}
