import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
const TEL='tel:+441260591889',MAIL='info@cheshireroofingcontractors.co.uk';
const services=[['New roofs and re-roofs','Complete roof installation or replacement for houses and commercial buildings.'],['Flat and extension roofs','Hard-wearing EPDM rubber and fibreglass systems.'],['Repairs and storm damage','Roof inspections and repairs after wind, rain or general wear.'],['Chimneys and leadwork','Lead flashing and chimney work to keep water out at the joints.'],['Fascias, soffits and gutters','Replacement and repair of your roofline and drainage.'],['Dry ridge and verge','Modern mechanically fixed ridge and edge systems.']];
const areas=['Congleton','Crewe','Northwich','Middlewich','Macclesfield','Knutsford','Sandbach','Wilmslow','Holmes Chapel'];

function Reveal({children,delay=0,from='up'}){
  const ref=useRef(),[seen,set]=useState(false);
  useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){set(true);o.disconnect()}},{threshold:.15});o.observe(ref.current);return()=>o.disconnect()},[]);
  return <div ref={ref} className={`reveal ${from} ${seen?'in':''}`} style={{transitionDelay:delay+'ms'}}>{children}</div>;
}
function Roof(){
  return <svg viewBox="0 0 400 300" role="img" aria-label="Tiles being laid on a house roof">
    <circle className="sun" cx="345" cy="50" r="28"/>
    <g className="cloud"><ellipse cx="60" cy="55" rx="40" ry="14"/><ellipse cx="75" cy="44" rx="22" ry="16"/></g>
    {[0,1,2].map(i=><circle key={i} className="smoke" cx="290" cy="60" r="9" style={{animationDelay:i+'s'}}/>)}
    <path fill="#8d3b35" d="M278 70h25v60h-25z"/><path fill="#fff" d="M70 160h260v130H70z"/>
    <path className="glow" d="M100 190h45v40h-45zM255 190h45v40h-45z"/><path fill="#24282d" d="M180 215h40v75h-40z"/>
    <clipPath id="c"><path d="M200 30 375 170H25z"/></clipPath><path fill="#3a3f45" d="M200 30 375 170H25z"/>
    <g clipPath="url(#c)">{Array.from({length:104},(_,i)=>{const row=i/13|0,col=i%13;return <rect key={i} className="tile" x={col*32-(row%2)*16} y={152-row*18} width="31" height="20" rx="2" style={{animationDelay:row*.18+col*.02+'s'}}/>})}</g>
    <path className="ridge" d="M20 172 200 27l180 145"/>
  </svg>;
}
function App(){
  const [menu,setMenu]=useState(false),[open,setOpen]=useState(0),[progress,setP]=useState(0),[note,setNote]=useState('');
  useEffect(()=>{const f=()=>setP(scrollY/(document.documentElement.scrollHeight-innerHeight||1));addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
  const send=e=>{e.preventDefault();const d=new FormData(e.target);
    location.href=`mailto:${MAIL}?subject=Quote request&body=`+encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nTown: ${d.get('town')}\n\n${d.get('job')}`);
    setNote('Press send in your email app. If nothing opened, call 01260 591889.')};
  return <>
    <div className="progress" style={{transform:`scaleX(${progress})`}}/>
    <header><a className="brand" href="#top">Cheshire Roofing <span>Contractors Ltd</span></a>
      <button id="menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button>
      <nav className={menu?'open':''} onClick={()=>setMenu(false)}><a href="#services">Services</a><a href="#areas">Areas</a><a href="#quote">Free quote</a><a className="btn" href={TEL}>01260 591889</a></nav></header>
    <main id="top">
      <section className="hero"><div className="rain" aria-hidden="true">{Array.from({length:30},(_,i)=><i key={i} style={{left:(i*37)%100+'%',animationDelay:-(i%10)*.17+'s'}}/>)}</div>
        <div><h1 aria-label="A sound roof over every Cheshire home">{'A sound roof over every Cheshire home'.split(' ').map((w,i)=><span key={i} aria-hidden="true"><b style={{animationDelay:i*.1+'s'}}>{w}</b> </span>)}</h1>
          <Reveal delay={700}><p>Family-run roofers for homes and businesses. New roofs, repairs and storm damage.</p><a className="btn pulse" href="#quote">Get a free quote</a> <a className="btn alt" href={TEL}>Call us</a></Reveal></div>
        <div style={{transform:`translateY(${progress*120}px)`}}><Roof/></div></section>
      <div className="marquee" aria-hidden="true"><div>{[...areas,...areas].map((a,i)=><span key={i}>{a}</span>)}</div></div>
      <section id="services"><Reveal><h2>What we do</h2></Reveal>
        <div className="grid">{services.map(([t,d],i)=><Reveal key={t} delay={i*90} from={i%2?'right':'left'}>
          <button className={'card '+(open===i?'on':'')} aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><strong>{t}</strong><span><em>{d}</em></span></button></Reveal>)}</div></section>
      <section className="band"><Reveal from="zoom"><div className="stars" aria-hidden="true">{[0,1,2,3,4].map(i=><span key={i} style={{animationDelay:i*.15+'s'}}>★</span>)}</div>
        <h2>Rated 5 out of 5 on Google</h2><p>From 32 reviews, as of October 2026.</p><a className="btn alt" target="_blank" rel="noopener" href="https://business.google.com/v/cheshire-roofing-contractors-ltd/08685959935988326306/2298/_/rev">Read the reviews</a></Reveal></section>
      <section id="areas"><Reveal><h2>Where we work</h2></Reveal><ul>{areas.map((a,i)=><li key={a}><Reveal delay={i*70} from="zoom"><div className="chip">{a}</div></Reveal></li>)}</ul></section>
      <section id="quote"><Reveal><h2>Get a free, no-obligation quote</h2><form onSubmit={send}>
        <label>Name<input name="name" required/></label><label>Phone<input name="phone" type="tel" required/></label><label>Town or postcode<input name="town" required/></label><label>What needs doing?<textarea name="job" rows="4" required/></label>
        <button className="btn">Open email to send</button><p role="status">{note}</p></form></Reveal></section>
    </main>
    <footer><p>Cheshire Roofing Contractors Ltd</p><p><a href={TEL}>01260 591889</a><br/><a href={'mailto:'+MAIL}>{MAIL}</a><br/><a href="https://www.instagram.com/cheshire_roofing_/">Instagram</a></p></footer>
    <a className="call" href={TEL}>Call now</a>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
