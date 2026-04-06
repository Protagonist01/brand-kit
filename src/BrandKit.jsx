import { useState } from "react";

const B = {
  black:   "#100E0C", surf:    "#1E1A17", surfMid: "#2A2018",
  surfLow: "#161210", fg:      "#F0EBE0", fgMid:   "#C8BFB0",
  gold:    "#C9A84C", goldLt:  "#E5D4BC", goldDk:  "#8B6914",
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bk:#100E0C;--sf:#1E1A17;--sm:#2A2018;--sl:#161210;
  --fg:#F0EBE0;--fm:#C8BFB0;--gd:#C9A84C;--gl:#E5D4BC;--gk:#8B6914;
  --fh:'Syne',sans-serif;--fs:'Cormorant Garamond',serif;--fb:'DM Sans',sans-serif;
}
.root{background:var(--bk);min-height:100vh;font-family:var(--fb);color:var(--fg);}
.hdr{border-bottom:1px solid var(--sf);padding:24px 40px;display:flex;align-items:center;justify-content:space-between;}
.logo{font-family:var(--fh);font-size:18px;font-weight:800;letter-spacing:.06em;}
.logo span{color:var(--gd);}
.badges{display:flex;gap:8px;}
.badge{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--gd);border:1px solid var(--gk);padding:4px 12px;border-radius:20px;}
.badge-g{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--fm);background:var(--sf);border:1px solid var(--sm);padding:4px 12px;border-radius:20px;}
.tabs{display:flex;gap:2px;padding:16px 40px 0;border-bottom:1px solid var(--sf);overflow-x:auto;scrollbar-width:none;}
.tabs::-webkit-scrollbar{display:none;}
.tab{padding:10px 18px;font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--sm);cursor:pointer;border-bottom:2px solid transparent;white-space:nowrap;background:none;border-top:none;border-left:none;border-right:none;font-family:var(--fb);transition:all .2s;}
.tab:hover{color:var(--fg);}
.tab.on{color:var(--gd);border-bottom-color:var(--gd);}
.body{padding:36px 40px;max-width:1120px;margin:0 auto;}
.sec{font-size:9px;letter-spacing:.26em;text-transform:uppercase;color:var(--gd);margin-bottom:20px;display:block;}
.note{background:var(--sl);border:1px solid var(--sf);border-left:3px solid var(--gd);padding:16px 20px;border-radius:4px;margin-bottom:28px;}
.note-t{font-family:var(--fs);font-size:16px;color:var(--fg);margin-bottom:5px;}
.note-t em{color:var(--gd);font-style:italic;}
.note-b{font-size:11.5px;color:var(--fm);line-height:1.75;font-weight:300;opacity:.65;}

/* PALETTE */
.colors{display:flex;gap:12px;margin-bottom:36px;flex-wrap:wrap;}
.chip{flex:1;min-width:120px;border-radius:4px;overflow:hidden;border:1px solid var(--sf);}
.swatch{height:70px;}
.chip-info{padding:10px;background:var(--sl);}
.chip-name{font-size:11px;color:var(--fg);margin-bottom:2px;font-weight:500;}
.chip-hex{font-size:9px;color:var(--sm);letter-spacing:.1em;font-family:monospace;}
.chip-role{font-size:9px;color:var(--gd);margin-top:3px;letter-spacing:.06em;}

/* TYPE DEMO */
.type-demo{border:1px solid var(--sf);border-radius:4px;background:var(--sl);padding:28px 32px;margin-bottom:12px;}
.th{font-family:var(--fh);font-size:48px;font-weight:800;color:var(--fg);line-height:1.05;letter-spacing:-.01em;}
.th em{font-family:var(--fs);font-weight:400;font-style:italic;color:var(--gd);font-size:52px;}
.type-lbl{font-size:9px;letter-spacing:.22em;text-transform:uppercase;color:var(--sm);margin-top:10px;}
.type-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:32px;}
.type-card{padding:20px;border:1px solid var(--sf);border-radius:4px;background:var(--sl);}
.tc-lbl{font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:var(--gd);margin-bottom:8px;}
.tc-spec{font-size:10px;color:var(--sm);margin-top:6px;font-weight:300;line-height:1.5;}
.sc-demo{font-family:var(--fb);font-size:10px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--fg);background:var(--sm);padding:4px 12px;border-radius:3px;display:inline-block;margin:4px 4px 0 0;}
.voice-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:32px;}
.voice-card{padding:20px;border:1px solid var(--sf);border-radius:4px;background:var(--sl);}
.voice-w{font-family:var(--fs);font-size:22px;color:var(--gd);font-style:italic;margin-bottom:5px;}
.voice-s{font-size:11px;color:var(--fm);font-weight:300;opacity:.6;}
.sw-table{width:100%;border-collapse:collapse;margin-bottom:32px;}
.sw-table th{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--gd);padding:10px 14px;text-align:left;border-bottom:1px solid var(--sf);font-weight:400;}
.sw-table td{font-size:12px;padding:10px 14px;border-bottom:1px solid var(--sl);font-weight:300;line-height:1.5;}
.bad{color:#ff6b6b;opacity:.6;}
.good{color:var(--fg);}

/* POSITIONING */
.pgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:32px;}
.pc{padding:20px;border:1px solid var(--sf);border-radius:4px;background:var(--sl);}
.pfrom{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:#ff6b6b;opacity:.7;margin-bottom:6px;}
.pto{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--gd);margin-bottom:6px;}
.pold{font-size:13px;color:#ff6b6b;opacity:.4;margin-bottom:10px;font-weight:300;}
.pnew{font-family:var(--fs);font-size:17px;color:var(--fg);line-height:1.4;font-weight:300;}
.pnote{font-size:11px;color:var(--fm);margin-top:8px;font-weight:300;line-height:1.6;opacity:.5;}
.bio-stack{display:flex;flex-direction:column;gap:12px;margin-bottom:32px;}
.bio-card{border:1px solid var(--sf);border-radius:4px;overflow:hidden;background:var(--sl);}
.bio-hdr{padding:9px 16px;background:var(--sf);display:flex;justify-content:space-between;align-items:center;}
.bio-lbl{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--gd);}
.bio-tag{font-size:9px;color:var(--sm);letter-spacing:.06em;}
.bio-body{padding:16px;font-size:13px;color:var(--fg);line-height:1.95;font-weight:300;white-space:pre-line;}

