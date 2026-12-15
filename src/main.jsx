import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Hero from './components/landingnew/Hero/Hero.jsx';
import { ThemeProvider, useColorMode } from './components/setup/color-mode.jsx';
import { github, instagram, linkedIn, projects, whatsapp } from './profile.js';
import './css/fonts.css';
import './css/variables.css';
import './css/landing.css';
import './components/landingnew/Navbar/Navbar.css';
import './components/landingnew/Features/Features.css';
import './portfolio.css';
import { About, Credentials } from './About.jsx';

const links = [['Selected work','#work'],['Stack','#stack'],['About','#about'],['Credentials','#credentials']];
const technologies = [['React','Node.js','Express','PostgreSQL','REST APIs','JavaScript','JWT'],
 ['Python','IndoBERT','FastAPI','LLM APIs','MediaPipe','scikit-learn','Unity']];
function Icon({ type }) {
  const paths = {
    sun:'M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    moon:'M20.9 13.4A9 9 0 1 1 10.6 3.1a7 7 0 0 0 10.3 10.3Z',
    arrow:'M5 12h14m-6-6 6 6-6 6',
    external:'M6 18 18 6M8 6h10v10',
    code:'m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18'
  };
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[type]} /></svg>;
}
function Navbar() {
  const { resolvedTheme, toggleColorMode } = useColorMode();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const highlight = useRef(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 50);
    update();
    window.addEventListener('scroll',update,{passive:true});
    return () => window.removeEventListener('scroll',update);
  },[]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = e => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown',close);
    return () => window.removeEventListener('keydown',close);
  },[menuOpen]);
  function indicate(e) {
    const el = e.currentTarget, h=highlight.current;
    h.style.width=el.offsetWidth+'px'; h.style.height=el.offsetHeight+'px';
    h.style.transform='translateX('+el.offsetLeft+'px)'; h.style.opacity='1';
  }
  return <header className={'ln-navbar'+(scrolled?' ln-navbar-scrolled':'')}>
    <div className="ln-navbar-inner">
      <div className="ln-navbar-left">
        <a className="ln-navbar-logo portfolio-logo" href="#top" aria-label="Na’im Fakhrudin, home">Naim</a>
        <span className="ln-navbar-divider" aria-hidden="true">/</span>
        <nav className="ln-navbar-links" aria-label="Main navigation" onMouseLeave={() => {highlight.current.style.opacity='0';}}>
          <div ref={highlight} className="ln-navbar-link-highlight" aria-hidden="true"/>
          {links.map(([label,href]) => <a key={href} href={href} onMouseEnter={indicate} onFocus={indicate} onBlur={() => {highlight.current.style.opacity='0';}} className="ln-navbar-link">{label}</a>)}
        </nav>
      </div>
      <div className="ln-navbar-right">
        <button className="ln-navbar-icon-btn ln-navbar-theme-btn" onClick={toggleColorMode} type="button" aria-label={resolvedTheme==='light'?'Switch to dark mode':'Switch to light mode'}><Icon type={resolvedTheme==='light'?'moon':'sun'} /></button>
        <a href={github} className="ln-navbar-github" target="_blank" rel="noreferrer"><Icon type="code" /><span>GitHub</span></a>
        <a href="#contact" className="ln-navbar-pro"><span className="ln-navbar-pro-label ln-navbar-pro-label-desktop">Contact</span><span className="ln-navbar-pro-label ln-navbar-pro-label-mobile">Say hi</span></a>
        <button className={'ln-navbar-hamburger'+(menuOpen?' open':'')} type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label="Menu" onClick={()=>setMenuOpen(!menuOpen)}><span/><span/><span/></button>
      </div>
      {menuOpen && <nav id="mobile-menu" className="ln-navbar-mobile-menu" aria-label="Mobile navigation">
        {[...links,['Contact','#contact']].map(([label,href])=><a className="ln-navbar-mobile-link" aria-label={label} key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}
      </nav>}
    </div>
  </header>;
}
function Marquee() {
  return <div className="ln-feat-marquee" aria-label="Technologies">
    {technologies.map((row,i)=><div className="ln-feat-marquee-track" key={row[0]}><div className={'ln-feat-marquee-scroll'+(i?' ln-feat-marquee-scroll--rev':'')}>
      {[...row,...row].map((tech,j)=><span className="ln-feat-pill" aria-hidden={j>=row.length} key={j}>{tech}</span>)}
    </div></div>)}
  </div>;
}
function Projects() {
  return <section id="work" className="ln-features-section"><div className="ln-features-inner">
    <h2 className="ln-features-title">Selected projects, built to work.</h2>
    <div className="ln-features-grid portfolio-grid">
      {projects.map((p,i)=><article id={p.id} key={p.id} className={'ln-features-card project-card '+p.tone+' portfolio-span-'+p.span}>
        <div className="ln-features-card-visual project-visual" aria-hidden="true">
          <div className="diagram">
            <div className="diagram-head"><span><i/><i/><i/></span><span>{p.id}.flow</span><span>{String(i+1).padStart(2,'0')}</span></div>
            <div className="diagram-track">{p.nodes.map((node,j)=><React.Fragment key={node}>{j>0&&<b>→</b>}<span>{node}</span></React.Fragment>)}</div>
          </div>
        </div>
        <div className="ln-features-card-body">
          <p className="portfolio-kicker">{p.label}</p><h3>{p.title}</h3><p>{p.summary}</p>
          <div className="project-meta"><ul aria-label="Project skills">{p.stack.map(s=><li key={s}>{s}</li>)}</ul>
            {p.url&&<a href={p.url} target="_blank" rel="noreferrer" aria-label={'Source code for '+p.title}>Source <Icon type="external"/></a>}
          </div>
        </div>
      </article>)}
    </div>
  </div></section>;
}
function App() {
  return <ThemeProvider><div className="landing-wrapper ln-loaded no-side-fades" id="top">
    <a className="skip-link" href="#work">Skip to projects</a><Navbar/>
    <main>
      <Hero/><Projects/>
      <section className="portfolio-section" id="stack"><span className="portfolio-kicker">TOOLKIT</span><h2 className="ln-features-title">The tools behind the work.</h2><Marquee/></section>
      <About/><Credentials/>
      <section className="portfolio-section contact" id="contact"><span className="portfolio-kicker">GET IN TOUCH</span><h2 className="ln-features-title">Let’s talk about a project.</h2><div className="portfolio-actions"><a href={whatsapp} className="link-pill" target="_blank" rel="noopener noreferrer">WhatsApp <Icon type="external"/></a><a href={instagram} className="link-pill" target="_blank" rel="noopener noreferrer">Instagram <Icon type="external"/></a><a href={linkedIn} className="link-pill" target="_blank" rel="noopener noreferrer">LinkedIn <Icon type="external"/></a><a href={github} className="link-pill" target="_blank" rel="noopener noreferrer">GitHub <Icon type="external"/></a></div></section>
    </main>
    <footer className="portfolio-footer"><a href="#top" className="portfolio-logo">Naim</a><span>Na’im Fakhrudin · Developer portfolio</span><a href="https://reactbits.dev/" target="_blank" rel="noreferrer">Design reference: React Bits <Icon type="external"/></a></footer>
  </div></ThemeProvider>;
}
createRoot(document.getElementById('root')).render(<App/>);
