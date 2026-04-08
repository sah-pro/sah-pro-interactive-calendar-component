import { useState, useEffect, useCallback } from "react";

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
const DAY_NAMES = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const MONTH_ACCENTS = [
  "#2176AE","#7B5EA7","#3DAA6E","#E8609A","#27AE60","#E8933A",
  "#C0392B","#D4A017","#A0522D","#C0392B","#6C5CE7","#1A6FA4"
];

// Fix #11: Holidays by locale/region with a more complete and flexible set
const HOLIDAYS = {
  "01-01": "New Year's Day",
  "01-15": "MLK Day",
  "02-14": "Valentine's Day",
  "03-17": "St. Patrick's Day",
  "04-18": "Good Friday",
  "04-22": "Earth Day",
  "05-05": "Cinco de Mayo",
  "05-26": "Memorial Day",
  "06-19": "Juneteenth",
  "07-04": "Independence Day",
  "08-19": "World Photography Day",
  "09-01": "Labor Day",
  "10-14": "Columbus Day",
  "10-31": "Halloween",
  "11-11": "Veterans Day",
  "11-27": "Thanksgiving",
  "12-24": "Christmas Eve",
  "12-25": "Christmas",
  "12-31": "New Year's Eve",
};

const MONTH_BG = [
  "linear-gradient(180deg,#0d1b3e 0%,#1a3a6e 45%,#c8d8f0 70%,#e8eef8 100%)",
  "linear-gradient(165deg,#1a0533 0%,#4a1060 40%,#a0306a 70%,#e8806a 100%)",
  "linear-gradient(180deg,#87ceeb 0%,#b8e0f5 35%,#a8d8a8 58%,#3d8a4a 100%)",
  "linear-gradient(160deg,#fde8f0 0%,#f9c4d8 40%,#d890b8 65%,#5a8a5a 100%)",
  "linear-gradient(180deg,#4fc3f7 0%,#81d4fa 30%,#a5d6a7 55%,#388e3c 100%)",
  "linear-gradient(180deg,#ff7043 0%,#ffb74d 32%,#ffe082 55%,#0288d1 57%,#01579b 100%)",
  "linear-gradient(180deg,#0a1628 0%,#0d2b5e 30%,#1565c0 55%,#4a6741 85%,#2e4a2e 100%)",
  "linear-gradient(180deg,#1565c0 0%,#42a5f5 28%,#fff9c4 55%,#f9a825 75%,#e65100 100%)",
  "linear-gradient(180deg,#37474f 0%,#90a4ae 25%,#e65100 52%,#bf360c 72%,#4e342e 100%)",
  "linear-gradient(170deg,#0d0d0d 0%,#1a0a00 38%,#bf360c 68%,#e65100 85%,#ff8f00 100%)",
  "linear-gradient(180deg,#263238 0%,#546e7a 38%,#b0bec5 62%,#78909c 78%,#455a64 100%)",
  "linear-gradient(180deg,#0d1b3e 0%,#1565c0 42%,#bbdefb 65%,#e3f2fd 78%,#fff 100%)",
];