/* PILLARS */
.pillars{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;}
.pillar{padding:22px 18px;border:1px solid var(--sf);border-radius:4px;background:var(--sl);position:relative;overflow:hidden;}
.pillar::after{content:'';position:absolute;bottom:0;left:0;width:100%;height:2px;background:linear-gradient(90deg,var(--gd),transparent);}
.p-num{font-family:var(--fh);font-size:34px;font-weight:800;color:var(--sf);line-height:1;margin-bottom:10px;}
.p-title{font-family:var(--fh);font-size:14px;font-weight:700;color:var(--fg);margin-bottom:4px;}
.p-title em{font-family:var(--fs);font-style:italic;color:var(--gd);font-weight:400;}
.p-desc{font-size:11px;color:var(--fm);line-height:1.7;font-weight:300;margin-bottom:8px;opacity:.6;}
.p-ex{font-size:10px;color:var(--sm);padding-left:9px;border-left:1px solid var(--sf);margin-bottom:3px;}

/* POSTS */
.posts{display:grid;grid-template-columns:repeat(auto-fill,minmax(255px,1fr));gap:18px;}
.pcard{border-radius:4px;overflow:hidden;border:1px solid var(--sf);}
.pbar{background:var(--sf);padding:9px 13px;font-size:9px;letter-spacing:.17em;text-transform:uppercase;color:var(--sm);}
.pd{background:var(--bk);aspect-ratio:1;padding:32px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;}
.pd::before{content:'';position:absolute;top:-50px;right:-50px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(201,168,76,.05),transparent 70%);}
.pl{background:var(--fg);aspect-ratio:1;padding:32px;display:flex;flex-direction:column;justify-content:space-between;}
.ph-d{font-family:var(--fh);font-size:25px;font-weight:800;color:var(--fg);line-height:1.1;letter-spacing:-.01em;flex:1;display:flex;align-items:center;}
.ph-d em{font-family:var(--fs);font-style:italic;font-weight:400;color:var(--gd);font-size:28px;display:block;}
.ph-l{font-family:var(--fh);font-size:23px;font-weight:800;color:var(--bk);line-height:1.1;letter-spacing:-.01em;flex:1;display:flex;align-items:center;}
.ph-l em{font-family:var(--fs);font-style:italic;font-weight:400;color:var(--gk);font-size:26px;display:block;}
.ptag-d{font-family:var(--fb);font-size:8.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:var(--gd);border-left:2px solid var(--gd);padding-left:9px;}
.ptag-l{font-family:var(--fb);font-size:8.5px;font-weight:500;letter-spacing:.26em;text-transform:uppercase;color:var(--gk);border-left:2px solid var(--gd);padding-left:9px;}
.pf{display:flex;justify-content:space-between;align-items:center;}
.hd{font-size:9px;color:var(--sf);letter-spacing:.14em;}
.hl{font-size:9px;color:var(--sm);letter-spacing:.14em;}
.gline{width:30px;height:1px;background:var(--gd);}
.gdot{width:6px;height:6px;border-radius:50%;background:var(--gd);}
.pstat{background:var(--bk);aspect-ratio:1;padding:30px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;position:relative;}
.pstat-fr{position:absolute;inset:14px;border:1px solid var(--sf);}
.pstat-n{font-family:var(--fh);font-size:70px;font-weight:800;color:var(--gd);line-height:1;letter-spacing:-.02em;}
.pstat-u{font-size:9px;letter-spacing:.22em;color:var(--sm);text-transform:uppercase;margin:6px 0;}
.pstat-l{font-family:var(--fs);font-size:15px;color:var(--fg);font-style:italic;font-weight:300;}
.pq{background:var(--fg);aspect-ratio:1;padding:32px;display:flex;flex-direction:column;justify-content:space-between;}
.pq-t{font-family:var(--fh);font-size:21px;font-weight:800;color:var(--bk);line-height:1.15;flex:1;display:flex;align-items:center;letter-spacing:-.01em;}
.pq-cta{font-size:8.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--gk);font-weight:500;}
.gbox{margin-top:18px;padding:16px 20px;border:1px solid var(--sf);border-radius:4px;background:var(--sl);}
.gbox-t{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--gd);margin-bottom:7px;}
.gbox-b{font-size:11.5px;color:var(--fm);line-height:1.8;opacity:.55;}

/* CAPTIONS */
.caps{display:flex;flex-direction:column;gap:14px;}
.cap{border:1px solid var(--sf);border-radius:4px;overflow:hidden;background:var(--sl);}
.cap-hdr{padding:9px 16px;background:var(--sf);display:flex;justify-content:space-between;align-items:center;}
.cap-type{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:var(--gd);}
.cap-fmt{font-size:9px;color:var(--sm);letter-spacing:.06em;}
.cap-body{padding:16px;font-size:12.5px;color:var(--fm);line-height:1.95;font-weight:300;white-space:pre-line;opacity:.8;}
.cap-tags{padding:0 16px 14px;font-size:10.5px;color:var(--gk);font-weight:300;line-height:1.8;}

