import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { getDifficultyClass, categoryIcon, truncate } from "../utils/helpers";
import { SkeletonCard } from "../components/LoadingSpinner";

const DIFFS = ["all","easy","medium","hard"];

export default function QuizzesPage() {
  const { quizzes, fetchQuizzes, loading, error } = useQuiz();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [diff, setDiff] = useState("all");
  const [search, setSearch] = useState("");
  const category = searchParams.get("category");

  useEffect(() => { fetchQuizzes(diff === "all" ? null : diff); }, [diff, fetchQuizzes]);

  const filtered = quizzes.filter(q => {
    const matchCat = category ? q.category === category : true;
    const matchSearch = search ? q.title.toLowerCase().includes(search.toLowerCase()) || q.category.toLowerCase().includes(search.toLowerCase()) : true;
    return matchCat && matchSearch;
  });

  return (
    <div style={{maxWidth:1200,margin:"0 auto",padding:"2.5rem 1.5rem",animation:"fadeIn 0.3s ease-out"}}>
      {/* Header */}
      <div style={{marginBottom:"2rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.5rem",marginBottom:"0.375rem"}}>
          {category && (
            <button onClick={()=>setSearchParams({})} style={{display:"flex",alignItems:"center",gap:"0.25rem",fontSize:"0.8125rem",color:"var(--text3)",background:"none",border:"none",cursor:"pointer",padding:0}}
              onMouseEnter={e=>e.currentTarget.style.color="var(--primary)"}
              onMouseLeave={e=>e.currentTarget.style.color="var(--text3)"}
            >← All Subjects</button>
          )}
        </div>
        <h1 style={{fontSize:"1.75rem",fontWeight:800,letterSpacing:"-0.03em",marginBottom:"0.375rem"}}>
          {category ? `${categoryIcon(category)} ${category}` : "All Quizzes"}
        </h1>
        <p style={{color:"var(--text3)",fontSize:"0.875rem",margin:0}}>{filtered.length} quiz{filtered.length!==1?"zes":""} available</p>
      </div>

      {/* Controls */}
      <div style={{display:"flex",gap:"0.75rem",marginBottom:"2rem",flexWrap:"wrap",alignItems:"center"}}>
        {/* Search */}
        <div style={{position:"relative",flex:"1 1 240px",minWidth:200}}>
          <svg style={{position:"absolute",left:"0.75rem",top:"50%",transform:"translateY(-50%)",pointerEvents:"none"}} width="16" height="16" fill="none" stroke="var(--text4)" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input type="text" placeholder="Search quizzes..." value={search} onChange={e=>setSearch(e.target.value)} className="input" style={{paddingLeft:"2.25rem"}}/>
        </div>

        {/* Difficulty filter */}
        <div style={{display:"flex",background:"var(--surface2)",borderRadius:"var(--radius)",padding:3,border:"1px solid var(--border)",gap:2}}>
          {DIFFS.map(d=>(
            <button key={d} onClick={()=>{setDiff(d);if(category)setSearchParams({});}}
              style={{padding:"0.375rem 0.875rem",borderRadius:"var(--radius-sm)",border:"none",cursor:"pointer",fontSize:"0.8125rem",fontWeight:diff===d?700:500,textTransform:"capitalize",background:diff===d?"var(--surface)":"transparent",color:diff===d?"var(--text)":"var(--text3)",boxShadow:diff===d?"var(--shadow-sm)":"none",transition:"all 0.15s"}}
            >{d === "all" ? "All" : d}</button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={{background:"#fee2e2",border:"1px solid #fecaca",borderRadius:"var(--radius)",padding:"1rem 1.25rem",color:"#991b1b",marginBottom:"1.5rem",fontSize:"0.875rem",display:"flex",gap:"0.5rem",alignItems:"center"}}>
          <span>⚠️</span> {error} — Make sure the server is running on port 5000.
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"1rem"}}>
          {Array.from({length:6}).map((_,i)=><SkeletonCard key={i}/>)}
        </div>
      ) : filtered.length === 0 ? (
        <div style={{textAlign:"center",padding:"5rem 1rem",color:"var(--text3)"}}>
          <div style={{fontSize:40,marginBottom:"1rem"}}>📭</div>
          <h3 style={{fontWeight:700,marginBottom:"0.375rem"}}>No quizzes found</h3>
          <p style={{fontSize:"0.875rem",margin:0}}>Try a different filter or seed the database.</p>
        </div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"1rem"}}>
          {filtered.map((quiz,i)=>(
            <QuizCard key={quiz._id} quiz={quiz} index={i} onStart={()=>navigate(`/quiz/${quiz._id}`)}/>
          ))}
        </div>
      )}
    </div>
  );
}

function QuizCard({quiz, index, onStart}) {
  const DIFF_COLOR = {easy:"var(--success)",medium:"var(--accent)",hard:"var(--danger)"};
  return (
    <div className="card card-hover" style={{padding:"1.375rem",display:"flex",flexDirection:"column",gap:"0",cursor:"pointer",animation:`slideUp 0.35s ease-out ${index*0.04}s both`}} onClick={onStart}>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:"1rem"}}>
        <div style={{width:42,height:42,borderRadius:"var(--radius)",background:"var(--surface2)",border:"1px solid var(--border)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{categoryIcon(quiz.category)}</div>
        <span className={`badge badge-${quiz.difficulty}`}>{quiz.difficulty}</span>
      </div>

      <h3 style={{fontSize:"0.9375rem",fontWeight:700,color:"var(--text)",marginBottom:"0.375rem",lineHeight:1.35}}>{quiz.title}</h3>
      {quiz.description && <p style={{fontSize:"0.8125rem",color:"var(--text3)",lineHeight:1.55,marginBottom:"1rem",flex:1}}>{truncate(quiz.description,80)}</p>}

      <div style={{display:"flex",alignItems:"center",gap:"1rem",paddingTop:"0.875rem",borderTop:"1px solid var(--border)",marginTop:"auto"}}>
        <Stat label={`${quiz.totalQuestions} Questions`}/>
        <Stat label={`${quiz.playCount} plays`}/>
        <div style={{marginLeft:"auto"}}>
          <span style={{fontSize:"0.6875rem",fontWeight:700,color:DIFF_COLOR[quiz.difficulty],background:`${DIFF_COLOR[quiz.difficulty]}18`,padding:"0.2rem 0.5rem",borderRadius:4,textTransform:"uppercase",letterSpacing:"0.04em"}}>{quiz.category}</span>
        </div>
      </div>
    </div>
  );
}

function Stat({label}) {
  return <span style={{fontSize:"0.75rem",color:"var(--text4)",fontWeight:500}}>{label}</span>;
}
