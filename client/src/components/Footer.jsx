import React from "react";
import { Link } from "react-router-dom";

const COLS = {
  "Platform": [["Home","/"],["All Quizzes","/quizzes"],["Leaderboard","/leaderboard"],["Sign Up","/register"]],
  "CS Core": [["DSA","/quizzes?category=DSA"],["DBMS","/quizzes?category=DBMS"],["Operating Systems","/quizzes?category=OS"],["Computer Networks","/quizzes?category=Networks"],["System Design","/quizzes?category=SystemDesign"]],
  "Languages": [["JavaScript","/quizzes?category=JavaScript"],["Python","/quizzes?category=Python"],["Java","/quizzes?category=Java"],["TypeScript","/quizzes?category=TypeScript"],["C / C++","/quizzes?category=C/C++"]],
  "Frameworks": [["React.js","/quizzes?category=React"],["Node.js","/quizzes?category=Node.js"],["COA","/quizzes?category=COA"],["Git","/quizzes?category=Git"],["Mathematics","/quizzes?category=Mathematics"]],
};

const STACK = ["React 18","Node.js","Express","MongoDB","JWT","REST API"];

export default function Footer() {
  return (
    <footer style={{background:"var(--surface)",borderTop:"1px solid var(--border)",marginTop:"auto"}}>
      <div style={{maxWidth:1200,margin:"0 auto",padding:"3rem 1.5rem 2rem"}}>
        <div className="footer-grid" style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr",gap:"2rem",marginBottom:"2.5rem"}}>
          {/* Brand */}
          <div>
            <div style={{display:"flex",alignItems:"center",gap:"0.5rem",marginBottom:"1rem"}}>
              <div style={{width:30,height:30,borderRadius:7,background:"linear-gradient(135deg,#4f46e5,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:800,color:"#fff"}}>Q</div>
              <span style={{fontWeight:800,fontSize:"1rem",letterSpacing:"-0.03em"}}>Quizz<span style={{color:"var(--primary)"}}>.</span></span>
            </div>
            <p style={{fontSize:"0.8125rem",color:"var(--text3)",lineHeight:1.7,maxWidth:240,marginBottom:"1.25rem"}}>
              A full-stack quiz platform for CS & engineering students. 375+ questions, 15 subjects, built with the MERN stack.
            </p>
            <div style={{display:"flex",flexWrap:"wrap",gap:"0.375rem"}}>
              {STACK.map(t=>(
                <span key={t} style={{fontSize:"0.6875rem",fontWeight:600,background:"var(--surface2)",color:"var(--text3)",padding:"0.2rem 0.5rem",borderRadius:4,border:"1px solid var(--border)",fontFamily:"'JetBrains Mono',monospace"}}>{t}</span>
              ))}
            </div>
          </div>
          {/* Link columns */}
          {Object.entries(COLS).map(([group,links])=>(
            <div key={group}>
              <h4 style={{fontSize:"0.6875rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--text3)",marginBottom:"0.875rem"}}>{group}</h4>
              <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:"0.5rem"}}>
                {links.map(([label,to])=>(
                  <li key={label}>
                    <Link to={to} style={{fontSize:"0.8125rem",color:"var(--text3)",transition:"color 0.15s"}}
                      onMouseEnter={e=>e.target.style.color="var(--primary)"}
                      onMouseLeave={e=>e.target.style.color="var(--text3)"}
                    >{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="footer-bottom" style={{borderTop:"1px solid var(--border)",paddingTop:"1.5rem",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem"}}>
          <p style={{fontSize:"0.75rem",color:"var(--text4)"}}>© {new Date().getFullYear()} Quizz Platform. Built with MERN Stack.</p>
          <div className="footer-bottom-meta" style={{display:"flex",gap:"1.5rem"}}>
            {[["15 Subjects","✓"],["375+ Questions","✓"],["JWT Auth","✓"],["REST API","✓"]].map(([label,icon])=>(
              <span key={label} style={{fontSize:"0.75rem",color:"var(--text4)",display:"flex",alignItems:"center",gap:"0.3rem"}}>
                <span style={{color:"var(--success)",fontWeight:700}}>{icon}</span>{label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