/* CAROUSELS */
.crow{display:flex;gap:10px;overflow-x:auto;padding-bottom:10px;scrollbar-width:none;}
.crow::-webkit-scrollbar{display:none;}
.cslide{min-width:215px;aspect-ratio:1;border-radius:4px;overflow:hidden;border:1px solid var(--sf);flex-shrink:0;}
.csd{background:var(--bk);height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;}
.csl{background:var(--fg);height:100%;padding:22px;display:flex;flex-direction:column;justify-content:space-between;}
.csn{font-size:8px;letter-spacing:.22em;color:var(--gd);text-transform:uppercase;font-weight:500;}
.csnl{font-size:8px;letter-spacing:.22em;color:var(--gk);text-transform:uppercase;font-weight:500;}
.cst{font-family:var(--fh);font-size:19px;font-weight:800;color:var(--fg);line-height:1.15;letter-spacing:-.01em;}
.cst em{font-family:var(--fs);font-style:italic;font-weight:400;color:var(--gd);font-size:21px;}
.cstl{font-family:var(--fh);font-size:17px;font-weight:800;color:var(--bk);line-height:1.15;letter-spacing:-.01em;}
.csb{font-size:10px;color:var(--fm);line-height:1.7;font-weight:300;opacity:.6;}
.csbl{font-size:10px;color:var(--sm);line-height:1.7;font-weight:300;}
.cscta{font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:var(--gd);font-weight:500;}
.csline{height:1px;width:24px;background:var(--gd);}
.c-hint{margin-top:8px;font-size:10px;color:var(--sf);}
.ctabs{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;}
.ctab{padding:7px 16px;font-size:9px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;border-radius:3px;border:1px solid var(--sf);background:none;font-family:var(--fb);color:var(--sm);transition:all .2s;}
.ctab:hover{color:var(--fg);}
.ctab.on{background:rgba(201,168,76,.08);border-color:var(--gd);color:var(--gd);}