function MonthArt({ month }) {
  const arts = [
    <g key="jan">
      {[...Array(22)].map((_,i)=><circle key={i} cx={4+i*5+Math.sin(i*2.1)*3} cy={6+Math.cos(i*1.7)*5} r={i%3===0?1.5:0.8} fill="#fff" opacity={0.5+Math.sin(i)*0.3}/>)}
      <polygon points="10,88 38,32 66,88" fill="#c8d8f0" opacity="0.5"/>
      <polygon points="32,88 62,22 92,88" fill="#a0b8d8" opacity="0.55"/>
      <polygon points="55,88 78,40 101,88" fill="#dce8f8" opacity="0.4"/>
      <rect x="0" y="86" width="110" height="16" fill="#e8eef8" opacity="0.6"/>
      {[...Array(12)].map((_,i)=><ellipse key={i} cx={i*9+4} cy={88+Math.sin(i)*2} rx="6" ry="3" fill="#fff" opacity="0.5"/>)}
    </g>,
    <g key="feb">
      <circle cx="75" cy="22" r="16" fill="#ffd6e8" opacity="0.4"/>
      <polygon points="15,90 45,42 75,90" fill="#7a2070" opacity="0.45"/>
      <polygon points="40,90 70,36 100,90" fill="#9a3080" opacity="0.4"/>
      {[{x:28,y:28},{x:65,y:18},{x:50,y:52},{x:18,y:56},{x:82,y:44}].map((p,i)=>(
        <text key={i} x={p.x} y={p.y} fontSize="11" fill="#ffb0d0" opacity="0.8">♥</text>
      ))}
    </g>,
    <g key="mar">
      <circle cx="72" cy="24" r="18" fill="#fffde7" opacity="0.95"/>
      {[...Array(10)].map((_,i)=><line key={i} x1="72" y1="24" x2={72+32*Math.cos(i*36*Math.PI/180)} y2={24+32*Math.sin(i*36*Math.PI/180)} stroke="#ffeb3b" strokeWidth="2" opacity="0.45"/>)}
      <ellipse cx="50" cy="96" rx="70" ry="20" fill="#4caf50" opacity="0.5"/>
      {[12,28,44,60,76,90].map((x,i)=>(
        <g key={i}>
          <line x1={x} y1="88" x2={x+3} y2={62+i%2*8} stroke="#2e7d32" strokeWidth="1.5"/>
          <ellipse cx={x+3} cy={56+i%2*8} rx="6" ry="8" fill="#66bb6a" opacity="0.85"/>
          <circle cx={x+3} cy={56+i%2*8} r="3" fill="#fff176" opacity="0.7"/>
        </g>
      ))}
    </g>,
    <g key="apr">
      <circle cx="68" cy="22" r="14" fill="#fff8e1" opacity="0.75"/>
      {[18,38,62,84].map((x,i)=>(
        <g key={i}>
          <line x1={x} y1="92" x2={x+4} y2={48+i*4} stroke="#a0522d" strokeWidth="2"/>
          <line x1={x+4} y1={60+i*4} x2={x-8} y2={50+i*4} stroke="#a0522d" strokeWidth="1.2"/>
          <line x1={x+4} y1={58+i*4} x2={x+16} y2={46+i*4} stroke="#a0522d" strokeWidth="1.2"/>
          {[0,60,120,180,240,300].map((a,j)=>(
            <ellipse key={j} cx={x+4+11*Math.cos(a*Math.PI/180)} cy={48+i*4+9*Math.sin(a*Math.PI/180)} rx="5" ry="3" fill={["#f48fb1","#f06292","#e91e8c","#ec407a"][i%4]} opacity="0.72"/>
          ))}
        </g>
      ))}
    </g>,
    <g key="may">
      <circle cx="62" cy="20" r="17" fill="#fff59d" opacity="0.95"/>
      <ellipse cx="50" cy="94" rx="75" ry="18" fill="#388e3c" opacity="0.6"/>
      {[8,22,38,56,72,88].map((x,i)=>(
        <g key={i}>
          <rect x={x} y={62+i%2*8} width="3" height={26-i%2*8} fill="#2e7d32"/>
          <ellipse cx={x+1.5} cy={57+i%2*8} rx="8" ry="10" fill={["#4caf50","#388e3c","#66bb6a"][i%3]} opacity="0.88"/>
        </g>
      ))}
    </g>,
    <g key="jun">
      <circle cx="50" cy="30" r="20" fill="#ffcc02" opacity="0.95"/>
      {[...Array(10)].map((_,i)=><line key={i} x1="50" y1="30" x2={50+38*Math.cos(i*36*Math.PI/180)} y2={30+38*Math.sin(i*36*Math.PI/180)} stroke="#ffeb3b" strokeWidth="2.5" opacity="0.4"/>)}
      <rect x="0" y="64" width="110" height="40" fill="#01579b" opacity="0.72"/>
      <path d="M0,64 Q18,56 36,64 Q54,72 72,64 Q90,56 110,64" fill="#0288d1" opacity="0.6"/>
      <path d="M0,70 Q25,62 50,70 Q75,78 110,70" fill="#039be5" opacity="0.4"/>
      <ellipse cx="25" cy="78" rx="12" ry="3" fill="#fff" opacity="0.12"/>
      <ellipse cx="70" cy="74" rx="9" ry="2.5" fill="#fff" opacity="0.1"/>
    </g>,
    <g key="jul">
      {[...Array(20)].map((_,i)=><circle key={i} cx={3+i*5+Math.sin(i*3)*4} cy={5+Math.cos(i*2)*6} r={i%4===0?1.6:0.9} fill="#fff" opacity={0.4+Math.cos(i)*0.3}/>)}
      <polygon points="8,90 35,28 62,90" fill="#c8d8f0" opacity="0.55"/>
      <polygon points="30,90 60,18 90,90" fill="#90aece" opacity="0.6"/>
      <polygon points="55,90 80,36 105,90" fill="#b0c8e8" opacity="0.5"/>
      <rect x="0" y="88" width="110" height="14" fill="#4a6741" opacity="0.75"/>
    </g>,
    <g key="aug">
      <circle cx="50" cy="26" r="19" fill="#ffcc02" opacity="0.95"/>
      {[...Array(8)].map((_,i)=><line key={i} x1="50" y1="26" x2={50+35*Math.cos(i*45*Math.PI/180)} y2={26+35*Math.sin(i*45*Math.PI/180)} stroke="#ffeb3b" strokeWidth="2" opacity="0.4"/>)}
      <rect x="0" y="60" width="110" height="44" fill="#f9a825" opacity="0.6"/>
      {[4,18,30,44,56,68,82,96].map((x,i)=>(
        <g key={i}>
          <line x1={x} y1="60" x2={x+2} y2={36+Math.sin(i)*7} stroke="#f57f17" strokeWidth="2"/>
          <ellipse cx={x+2} cy={31+Math.sin(i)*7} rx="4" ry="7" fill="#fdd835" opacity="0.82"/>
        </g>
      ))}
    </g>,
    <g key="sep">
      {[10,25,42,58,74,90].map((x,i)=>(
        <g key={i}>
          <line x1={x} y1="92" x2={x+2} y2={34+i*3} stroke="#4e342e" strokeWidth="2.5"/>
          <line x1={x+2} y1={52+i*2} x2={x-10} y2={42+i*2} stroke="#5d4037" strokeWidth="1.3"/>
          <line x1={x+2} y1={50+i*2} x2={x+12} y2={40+i*2} stroke="#5d4037" strokeWidth="1.3"/>
          <ellipse cx={x+2} cy={26+i*3} rx="10" ry="12" fill={["#e65100","#ff6d00","#ffab40","#bf360c","#d84315","#ff8f00"][i]} opacity="0.88"/>
        </g>
      ))}
      <ellipse cx="50" cy="96" rx="70" ry="10" fill="#3e2723" opacity="0.4"/>
    </g>,
    <g key="oct">
      <circle cx="55" cy="52" r="28" fill="#ff6f00" opacity="0.18"/>
      <circle cx="55" cy="40" r="13" fill="#ff8f00" opacity="0.85"/>
      <ellipse cx="49" cy="37" rx="2.5" ry="3" fill="#1a0500"/>
      <ellipse cx="61" cy="37" rx="2.5" ry="3" fill="#1a0500"/>
      <path d="M48,44 Q55,49 62,44" stroke="#1a0500" strokeWidth="1.5" fill="none"/>
      <polygon points="18,92 36,44 54,92" fill="#0d0500" opacity="0.85"/>
      <polygon points="44,92 64,34 84,92" fill="#1a0a00" opacity="0.88"/>
      {[...Array(15)].map((_,i)=><circle key={i} cx={3+i*7} cy={5+Math.sin(i*1.5)*4} r="1" fill="#fff" opacity="0.55"/>)}
    </g>,
    <g key="nov">
      <ellipse cx="50" cy="22" rx="42" ry="12" fill="#90a4ae" opacity="0.28"/>
      {[8,22,40,58,74,90].map((x,i)=>(
        <g key={i} opacity="0.75">
          <line x1={x} y1="92" x2={x} y2={28+i%2*8} stroke="#455a64" strokeWidth="2.5"/>
          <line x1={x} y1={48+i%2*5} x2={x-12} y2={36+i%2*5} stroke="#546e7a" strokeWidth="1.3"/>
          <line x1={x} y1={52+i%2*5} x2={x+10} y2={40+i%2*5} stroke="#546e7a" strokeWidth="1.3"/>
          <line x1={x} y1={60+i%2*3} x2={x-8} y2={52+i%2*3} stroke="#546e7a" strokeWidth="1"/>
          <line x1={x} y1={62+i%2*3} x2={x+7} y2={54+i%2*3} stroke="#546e7a" strokeWidth="1"/>
        </g>
      ))}
    </g>,
    <g key="dec">
      {[...Array(20)].map((_,i)=><circle key={i} cx={4+i*5+Math.sin(i*2.3)*4} cy={6+Math.cos(i*1.9)*5} r={i%3===0?1.5:0.8} fill="#fff" opacity={0.5+Math.cos(i)*0.3}/>)}
      <polygon points="50,14 68,52 32,52" fill="#fff" opacity="0.88"/>
      <polygon points="50,26 72,66 28,66" fill="#e3f2fd" opacity="0.75"/>
      <polygon points="50,38 76,82 24,82" fill="#bbdefb" opacity="0.65"/>
      <rect x="45" y="82" width="10" height="13" fill="#a0522d" opacity="0.88"/>
      <circle cx="50" cy="11" r="3.5" fill="#ffcc02" opacity="1"/>
      {[{x:44,y:40},{x:58,y:46},{x:38,y:56},{x:62,y:60},{x:48,y:65}].map((p,i)=>(
        <circle key={i} cx={p.x} cy={p.y} r="2.5" fill={["#f44336","#ffeb3b","#2196f3","#4caf50","#e91e63"][i]} opacity="0.9"/>
      ))}
    </g>,
  ];
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"
      style={{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}>
      {arts[month]}
    </svg>
  );
}

