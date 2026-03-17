import React, { useEffect } from "react";
import { useQuiz } from "../context/QuizContext";
import LoadingSpinner from "../components/LoadingSpinner";
import { formatTime, getDifficultyClass } from "../utils/helpers";

const MEDALS = ["🥇","🥈","🥉"];

export default function LeaderboardPage() {
  const { leaderboard, fetchLeaderboard, loading, error } = useQuiz();

  useEffect(() => { fetchLeaderboard(); }, [fetchLeaderboard]);

  const top3 = leaderboard.slice(0,3);
  const rest = leaderboard.slice(3);

  const scoreColor = (pct) => pct>=90?"var(--success)":pct>=60?"var(--primary)":"var(--danger)";

  return (
    <div style={{maxWidth:900,margin:"0 auto",padding:"2.5rem 1.5rem",animation:"fadeIn 0.3s ease-out"}}>
      {/* Header */}
      <div style={{textAlign:"center",marginBottom:"2.5rem"}}>
        <div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:56,height:56,borderRadius:"var(--radius-lg)",background:"linear-gradient(135deg,#fbbf24,#f59e0b)",marginBottom:"1rem",fontSize:26}}>🏆</div>
        <h1 style={{fontSize:"1.875rem",fontWeight:800,letterSpacing:"-0.03em",marginBottom:"0.375rem"}}>Global Leaderboard</h1>
        <p style={{color:"var(--text3)",fontSize:"0.9375rem"}}>Top performers across all quizzes</p>
      </div>

      {loading ? <LoadingSpinner message="Loading leaderboard..."/> : error ? (
        <div style={{background:"#fee2e2",border:"1px solid #fecaca",borderRadius:"var(--radius)",padding:"1rem 1.25rem",color:"#991b1b",fontSize:"0.875rem",textAlign:"center"}}>⚠️ {error}</div>
      ) : leaderboard.length===0 ? (
        <div style={{textAlign:"center",padding:"4rem 1rem",color:"var(--text3)"}}>
          <div style={{fontSize:40,marginBottom:"1rem"}}>📋</div>
          <h3 style={{fontWeight:700}}>No scores yet</h3>
          <p style={{fontSize:"0.875rem"}}>Complete a quiz to appear here!</p>
        </div>
      ) : (
        <>
          {/* Podium */}
          {top3.length > 0 && (
            <div style={{display:"flex",alignItems:"flex-end",justifyContent:"center",gap:"1rem",marginBottom:"2.5rem",padding:"2rem 1rem 0"}}>
              {[top3[1],top3[0],top3[2]].filter(Boolean).map((entry,vi)=>{
                const rank = leaderboard.indexOf(entry)+1;
                const isFirst = rank===1;
                const heights = [90,130,70];
                return (
                  <div key={entry._id} style={{textAlign:"center",flex:isFirst?"0 0 160px":"0 0 130px",animation:`slideUp 0.4s ease-out ${vi*0.1}s both`}}>
                    <div style={{fontWeight:700,fontSize:isFirst?"0.9375rem":"0.8125rem",color:"var(--text)",marginBottom:"0.25rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{entry.playerName}</div>
                    <div style={{fontWeight:800,fontSize:isFirst?"1.25rem":"1rem",color:scoreColor(entry.percentage),marginBottom:"0.5rem"}}>{entry.percentage}%</div>
                    <div style={{height:heights[vi],background:rank===1?"linear-gradient(135deg,#fbbf24,#f59e0b)":rank===2?"linear-gradient(135deg,#9ca3af,#6b7280)":"linear-gradient(135deg,#d97706,#b45309)",borderRadius:"8px 8px 0 0",display:"flex",alignItems:"center",justifyContent:"center",fontSize:isFirst?32:24,boxShadow:"var(--shadow-md)"}}>
                      {MEDALS[rank-1]}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Table */}
          <div className="card" style={{overflow:"hidden"}}>
            {/* Header row */}
            <div style={{display:"grid",gridTemplateColumns:"52px 1fr 140px 90px 80px 75px",padding:"0.75rem 1.25rem",background:"var(--surface2)",borderBottom:"1px solid var(--border)",fontSize:"0.6875rem",fontWeight:700,color:"var(--text4)",textTransform:"uppercase",letterSpacing:"0.06em",gap:"0.5rem"}}>
              <span>Rank</span><span>Player</span><span>Quiz</span><span>Score</span><span>Time</span><span>Level</span>
            </div>
            {[...top3,...rest].map((entry,idx)=>(
              <div key={entry._id} style={{display:"grid",gridTemplateColumns:"52px 1fr 140px 90px 80px 75px",padding:"0.875rem 1.25rem",borderBottom:idx<leaderboard.length-1?"1px solid var(--border)":"none",alignItems:"center",gap:"0.5rem",background:idx===0?"rgba(251,191,36,0.04)":"transparent",transition:"background 0.15s",cursor:"default"}}
                onMouseEnter={e=>{if(idx>0)e.currentTarget.style.background="var(--surface2)"}}
                onMouseLeave={e=>{if(idx>0)e.currentTarget.style.background="transparent"}}
              >
                <span style={{fontWeight:800,fontSize:"0.9rem"}}>{idx<3?MEDALS[idx]:`#${idx+1}`}</span>
                <div style={{display:"flex",alignItems:"center",gap:"0.625rem"}}>
                  <div style={{width:30,height:30,borderRadius:"50%",background:`hsl(${(entry.playerName.charCodeAt(0)*37)%360},60%,${idx===0?"60%":"70%"})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.6875rem",fontWeight:800,color:"#fff",flexShrink:0}}>{entry.playerName.slice(0,2).toUpperCase()}</div>
                  <span style={{fontWeight:600,fontSize:"0.875rem",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{entry.playerName}</span>
                </div>
                <span style={{fontSize:"0.8125rem",color:"var(--text3)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{entry.quizTitle?.split("—")[0]?.trim()}</span>
                <div>
                  <span style={{fontWeight:800,fontSize:"0.9375rem",color:scoreColor(entry.percentage)}}>{entry.percentage}%</span>
                  <span style={{fontSize:"0.6875rem",color:"var(--text4)",marginLeft:4}}>({entry.correctAnswers}/{entry.totalQuestions})</span>
                </div>
                <span style={{fontSize:"0.8125rem",fontFamily:"'JetBrains Mono',monospace",color:"var(--text3)"}}>{formatTime(entry.timeTaken)}</span>
                <span className={`badge badge-${entry.difficulty}`}>{entry.difficulty}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
