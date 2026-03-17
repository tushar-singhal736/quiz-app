export const formatTime = (s) => {
  if(s<=0)return"0:00";
  return`${Math.floor(s/60)}:${(s%60).toString().padStart(2,"0")}`;
};
export const getDifficultyClass = (d) => ({easy:"badge-easy",medium:"badge-medium",hard:"badge-hard"}[d]||"badge-primary");
export const getGrade = (pct) => {
  if(pct>=90)return{label:"Excellent! 🏆",color:"var(--success)"};
  if(pct>=75)return{label:"Great Job! 🎯",color:"var(--secondary)"};
  if(pct>=60)return{label:"Passed! ✅",color:"var(--accent)"};
  return{label:"Keep Practicing 📖",color:"var(--danger)"};
};
export const ordinal=(n)=>{const s=["th","st","nd","rd"];const v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
export const truncate=(str,len=70)=>str?.length>len?str.slice(0,len)+"…":str;
export const categoryIcon=(cat)=>({"JavaScript":"🟡","Python":"🐍","Java":"☕","C/C++":"⚙️","DSA":"🌳","DBMS":"🗄️","OS":"💻","COA":"🔧","Networks":"🌐","Mathematics":"📐","React":"⚛️","Node.js":"🟢","TypeScript":"📘","Git":"🐙","SystemDesign":"🏗️","MongoDB":"🍃","Express":"🚂","CSS":"🎨","General":"📚"}[cat]||"📚");
export const rankMedal=(r)=>r===1?"🥇":r===2?"🥈":r===3?"🥉":`#${r}`;