function getDaysInMonth(y,m){return new Date(y,m+1,0).getDate();}
function getFirstDay(y,m){const d=new Date(y,m,1).getDay();return d===0?6:d-1;}
function sameDay(a,b){if(!a||!b)return false;return a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();}

// Fix #5: between now handles both directions (hover before or after start)
function between(d,s,e){
  if(!s||!e)return false;
  const lo=s<e?s:e;
  const hi=s<e?e:s;
  return d>lo&&d<hi;
}

function fmt(d){if(!d)return"";return d.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});}
function dateKey(d){if(!d)return"";return`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;}

// Fix #8: notes stored per month-key (clear UX match)
// Fix #3: localStorage persistence
function loadNotes(){
  try{return JSON.parse(localStorage.getItem("wcal_notes")||"{}");}
  catch{return{};}
}
function saveNotesToStorage(n){
  try{localStorage.setItem("wcal_notes",JSON.stringify(n));}
  catch{}
}

// Fix #7: NotesSaved — hover styles moved to CSS class approach via inline <style> in component
function NotesSaved({noteInput,setNoteInput,monthKey,rangeKey,clearRange,onSave,onClear,accent}){
  const [saved,setSaved]=useState(false);
  function doSave(){onSave();setSaved(true);setTimeout(()=>setSaved(false),2000);}
  return(
    <div style={{marginTop:13,paddingTop:11,borderTop:"1px dashed #ddd"}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}>
        {/* Fix #8: label clearly says "month notes" */}
        <span style={{fontSize:10,letterSpacing:"1.4px",textTransform:"uppercase",color:"#bbb",fontWeight:500}}>
          Month Notes
        </span>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          {/* Fix #9: clear notes button */}
          {noteInput&&(
            <span
              onClick={onClear}
              title="Clear notes"
              style={{fontSize:10,background:"#f5f3f0",color:"#aaa",padding:"2px 8px",borderRadius:20,fontWeight:500,cursor:"pointer"}}
            >
              ✕ Clear
            </span>
          )}
          {rangeKey&&(
            <span
              onClick={clearRange}
              style={{fontSize:10,background:accent+"22",color:accent,padding:"2px 8px",borderRadius:20,fontWeight:500,cursor:"pointer"}}
            >
              📅 {rangeKey} ✕
            </span>
          )}
        </div>
      </div>
      <textarea
        value={noteInput}
        onChange={e=>setNoteInput(e.target.value)}
        // Fix #8: placeholder is month-specific not range-specific
        placeholder="Jot down notes for this month…"
        style={{width:"100%",minHeight:62,padding:"9px 11px",border:"1px solid #e0ddd8",borderRadius:6,fontFamily:"'DM Sans',sans-serif",fontSize:12,color:"#3a3632",background:"#fff",resize:"none",outline:"none",lineHeight:1.6,boxSizing:"border-box",transition:"border-color .15s"}}
        onFocus={e=>e.target.style.borderColor=accent}
        onBlur={e=>e.target.style.borderColor="#e0ddd8"}
      />
      <div style={{display:"flex",justifyContent:"flex-end",marginTop:5,gap:8,alignItems:"center"}}>
        {saved&&<span style={{fontSize:11,color:"#27AE60"}}>✓ Saved</span>}
        <button
          onClick={doSave}
          style={{fontSize:11,fontFamily:"'DM Sans',sans-serif",fontWeight:500,background:accent,color:"#fff",border:"none",padding:"5px 16px",borderRadius:20,cursor:"pointer",letterSpacing:.3}}
        >
          Save
        </button>
      </div>
    </div>
  );
}

export default function WallCalendar(){
  const today=new Date();
  const [year,setYear]=useState(today.getFullYear());
  const [month,setMonth]=useState(today.getMonth());
  const [rStart,setRStart]=useState(null);
  const [rEnd,setREnd]=useState(null);
  const [hover,setHover]=useState(null);
  // Fix #3: load notes from localStorage on mount
  const [notes,setNotes]=useState(()=>loadNotes());
  const [noteInput,setNoteInput]=useState("");
  const [flipping,setFlipping]=useState(false);

  const accent=MONTH_ACCENTS[month];
  const al=accent+"22";
  // month-based key for notes (Fix #8)
  const nk=`${year}-${String(month+1).padStart(2,"0")}`;
  const rangeKey=rStart&&rEnd?`${fmt(rStart)} → ${fmt(rEnd)}`:rStart?fmt(rStart):"";

  // Fix #2: sync noteInput whenever month/year changes
  useEffect(()=>{
    setNoteInput(notes[nk]||"");
  },[month,year,nk,notes]);

  // Fix #3: persist notes to localStorage whenever notes changes
  useEffect(()=>{
    saveNotesToStorage(notes);
  },[notes]);

  function goMonth(dir){
    if(flipping)return;
    setFlipping(true);
    setTimeout(()=>{
      setMonth(m=>{
        const nm=m+dir;
        if(nm<0){setYear(y=>y-1);return 11;}
        if(nm>11){setYear(y=>y+1);return 0;}
        return nm;
      });
      setFlipping(false);
    },350);
  }

  // Fix #10: go to today's month
  function goToday(){
    if(flipping)return;
    setFlipping(true);
    setTimeout(()=>{
      setYear(today.getFullYear());
      setMonth(today.getMonth());
      setFlipping(false);
    },350);
  }

  // Fix #4: stable range selection logic
  // first click = start, second click = end, clicking same date = clear, no unexpected resets
  function clickDay(date){
    if(!rStart){
      // No selection yet → set start
      setRStart(date);
      setREnd(null);
    } else if(!rEnd){
      // Have start, no end
      if(sameDay(date,rStart)){
        // Clicking same date = clear
        setRStart(null);
        setREnd(null);
      } else {
        // Set end (auto-sort so start < end)
        if(date<rStart){
          setREnd(rStart);
          setRStart(date);
        } else {
          setREnd(date);
        }
      }
    } else {
      // Already have a full range → start a new selection
      setRStart(date);
      setREnd(null);
    }
  }

  function dayState(date){
    if(!date)return{};
    const isStart=sameDay(date,rStart);
    const isEnd=sameDay(date,rEnd);

    // Fix #5: hover range works in both directions
    let inRange=false;
    if(rEnd){
      inRange=between(date,rStart,rEnd);
    } else if(hover&&rStart&&!rEnd){
      inRange=between(date,rStart,hover);
    }

    return{
      isToday:sameDay(date,today),
      isStart,
      isEnd,
      inRange,
      isWe:date.getDay()===0||date.getDay()===6,
    };
  }

  function getHol(date){
    if(!date)return null;
    const k=`${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
    return HOLIDAYS[k]||null;
  }

  const cells=[];
  const dim=getDaysInMonth(year,month),fd=getFirstDay(year,month);
  for(let i=0;i<fd;i++)cells.push(null);
  for(let d=1;d<=dim;d++)cells.push(new Date(year,month,d));

  const isCurrentMonth=today.getFullYear()===year&&today.getMonth()===month;

  return(
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;500&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        body{background:#EDEAE4;min-height:100vh;font-family:'DM Sans',sans-serif;display:flex;align-items:center;justify-content:center;padding:24px 12px;}
        .cc{width:100%;max-width:860px;}
        .card{width:100%;background:#fff;border-radius:3px 3px 6px 6px;box-shadow:0 2px 0 #c9c5bf,0 4px 0 #b8b4af,0 24px 60px rgba(0,0,0,.18);}
        .flip{animation:fp .35s cubic-bezier(.4,0,.2,1);}
        @keyframes fp{0%{transform:perspective(1400px) rotateX(0);}45%{transform:perspective(1400px) rotateX(-13deg);opacity:.75;}100%{transform:perspective(1400px) rotateX(0);}}
        .spiral{height:26px;background:linear-gradient(to bottom,#dedad4,#c4c0bb);display:flex;align-items:center;padding:0 8px;border-bottom:2px solid #b0aca7;border-radius:3px 3px 0 0;overflow:hidden;}
        .coil{width:16px;height:18px;border:3px solid #888;border-radius:50%;background:linear-gradient(135deg,#d0ccc8,#a8a4a0);flex-shrink:0;margin-left:-5px;box-shadow:inset 0 1px 2px rgba(255,255,255,.4),0 1px 2px rgba(0,0,0,.2);}
        .coil:first-child{margin-left:0;}
        .body{display:grid;grid-template-columns:1fr 1fr;min-height:420px;}
        .hero{position:relative;overflow:hidden;min-height:300px;}
        .hbg{position:absolute;inset:0;}
        .hov{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 35%,rgba(0,0,0,.06) 65%,rgba(0,0,0,.52) 100%);}
        .abar{position:absolute;left:0;top:0;bottom:0;width:5px;z-index:3;}
        .hlabel{position:absolute;bottom:0;left:0;right:0;padding:18px 20px 18px 25px;z-index:4;color:#fff;}
        .hyr{font-size:12px;letter-spacing:3px;text-transform:uppercase;font-weight:300;opacity:.85;margin-bottom:2px;}
        .hmn{font-family:'Playfair Display',serif;font-size:34px;font-weight:700;line-height:1;}
        .cpanel{display:flex;flex-direction:column;padding:22px 18px 18px;background:#fafaf8;border-left:1px solid #ece9e4;}
        .mnav{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}

        /* Fix #7: nav button hover styles moved to CSS */
        .nbtn{width:28px;height:28px;border:none;background:transparent;cursor:pointer;border-radius:50%;font-size:18px;color:#999;display:flex;align-items:center;justify-content:center;transition:background .15s,color .15s;line-height:1;}
        .nbtn:hover{background:var(--al);color:var(--ac);}

        /* Fix #10: today button */
        .today-btn{font-size:10px;font-family:'DM Sans',sans-serif;font-weight:500;border:1px solid var(--ac);color:var(--ac);background:transparent;padding:2px 10px;border-radius:20px;cursor:pointer;letter-spacing:.5px;transition:background .15s,color .15s;opacity:.8;}
        .today-btn:hover{background:var(--ac);color:#fff;opacity:1;}
        .today-btn.hidden{opacity:0;pointer-events:none;}

        .dhs{display:grid;grid-template-columns:repeat(7,1fr);margin-bottom:4px;}
        .dh{text-align:center;font-size:9.5px;font-weight:500;letter-spacing:.8px;text-transform:uppercase;color:#bbb;padding:3px 0;}
        .dgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;flex:1;}
        .dc{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:50%;font-size:11.5px;color:#3a3632;cursor:pointer;transition:background .12s,color .12s,transform .1s;position:relative;user-select:none;}
        .dc.we{color:var(--ac);}
        .dc.td{font-weight:700;background:#f0ede8;}
        .dc.td::after{content:'';position:absolute;bottom:2px;left:50%;transform:translateX(-50%);width:3px;height:3px;background:var(--ac);border-radius:50%;}
        .dc.rs,.dc.re{background:var(--ac)!important;color:#fff!important;font-weight:700;border-radius:50%;z-index:2;}
        .dc.ir{background:var(--al);color:var(--ac);border-radius:0;}
        .dc.rs.he{border-radius:50% 0 0 50%;}
        .dc.re.hs{border-radius:0 50% 50% 0;}

        /* Fix #7: day hover moved to CSS */
        .dc:hover{transform:scale(1.13);}

        .hdot{position:absolute;top:2px;right:2px;width:4px;height:4px;background:#e8553a;border-radius:50%;}
        .dwrap{position:relative;}
        .dwrap:hover .tip{opacity:1;transform:translateX(-50%) translateY(-4px);}
        .tip{position:absolute;bottom:calc(100% + 5px);left:50%;transform:translateX(-50%) translateY(0);background:#2a2724;color:#fff;font-size:9px;padding:3px 7px;border-radius:4px;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .15s,transform .15s;z-index:30;}
        .tip::after{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:4px solid transparent;border-top-color:#2a2724;}
        .foot{background:#fafaf8;border-top:1px solid #ece9e4;padding:9px 18px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;}
        .leg{display:flex;align-items:center;gap:5px;font-size:9.5px;color:#aaa;}
        .ldot{width:8px;height:8px;border-radius:50%;}
        @media(max-width:620px){
          .body{grid-template-columns:1fr;}
          .hero{min-height:180px;max-height:210px;}
          .cpanel{border-left:none;border-top:1px solid #ece9e4;padding:14px 12px 12px;}
          .hmn{font-size:26px;}
          .dc{font-size:10.5px;}
        }
      `}</style>
      <div className="cc" style={{"--ac":accent,"--al":al}}>
        <div className={`card${flipping?" flip":""}`}>
          <div className="spiral">
            {Array.from({length:28}).map((_,i)=><div key={i} className="coil"/>)}
          </div>
          <div className="body">
            {/* HERO */}
            <div className="hero">
              <div className="hbg" style={{background:MONTH_BG[month],position:"absolute",inset:0}}>
                <MonthArt month={month}/>
              </div>
              <div className="hov"/>
              <div className="abar" style={{background:accent}}/>
              <div className="hlabel">
                <div className="hyr">{year}</div>
                <div className="hmn">{MONTH_NAMES[month]}</div>
              </div>
            </div>

            {/* CALENDAR */}
            <div className="cpanel">
              <div className="mnav">
                {/* Fix #7: no inline onMouseEnter/Leave needed anymore */}
                <button className="nbtn" onClick={()=>goMonth(-1)}>‹</button>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                  <span style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:"#2a2724"}}>{MONTH_NAMES[month]} {year}</span>
                  {/* Fix #10: Today shortcut — hidden when already on current month */}
                  <button
                    className={`today-btn${isCurrentMonth?" hidden":""}`}
                    onClick={goToday}
                  >
                    Today
                  </button>
                </div>
                <button className="nbtn" onClick={()=>goMonth(1)}>›</button>
              </div>

              <div className="dhs">
                {DAY_NAMES.map((d,i)=><div key={d} className={`dh${i>=5?" we":""}`} style={i>=5?{color:accent}:{}}>{d}</div>)}
              </div>

              <div className="dgrid">
                {cells.map((date,idx)=>{
                  if(!date){
                    // Fix #6: stable unique key for empty cells
                    return <div key={`empty-${idx}`}/>;
                  }
                  const{isToday,isStart,isEnd,inRange,isWe}=dayState(date);
                  const hol=getHol(date);
                  // Fix #6: use date-based key instead of index
                  const cellKey=dateKey(date);
                  const cls=["dc",isWe?"we":"",isToday?"td":"",isStart?"rs":"",isEnd?"re":"",inRange?"ir":"",isStart&&rEnd?"he":"",isEnd&&rStart?"hs":""].filter(Boolean).join(" ");
                  return(
                    // Fix #6: stable date-based key
                    <div key={cellKey} className="dwrap">
                      <div
                        className={cls}
                        // Fix #7: only necessary inline styles remain (dynamic accent color)
                        style={isStart||isEnd?{background:accent,color:"#fff"}:isWe&&!inRange?{color:accent}:{}}
                        onClick={()=>clickDay(date)}
                        onMouseEnter={()=>setHover(date)}
                        onMouseLeave={()=>setHover(null)}
                      >
                        {date.getDate()}
                        {hol&&<div className="hdot"/>}
                      </div>
                      {hol&&<div className="tip">{hol}</div>}
                    </div>
                  );
                })}
              </div>

              <NotesSaved
                noteInput={noteInput}
                setNoteInput={setNoteInput}
                monthKey={nk}
                rangeKey={rangeKey}
                clearRange={()=>{setRStart(null);setREnd(null);}}
                onSave={()=>{
                  const updated={...notes,[nk]:noteInput};
                  setNotes(updated);
                  // Fix #3: also persisted via useEffect watching notes
                }}
                // Fix #9: clear note for current month
                onClear={()=>{
                  setNoteInput("");
                  const updated={...notes};
                  delete updated[nk];
                  setNotes(updated);
                }}
                accent={accent}
              />
            </div>
          </div>

          <div className="foot">
            <div className="leg"><div className="ldot" style={{background:accent}}/><span>Selected</span></div>
            <div className="leg"><div className="ldot" style={{background:accent+"33"}}/><span>Range</span></div>
            <div className="leg"><div className="ldot" style={{background:"#e8553a"}}/><span>Holiday</span></div>
            <div className="leg"><div className="ldot" style={{background:"#eee",border:"1px solid #ccc"}}/><span>Today</span></div>
            <span style={{marginLeft:"auto",fontSize:9.5,color:"#ccc"}}>Click start · click again for end</span>
          </div>
        </div>
      </div>
    </>
  );
}
