import { linkedIn } from './profile.js';

const roles = [
  { role:'Informatics Tutor', org:'Les Privat UMS', date:'May 2025–Dec 2026', note:'Taught Python fundamentals one-on-one, adapting assignments to each student’s level.' },
  { role:'Coding & Robotics Teacher', org:'Codero Education', date:'Oct–Nov 2026', note:'Taught elementary students to program simple robotics tasks with PictoBlox.' },
  { role:'Informatics Teacher', org:'SMP Muhammadiyah Program Khusus Surakarta', date:'Aug 2025–Mar 2026', note:'Taught coding and AI fundamentals to students in grades 7–9.' },
  { role:'Library Ambassador', org:'Universitas Muhammadiyah Surakarta', date:'Dec 2024–present', note:'Helped students find and use academic journals and digital library resources.' },
  { role:'Video Editor', org:'Universitas Muhammadiyah Surakarta', date:'Jul–Dec 2024', note:'Produced library training videos about finding and accessing Springer resources.' }
];

const credentials = [
  ['Belajar Dasar Structured Query Language (SQL)','Dicoding Indonesia','Aug 2026'],
  ['AWS Academy Graduate: Cloud Web Application Builder','AWS Academy · Training badge','Dec 2025'],
  ['JavaScript Essentials 1','Cisco Networking Academy','Oct 2025'],
  ['HTML Essentials','Cisco Networking Academy','Oct 2025'],
  ['CSS Essentials','Cisco Networking Academy','Oct 2025'],
  ['Networking Devices and Initial Configuration','Cisco Networking Academy','Apr 2025']
];

export function About() {
  return <section className="portfolio-section profile-section" id="about" aria-labelledby="about-title">
    <div className="profile-intro">
      <div><p className="portfolio-kicker">ABOUT ME</p><h2 className="ln-features-title" id="about-title">I’m Na’im Fakhrudin.</h2></div>
      <div><p>I build full-stack web apps and work on Indonesian-language NLP. I’m in my final year of Informatics Engineering Education at Universitas Muhammadiyah Surakarta and expect to graduate in March 2027.</p>
      <p>I’ve also taught Python, coding, and robotics to school students. Teaching has made me more deliberate about explaining technical decisions and designing for people who are new to a tool.</p></div>
    </div>
    <div className="profile-panels">
      <div className="profile-panel"><h3>Experience</h3>
        <ul className="profile-list">
          {roles.map(({role,org,date,note})=><li key={role}><div className="profile-row"><div><strong>{role}</strong><span>{org}</span></div><time>{date}</time></div><p>{note}</p></li>)}
        </ul>
      </div>
      <div className="profile-panel"><h3>Education &amp; recognition</h3>
        <ul className="profile-list">
          <li><div className="profile-row"><div><strong>Bachelor’s in Informatics Engineering Education</strong><span>Universitas Muhammadiyah Surakarta</span></div><time>2023–2027</time></div><p>Expected graduation: March 2027.</p></li>
          <li><div className="profile-row"><div><strong>KH Ahmad Dahlan Scholarship</strong><span>Universitas Muhammadiyah Surakarta</span></div><time>2023</time></div><p>Scholarship recipient.</p></li>
        </ul>
      </div>
    </div>
  </section>;
}

export function Credentials() {
  return <section className="portfolio-section profile-section" id="credentials" aria-labelledby="credentials-title">
    <div className="profile-intro profile-credential-heading"><div><p className="portfolio-kicker">LEARNING</p><h2 className="ln-features-title" id="credentials-title">Certifications &amp; training.</h2></div>
    <p>A selection of completed courses and training in databases, cloud, web development, and networking. <a href={linkedIn} className="profile-link" target="_blank" rel="noopener noreferrer">See my LinkedIn profile ↗</a></p></div>
    <ul className="credential-grid" aria-label="Selected certifications and training">
      {credentials.map(([name,issuer,date],i)=><li className="profile-panel credential-card" key={name}><div className="profile-kicker-row"><span className="portfolio-kicker">{String(i+1).padStart(2,'0')}</span><time>{date}</time></div><h3>{name}</h3><p>{issuer}</p></li>)}
    </ul>
  </section>;
}