/* HIGHLIGHTS */
.hirow{display:flex;gap:18px;flex-wrap:wrap;}
.hiitem{display:flex;flex-direction:column;align-items:center;gap:9px;}
.hicirc{width:84px;height:84px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:3px;}
.hcd{background:var(--bk);border:2px solid var(--gd);}
.hcl{background:var(--fg);border:2px solid #ccc;}
.hcg{background:var(--gd);border:2px solid var(--gk);}
.hiicon{font-size:17px;line-height:1;}
.hitxt{font-size:7px;letter-spacing:.1em;text-transform:uppercase;text-align:center;max-width:60px;font-weight:500;}
.htd{color:var(--gd);}
.htl{color:var(--bk);}
.htg{color:var(--bk);}
.hilbl{font-size:9px;color:var(--sm);letter-spacing:.06em;text-align:center;}

/* RULES */
.rules{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.rule{padding:22px;border:1px solid var(--sf);border-radius:4px;background:var(--sl);}
.rule-t{font-family:var(--fh);font-size:14px;font-weight:700;color:var(--fg);margin-bottom:8px;letter-spacing:-.005em;}
.rule-b{font-size:11.5px;color:var(--fm);line-height:1.7;font-weight:300;opacity:.6;}
.rtag{display:inline-block;margin-top:10px;font-size:8.5px;letter-spacing:.15em;text-transform:uppercase;padding:3px 10px;border-radius:20px;font-weight:500;}
.rt-do{background:rgba(201,168,76,.1);color:var(--gd);}
.rt-dont{background:rgba(255,80,80,.07);color:#ff6b6b;}

/* CANVA */
.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:28px;}
.ccard{padding:22px;border:1px solid var(--sf);border-radius:4px;background:var(--sl);}
.cstep{font-family:var(--fh);font-size:30px;font-weight:800;color:var(--sf);margin-bottom:8px;}
.ctitle{font-size:14px;font-weight:500;color:var(--fg);margin-bottom:8px;}
.cbody{font-size:11.5px;color:var(--fm);line-height:1.7;opacity:.6;white-space:pre-line;}
.ltrow{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:28px;}
.lt{aspect-ratio:.75;border:1px solid var(--sf);border-radius:4px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;background:var(--sl);cursor:pointer;transition:border-color .15s;}
.lt:hover{border-color:var(--gd);}
.lt-light{background:var(--fg);}
.lt-name{font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:var(--sm);margin-top:6px;text-align:center;}

@media(max-width:700px){
  .body{padding:20px 14px;}
  .hdr{padding:20px 14px; flex-direction: column; align-items: flex-start; gap: 14px;}
  .badges{flex-wrap: wrap;}
  .tabs{padding-left:14px;padding-right:14px;}
  .pgrid,.rules,.voice-row,.cgrid,.pillars,.type-row,.ltrow{grid-template-columns:1fr;}
  .th{font-size:32px;}
  .th em{font-size:34px;}
  .pd, .pl, .pq, .pstat{padding:24px;}
  .csd, .csl{padding:18px;}
}
`;

const TABS=["Brand Overview","Global Positioning","Content Pillars","IG Posts","Captions","Carousels","Highlights","Design Rules","Canva Setup"];

export default function BrandKit(){
  const[tab,setTab]=useState(0);
  const[car,setCar]=useState(0);

  const Slide=({s})=>s.bg==="d"
    ?<div className="cslide"><div className="csd"><div className="csn">{s.n}</div><div className="cst">{s.t}</div>{s.b&&<div className="csb">{s.b}</div>}<div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>{s.cta&&<div className="cscta">{s.cta}</div>}<div className="csline"/></div></div></div>
    :<div className="cslide"><div className="csl"><div className="csnl">{s.n}</div><div className="cstl">{s.t}</div>{s.b&&<div className="csbl">{s.b}</div>}<div className="csline"/></div></div>;

  return(<>
    <style>{css}</style>
    <div className="root">
      <header className="hdr">
        <div className="logo">H<span>.</span>FADENI</div>
        <div className="badges">
          <div className="badge-g">🌐 Global Edition</div>
          <div className="badge">Brand Kit v3</div>
        </div>
      </header>
      <div className="tabs">{TABS.map((t,i)=><button key={t} className={`tab ${tab===i?"on":""}`} onClick={()=>setTab(i)}>{t}</button>)}</div>
      <div className="body">

        {/* ── 0 BRAND OVERVIEW ── */}
        {tab===0&&<div>
          <span className="sec">Colour Palette — Hybrid System</span>
          <div className="colors">
            {[["#100E0C","Espresso Black","Primary background"],["#1E1A17","Warm Surface","Cards / UI layers"],["#2A2018","Deep Warm","Borders / depth"],["#C9A84C","Brushed Gold","Primary accent"],["#E5D4BC","Light Gold","Hover / glow"],["#8B6914","Dark Gold","Gold depth / borders"],["#F0EBE0","Parchment White","Light posts / foreground"]].map(([h,n,r])=>(
              <div className="chip" key={h}><div className="swatch" style={{background:h}}/><div className="chip-info"><div className="chip-name">{n}</div><div className="chip-hex">{h}</div><div className="chip-role">{r}</div></div></div>
            ))}
          </div>

          <span className="sec">Typography System — 3 Tiers</span>
          <div className="type-demo">
            <div className="th">Intelligence,<br/><em>Automated.</em></div>
            <div className="type-lbl">Tier 1 + Tier 2 pattern — Syne 800 (headline) + Cormorant Garamond Italic (emphasis)</div>
          </div>
          <div className="type-demo" style={{background:B.fg,marginBottom:20}}>
            <div className="th" style={{color:B.black}}>AI that works<br/><em style={{color:B.goldDk}}>while you don't.</em></div>
            <div className="type-lbl" style={{color:B.surfMid}}>Same pattern on light / parchment background</div>
          </div>
          <div className="type-row">
            <div className="type-card">
              <div className="tc-lbl">Tier 1 — Headline</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:26,fontWeight:800,color:B.fg,lineHeight:1.1,marginBottom:4}}>Built to</div>
              <div className="tc-spec">Font: Syne 800<br/>Canva: Cabinet Grotesk ExtraBold<br/>Alt: Clash Display 700</div>
            </div>
            <div className="type-card">
              <div className="tc-lbl">Tier 2 — Emphasis</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontStyle:"italic",color:B.gold,lineHeight:1.1,marginBottom:4}}>scale.</div>
              <div className="tc-spec">Font: Cormorant Garamond Italic<br/>Canva: Cormorant Garamond Italic<br/>Alt: Playfair Display Italic</div>
            </div>
            <div className="type-card">
              <div className="tc-lbl">Tier 3 — Body / Labels</div>
              <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:12,color:B.fgMid,lineHeight:1.7,fontWeight:300,marginBottom:4}}>AI infrastructure for businesses built to scale. Agents, workflows, and systems globally.</div>
              <div className="tc-spec">Font: DM Sans 300–500<br/>Canva: DM Sans<br/>Labels: weight 500, letter-spacing .2em</div>
            </div>
          </div>

          <span className="sec">Small Caps Labels</span>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:32}}>
            {["AI Automation","Workflow","Case Study","Strategy Call","E-Commerce","Agent","Results","Process"].map(l=><div key={l} className="sc-demo">{l}</div>)}
          </div>

          <span className="sec">Brand Voice</span>
          <div className="voice-row">
            {[["Precise","No filler. Every sentence earns its place."],["Luxurious","Measured authority. Speaks from confidence."],["Intelligent","Educates without condescending. Simplifies without dumbing down."]].map(([w,s])=>(
              <div className="voice-card" key={w}><div className="voice-w">{w}</div><div className="voice-s">{s}</div></div>
            ))}
          </div>

          <span className="sec">Word Choices</span>
          <table className="sw-table">
            <thead><tr><th>❌ Never say</th><th>✅ Always say instead</th></tr></thead>
            <tbody>{[["I help businesses","I engineer / I build / I design"],["Tools","Systems / Infrastructure"],["Growing businesses","Businesses built to scale"],["Cheap / Affordable","High-leverage / Strategic investment"],["AI stuff","AI infrastructure / Automation architecture"],["I'm based in Nigeria","(Omit — stay globally neutral)"]].map(([b,g])=><tr key={b}><td className="bad">{b}</td><td className="good">{g}</td></tr>)}</tbody>
          </table>
        </div>}

        {/* ── 1 GLOBAL POSITIONING ── */}
        {tab===1&&<div>
          <div className="note"><div className="note-t">Global market = <em>location-agnostic authority.</em></div><div className="note-b">Your audience should wonder: "Is he in London? NYC? Dubai?" That ambiguity is a feature. Messaging speaks to outcomes, never geography.</div></div>
          <span className="sec">Messaging Shifts</span>
          <div className="pgrid">
            {[
              {from:"Remove",to:"Replace with",old:"Lagos-specific references",nw:"\"Scaling businesses globally\" — location-agnostic authority",note:"Global buyers can't place your timezone. Make that work for you."},
              {from:"Remove",to:"Replace with",old:"Local currency / pricing signals",nw:"Outcome language: ROI, hours saved, revenue generated",note:"Price conversation always comes after value is established."},
              {from:"Soften",to:"Amplify",old:"\"I help businesses build AI automations\"",nw:"\"I engineer AI infrastructure for businesses built to scale\"",note:"Engineer > Helper. Infrastructure > Tool."},
              {from:"Avoid",to:"Use instead",old:"Niche-only jargon (medspas, clinics)",nw:"Sector-neutral: e-commerce, service businesses, digital brands",note:"Niche case studies are fine. Identity stays industry-agnostic."},
            ].map((p,i)=><div className="pc" key={i}><div className="pfrom">✕ {p.from}</div><div className="pold">{p.old}</div><div className="pto">→ {p.to}</div><div className="pnew">{p.nw}</div><div className="pnote">{p.note}</div></div>)}
          </div>
          <span className="sec">One-Line Positioning</span>
          <div className="note" style={{marginBottom:28}}>
            <div style={{fontFamily:"'Syne',sans-serif",fontSize:22,fontWeight:800,color:B.fg,lineHeight:1.1,letterSpacing:"-.01em"}}>I engineer AI infrastructure<br/><span style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontWeight:400,color:B.gold,fontSize:26}}>for businesses built to scale.</span></div>
          </div>
          <span className="sec">Bio Versions</span>
          <div className="bio-stack">
            {[
              {lbl:"Prestige Minimal",tag:"Best for: Premium positioning",bio:`AI Engineer  •  Automation Consultant\nEngineering operational leverage for ambitious businesses.\nAgents  /  Workflows  /  AI Systems\nBook a strategy call ↓`},
              {lbl:"Authority-First",tag:"Best for: Credibility-led profile",bio:`AI Engineer & Automation Architect\nBuilding intelligent systems for businesses built to scale ⚙️\n🤖 Agents  •  🔄 Workflows  •  🧠 AI Infrastructure\n📩 Book a free strategy call 👇`},
              {lbl:"Outcome-First",tag:"Best for: Converting cold visitors",bio:`I build AI that works while you don't. 🤖\nAutomations, agents & systems for e-commerce & service businesses\n⚙️ Less manual work.  📈 More output.  🌐 Global reach.\n👇 Strategy call — link below`},
            ].map(b=><div className="bio-card" key={b.lbl}><div className="bio-hdr"><div className="bio-lbl">{b.lbl}</div><div className="bio-tag">{b.tag}</div></div><div className="bio-body">{b.bio}</div></div>)}
          </div>
        </div>}

        {/* ── 2 CONTENT PILLARS ── */}
        {tab===2&&<div>
          <div className="note"><div className="note-t">Every post belongs to <em>one pillar.</em></div><div className="note-b">Content must simultaneously educate, attract, and position. Use this as your weekly checklist — not a creative constraint.</div></div>
          <div className="pillars">
            {[
              {n:"01",t:"AI Education",e:"Simplified.",d:"Translate AI for non-technical founders. Be the bridge.",ex:["'What is an AI agent, really?'","'3 automations any store can use today'","'ChatGPT vs a custom AI system'"]},
              {n:"02",t:"Business Impact",e:"Proven.",d:"Before/after. Hours saved. Revenue recovered. Outcomes, not features.",ex:["'This workflow saved 20hrs/week'","Case studies with real metrics","ROI breakdowns"]},
              {n:"03",t:"Thought Leadership",e:"Sharp.",d:"Strong, sometimes contrarian opinions. Take a stance — don't hedge.",ex:["'Most AI chatbots are built wrong'","'Ignoring AI in 2025 = gone in 2027'","Industry trend takes"]},
              {n:"04",t:"Social Proof",e:"Earned.",d:"Results, testimonials, screenshots. Let clients speak.",ex:["Client wins (with permission)","Before/after screenshots","Metrics-led result posts"]},
              {n:"05",t:"Behind the Build",e:"Human.",d:"Show the work. How you scope, build, and think. Humanises the brand.",ex:["'How I scope an AI project'","Workflow screen recordings","Day-in-the-life"]},
            ].map(p=><div className="pillar" key={p.n}><div className="p-num">{p.n}</div><div className="p-title">{p.t} — <em>{p.e}</em></div><div className="p-desc">{p.d}</div>{p.ex.map(e=><div className="p-ex" key={e}>{e}</div>)}</div>)}
          </div>
          <div className="gbox" style={{marginTop:20}}><div className="gbox-t">Weekly Mix</div><div className="gbox-b">3–4 posts/week · 2 dark + 1–2 light · 1 carousel every 1–2 weeks · Daily stories · Every 6th post = stat anchor</div></div>
        </div>}

        {/* ── 3 IG POSTS ── */}
        {tab===3&&<div>
          <span className="sec">Post Templates — Editorial Style</span>
          <div className="posts">
            {[
              {bar:"Dark — Thought Leadership",dark:true,tag:"AI Strategy",h:<div>The businesses winning right now aren't working harder.<br/><em>Better infrastructure.</em></div>},
              {bar:"Dark — Bold Statement",dark:true,tag:"AI Automation",h:<div>Your business should run,<br/><em>even when you don't.</em></div>},
              {bar:"Light — Education",dark:false,tag:"AI Systems",h:<div>You don't need a tech team.<br/><em>The right systems.</em></div>},
              {bar:"Light — Statement",dark:false,tag:"AI Infrastructure",h:<div>Workflows that think.<br/><em>Results that compound.</em></div>},
            ].map(p=>(
              <div className="pcard" key={p.bar}>
                <div className="pbar">{p.bar}</div>
                {p.dark
                  ?<div className="pd"><div className="ptag-d">{p.tag}</div><div className="ph-d"><div>{p.h}</div></div><div className="pf"><span className="hd">@hfadeni</span><div className="gline"/></div></div>
                  :<div className="pl"><div className="ptag-l">{p.tag}</div><div className="ph-l"><div>{p.h}</div></div><div className="pf"><span className="hl">@hfadeni</span><div className="gdot"/></div></div>
                }
              </div>
            ))}
            <div className="pcard"><div className="pbar">Stat — 3x Impact</div><div className="pstat"><div className="pstat-fr"/><div className="pstat-n">3×</div><div className="pstat-u">output increase</div><div className="pstat-l">without hiring a single person.</div></div></div>
            <div className="pcard"><div className="pbar">Stat — 80% Hook</div><div className="pstat"><div className="pstat-fr"/><div className="pstat-n">80%</div><div className="pstat-u">of repetitive tasks</div><div className="pstat-l">can be automated today.</div></div></div>
            <div className="pcard"><div className="pbar">Light — Engagement Hook</div><div className="pq"><div className="ptag-l">Quick Question</div><div className="pq-t">Which part of your business still runs on spreadsheets and hope?</div><div className="pq-cta">Drop it in the comments ↓</div></div></div>
          </div>
          <div className="gbox"><div className="gbox-t">Grid Strategy</div><div className="gbox-b">Alternate Dark → Light → Dark. Stat post every 6th. All headlines follow the Syne 800 + Cormorant Italic pattern — bold statement + italic emphasis word on its own line. Gold max 20% per post.</div></div>
        </div>}

        {/* ── 4 CAPTIONS ── */}
        {tab===4&&<div>
          <span className="sec">Ready-to-Post Captions — Global Voice</span>
          <div className="caps">
            {[
              {type:"Thought Leadership",fmt:"Dark Hero Post",body:`Most businesses are running on manual processes that should have been automated two years ago.\n\nNot because they lack ambition — but because nobody told them it was this accessible.\n\nAI automation isn't just for enterprise companies with 7-figure tech budgets.\n\nIt's for the e-commerce brand doing £30k/month drowning in order queries.\nIt's for the agency owner spending 10 hours a week on reporting.\nIt's for the service business losing leads because nobody followed up fast enough.\n\nI build the systems that fix this.\n\nIf you've been meaning to "look into AI" for your business — this is the sign.`,tags:"#AIAutomation #BusinessSystems #AIEngineer #Ecommerce #ScaleSmarter"},
              {type:"Education",fmt:"Carousel or Single Post",body:`An AI agent isn't a chatbot.\n\nHere's the difference nobody explains clearly:\n\nA chatbot answers questions.\nAn AI agent takes actions.\n\nYour chatbot says: "Here's our return policy."\nYour AI agent processes the return, updates your CRM, sends the confirmation email, and flags the inventory — automatically.\n\nThat's the gap between saving 5 minutes and saving 5 hours.\n\nWant to see what this looks like in your business? Link in bio.`,tags:"#AIAgents #BusinessAutomation #AIEngineer #Ecommerce #CustomerExperience"},
              {type:"Social Proof",fmt:"Light Statement Post",body:`One of my clients was spending 18 hours a week on tasks that no human should be doing in 2025.\n\nManually pulling reports. Copying data between platforms. Sending follow-up emails one by one.\n\nWe built a single automation workflow that handled all of it.\n\nWeek one: 18 hours back.\nMonth one: Two new clients onboarded with that recovered time.\n\nAI isn't about replacing people — it's about redirecting them toward work that actually grows the business.\n\nDM me "SYSTEMS" if you want to see what this looks like for you.`,tags:"#AIAutomation #ROI #BusinessSystems #OperationalEfficiency #Workflows"},
              {type:"Engagement Hook",fmt:"Question Post",body:`Honest question for founders and business owners:\n\nWhat's the one task in your business you keep doing manually — even though you know it should be automated?\n\nFor most people I talk to it's one of these:\n→ Lead follow-up\n→ Content scheduling\n→ Customer support responses\n→ Internal reporting\n→ Invoice chasing\n\nDrop yours in the comments. I'll tell you exactly how I'd automate it. 👇`,tags:"#Founders #BusinessOwners #AIAutomation #Productivity #Ecommerce"},
              {type:"Behind the Build",fmt:"Dark or Carousel Post",body:`Here's exactly how I scope an AI automation project — from first call to live system.\n\nStep 1: Audit the manual work. Map every repetitive task ranked by time cost.\n\nStep 2: Identify the highest-leverage automations. Not what's coolest — what recovers the most hours or revenue.\n\nStep 3: Pick the right stack. VAPI for voice. Make.com or n8n for workflows. Custom agents where off-the-shelf won't cut it.\n\nStep 4: Build, test, iterate. Most automations live within 2 weeks.\n\nStep 5: Hand over with full documentation. You own it. No dependencies.\n\nThat's the process. Every time.`,tags:"#BehindTheBuild #AIEngineer #AutomationConsultant #HowItWorks #AIInfrastructure"},
            ].map(c=><div className="cap" key={c.type}><div className="cap-hdr"><div className="cap-type">{c.type}</div><div className="cap-fmt">{c.fmt}</div></div><div className="cap-body">{c.body}</div><div className="cap-tags">{c.tags}</div></div>)}
          </div>
        </div>}

        {/* ── 5 CAROUSELS ── */}
        {tab===5&&<div>
          <div className="ctabs">{["5 AI Automations You Need","The Real Cost of Manual Work"].map((t,i)=><button key={t} className={`ctab ${car===i?"on":""}`} onClick={()=>setCar(i)}>{t}</button>)}</div>
          {car===0&&<>
            <span className="sec">Carousel 1 — "5 AI Automations Your Business Needs Right Now"</span>
            <div className="crow">
              {[
                {bg:"d",n:"01 of 06",t:<>5 AI automations your business needs <em>right now.</em></>,cta:"Swipe →"},
                {bg:"d",n:"01 / Support",t:"24/7 chatbots that close queries before you wake up.",b:"FAQs, bookings, order tracking — automatically."},
                {bg:"l",n:"02 / Leads",t:"Follow-up sequences that never forget a prospect.",b:"Triggered by behaviour. More conversions, zero manual effort."},
                {bg:"d",n:"03 / Content",t:"AI content calendars. Weekly. On brand.",b:"Posts, captions, emails — drafted by AI. You approve. It publishes."},
                {bg:"l",n:"04 / Ops",t:"Invoices. Reports. Scheduling. Done without you.",b:"Free your team for high-leverage work only."},
                {bg:"d",n:"06 / Ready?",t:<>Let's build your <em>AI infrastructure.</em></>,b:"Free strategy call — link in bio",cta:"↓ Book Now"},
              ].map((s,i)=><Slide key={i} s={s}/>)}
            </div>
            <div className="c-hint">← Scroll for all 6 slides →</div>
          </>}
          {car===1&&<>
            <span className="sec">Carousel 2 — "The Real Cost of Not Automating"</span>
            <div className="crow">
              {[
                {bg:"d",n:"01 of 06",t:<>The hidden cost of <em>doing it manually.</em></>,cta:"Swipe →"},
                {bg:"l",n:"01 / Time",t:"15+ hrs/week on tasks AI does in seconds.",b:"Reporting, follow-ups, data entry — none of it needs a human."},
                {bg:"d",n:"02 / Leads",t:<>Leads waiting 5+ mins are <em>80% less likely</em> to convert.</>,b:"AI sequences respond instantly, every time."},
                {bg:"l",n:"03 / Scale",t:"Manual processes don't scale. Systems do.",b:"Building systems once pays forever. Hiring for repetitive work doesn't."},
                {bg:"d",n:"04 / Competitors",t:<>Your competitors' <em>automations</em> aren't sleeping.</>,b:"They move faster, respond quicker, close more — at lower cost."},
                {bg:"d",n:"05 / Your Move",t:<>Ready to build your <em>AI infrastructure?</em></>,b:"Free strategy call — link in bio",cta:"↓ Book Now"},
              ].map((s,i)=><Slide key={i} s={s}/>)}
            </div>
            <div className="c-hint">← Scroll for all 6 slides →</div>
          </>}
        </div>}

        {/* ── 6 HIGHLIGHTS ── */}
        {tab===6&&<div>
          <span className="sec">Story Highlight Covers</span>
          <div className="hirow">
            {[
              {bg:"hcg",tx:"htg",icon:"📞",txt:"BOOK A CALL",lbl:"Book Call"},
              {bg:"hcd",tx:"htd",icon:"📈",txt:"RESULTS",lbl:"Results"},
              {bg:"hcl",tx:"htl",icon:"⚙️",txt:"SERVICES",lbl:"Services"},
              {bg:"hcd",tx:"htd",icon:"🏆",txt:"CASE STUDIES",lbl:"Case Studies"},
              {bg:"hcl",tx:"htl",icon:"🤖",txt:"AI AGENTS",lbl:"Agents"},
              {bg:"hcd",tx:"htd",icon:"🔄",txt:"WORKFLOWS",lbl:"Workflows"},
              {bg:"hcl",tx:"htl",icon:"🛒",txt:"E-COMMERCE",lbl:"E-Commerce"},
              {bg:"hcd",tx:"htd",icon:"💡",txt:"AI TIPS",lbl:"AI Tips"},
              {bg:"hcl",tx:"htl",icon:"🧠",txt:"AI 101",lbl:"AI 101"},
              {bg:"hcg",tx:"htg",icon:"📅",txt:"FREE CALL",lbl:"Free Call"},
              {bg:"hcd",tx:"htd",icon:"👤",txt:"ABOUT ME",lbl:"About"},
              {bg:"hcl",tx:"htl",icon:"🗂️",txt:"RESOURCES",lbl:"Resources"},
            ].map(h=><div className="hiitem" key={h.lbl}><div className={`hicirc ${h.bg}`}><div className="hiicon">{h.icon}</div><div className={`hitxt ${h.tx}`}>{h.txt}</div></div><div className="hilbl">{h.lbl}</div></div>)}
          </div>
          <div className="gbox" style={{marginTop:22}}><div className="gbox-t">Highlight Rules</div><div className="gbox-b">Gold circles for revenue actions only (max 2). First two = Book Call + Results. Alternate Dark → Light across the rest. No location-specific labels. Update Case Studies and Results regularly — they are your most powerful trust assets.</div></div>
        </div>}

        {/* ── 7 DESIGN RULES ── */}
        {tab===7&&<div>
          <span className="sec">Brand Design Rules</span>
          <div className="rules">
            {[
              {t:"Use the headline pattern on every post",b:"Syne 800 bold statement + Cormorant Italic emphasis word on its own line. This is the brand's most recognisable visual signature. Never use Cormorant upright in a headline — always italic.",tag:"DO",cls:"rt-do"},
              {t:"Never swap the headline fonts",b:"Syne for weight and impact. Cormorant for elegance and emotion. They must appear together. Not interchangeable. Not separately. Always the pair.",tag:"DON'T",cls:"rt-dont"},
              {t:"Use gold as an accent only",b:"Gold touches 15–20% of any post maximum. One gold element per post. The italic Cormorant word counts as your gold element in text-based posts — don't add another.",tag:"DO",cls:"rt-do"},
              {t:"Never flood with gold",b:"All-gold fills or backgrounds cheapen the luxury positioning instantly. Restraint equals prestige. If gold is everywhere, it reads as nothing. Scarcity is the mechanism.",tag:"DON'T",cls:"rt-dont"},
              {t:"Use DM Sans 500 small caps for all labels",b:"Every tag, category, location label, or UI label: DM Sans weight 500, letter-spacing .2em, all-caps, 8–10px. This creates a clean 3-tier typographic hierarchy on every post.",tag:"DO",cls:"rt-do"},
              {t:"Never ALL CAPS in headlines",b:"Headlines are always sentence case or title case. ALL CAPS strictly for micro-labels at 10px max. Breaking this immediately destroys the editorial quality the typography system is built on.",tag:"DON'T",cls:"rt-dont"},
              {t:"Alternate dark and light posts",b:"Your grid alternates espresso-background and parchment-background posts. Plan the grid — never post two dark or two light posts consecutively. The checkerboard effect is a brand visual signature on the profile page.",tag:"DO",cls:"rt-do"},
              {t:"Never use bright or cool colours",b:"No neon, no blue gradients, no purple, no cool-toned whites. Every colour outside the hybrid palette instantly breaks brand recognition and trust. No exceptions.",tag:"DON'T",cls:"rt-dont"},
              {t:"Lead with generous negative space",b:"Breathing room signals confidence. Cluttered posts signal inexperience. One idea, one post. If the layout feels tight, remove an element — never shrink the font or compress the padding.",tag:"DO",cls:"rt-do"},
              {t:"Never centre-align everything",b:"Default to left-aligned layouts. Centred text everywhere reads as generic. Centred layouts only for stat posts or deliberate symmetrical compositions — exception, not rule.",tag:"DON'T",cls:"rt-dont"},
            ].map(r=><div className="rule" key={r.t}><div className="rule-t">{r.t}</div><div className="rule-b">{r.b}</div><div className={`rtag ${r.cls}`}>{r.tag}</div></div>)}
          </div>
        </div>}

        {/* ── 8 CANVA SETUP ── */}
        {tab===8&&<div>
          <div className="note"><div className="note-t">Canva is the fastest path from <em>brief to published post.</em></div><div className="note-b">Set up your Brand Kit once and every post becomes a 3-minute job: open template → swap headline text → export. That's the goal this tab sets up.</div></div>

          <span className="sec">Canva Brand Kit Setup — Step by Step</span>
          <div className="cgrid">
            {[
              {s:"01",t:"Set Brand Colours",b:"Go to Brand Kit → Colours → Add all 7 hex values from this kit. Name them exactly: Espresso Black, Warm Surface, Deep Warm, Brushed Gold, Light Gold, Dark Gold, Parchment White. Instant colour selection on every design."},
              {s:"02",t:"Set Brand Fonts",b:"Brand Kit → Fonts → 3 fonts:\n• Heading: Cabinet Grotesk ExtraBold\n• Sub-heading: Cormorant Garamond Italic\n• Body: DM Sans Light\nThis mirrors the 3-tier type hierarchy exactly."},
              {s:"03",t:"Upload Watermark",b:"Brand Kit → Logos → Upload the transparent watermark PNG. It appears in the brand panel on every design — drag and place in under 5 seconds. No searching through uploads folders."},
              {s:"04",t:"Build Master Templates",b:"Create one dark post template and one light post template. Lock the watermark, handle text, and gold line. Save as Canva template. Every new post: duplicate → swap headline text only. 3 minutes per post."},
              {s:"05",t:"Set Grid Order",b:"In a separate Canva file, map out your repeating 6-post grid unit: Dark → Light → Dark → Light → Dark → Stat. Duplicate it weekly. Never post the same background type twice in a row."},
              {s:"06",t:"Create Carousel Master",b:"Build a carousel template with 6 locked slide frames: Cover (dark), Slide 2 (dark), Slide 3 (light), Slide 4 (dark), Slide 5 (light), CTA (dark). All fonts, colours, and watermarks pre-set. Just swap the copy."},
            ].map(c=><div className="ccard" key={c.s}><div className="cstep">{c.s}</div><div className="ctitle">{c.t}</div><div className="cbody">{c.b}</div></div>)}
          </div>

          <span className="sec">Font Reference — Canva Names</span>
          <div style={{border:`1px solid ${B.surf}`,borderRadius:4,overflow:"hidden",marginBottom:28}}>
            {[
              {role:"Tier 1 — Headline",canva:"Cabinet Grotesk ExtraBold",alt:"Clash Display 700 · Syne ExtraBold",use:"Main headlines, stat numbers"},
              {role:"Tier 2 — Emphasis",canva:"Cormorant Garamond Italic",alt:"Playfair Display Italic · EB Garamond Italic",use:"The emphasis / emotional word in every headline"},
              {role:"Tier 3 — Body / Labels",canva:"DM Sans",alt:"Plus Jakarta Sans · Outfit",use:"Body copy, small caps labels, handles, captions"},
            ].map((f,i)=><div key={f.role} style={{display:"grid",gridTemplateColumns:"150px 1fr 1fr",padding:"14px 16px",borderBottom:i<2?`1px solid ${B.surf}`:"none",background:i%2===0?B.surfLow:B.black,gap:16,alignItems:"center"}}>
              <div style={{fontSize:9,letterSpacing:".16em",textTransform:"uppercase",color:B.gold,fontWeight:500}}>{f.role}</div>
              <div><div style={{fontSize:13,color:B.fg,fontWeight:400,marginBottom:2}}>{f.canva}</div><div style={{fontSize:10,color:B.surfMid,fontWeight:300}}>Alt: {f.alt}</div></div>
              <div style={{fontSize:10,color:B.fgMid,opacity:.5,fontWeight:300}}>{f.use}</div>
            </div>)}
          </div>

          <span className="sec">Template Layout Patterns — 6 Archetypes</span>
          <div className="ltrow">
            {[
              {name:"Dark Hero",dark:true,tag:"AI STRATEGY",l1:"Built to",l2:"scale."},
              {name:"Light Statement",dark:false,tag:"AI SYSTEMS",l1:"Results that",l2:"compound."},
              {name:"Dark Impact",dark:true,tag:"AUTOMATION",l1:"AI that works",l2:"while you don't."},
              {name:"Light Education",dark:false,tag:"AI 101",l1:"Not a chatbot.",l2:"An agent."},
              {name:"Dark CTA",dark:true,tag:"STRATEGY CALL",l1:"Let's build your",l2:"infrastructure."},
              {name:"Light Question",dark:false,tag:"QUICK QUESTION",l1:"What still runs",l2:"on spreadsheets?"},
            ].map(l=><div key={l.name}>
              <div className={`lt ${!l.dark?"lt-light":""}`}>
                <div style={{fontFamily:"'DM Sans',sans-serif",fontSize:7,fontWeight:500,letterSpacing:".22em",textTransform:"uppercase",color:l.dark?B.gold:B.goldDk,borderLeft:`2px solid ${B.gold}`,paddingLeft:6}}>{l.tag}</div>
                <div style={{fontFamily:"'Syne',sans-serif",fontSize:13,fontWeight:800,color:l.dark?B.fg:B.black,lineHeight:1.1,letterSpacing:"-.01em",flex:1,display:"flex",alignItems:"center"}}>
                  <div>{l.l1}<br/><span style={{fontFamily:"'Cormorant Garamond',serif",fontStyle:"italic",fontWeight:400,color:l.dark?B.gold:B.goldDk,fontSize:14}}>{l.l2}</span></div>
                </div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:7,color:l.dark?B.surf:B.fgMid,opacity:.5,fontFamily:"'DM Sans',sans-serif",letterSpacing:".12em"}}>@hfadeni</span>
                  <div style={{height:1,width:16,background:B.gold}}/>
                </div>
              </div>
              <div className="lt-name">{l.name}</div>
            </div>)}
          </div>

          <div className="note"><div className="note-t">3-minute post workflow: <em>the goal.</em></div><div className="note-b">Open template → swap Syne headline text → swap Cormorant italic emphasis word → update small caps tag → drag watermark from brand panel → export at 1080×1080. If it's taking longer than 3 minutes, a template element isn't locked properly.</div></div>
        </div>}

      </div>
    </div>
  </>);
}
