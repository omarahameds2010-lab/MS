// ============================================================
// Mostafa Yasser Fawzy — Portfolio content builder
// Reads the PRISTINE Venka template (keeps its SVG/head intact),
// swaps in Mostafa's complete profile, inserts the research hub
// + certificate gallery, and copies certificate images.
// Run: node build-profile.mjs
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_HTML = path.resolve(__dirname, "../_src_venka/VenkaTesanPortfolio-master/index.html");
const OUT_HTML = path.join(__dirname, "index.html");
const IMG_SRC_DIR = path.resolve(__dirname, "..");
const CERT_DIR = path.join(__dirname, "public", "certificates");

let html = fs.readFileSync(SRC_HTML, "utf8");

/* ---------------- Simple head / hero replacements ---------------- */

function replaceOnce(find, replacement, label) {
  if (!html.includes(find)) {
    console.warn(`⚠️  Pattern not found for [${label}]:\n   ${find.slice(0, 90)}...`);
    return;
  }
  html = html.replace(find, replacement);
  console.log(`✔ ${label}`);
}

replaceOnce("<title>Venka Tesan</title>", "<title>Mostafa Yasser Fawzy — Portfolio</title>", "title");
html = html.split("Venka.svg").join("mostafa.svg");
// Use a relative favicon so it also resolves on GitHub Pages sub-paths.
html = html.replace('href="/mostafa.svg"', 'href="./mostafa.svg"');
console.log("✔ favicon/logo references");

replaceOnce(
  '<div class="intro-text">Welcome to my Portfolio!</div>',
  '<div class="intro-text">Welcome to Mostafa’s World!</div>',
  "intro text"
);

replaceOnce(
  `<h1 class="hero-main-title">Venka Tesan</h1>
              <p class="hero-main-description"></p>`,
  `<h1 class="hero-main-title">Mostafa Yasser Fawzy</h1>
              <p class="hero-main-description">High School Student &nbsp;•&nbsp; Youth Ambassador &nbsp;•&nbsp; Research &amp; STEM Enthusiast &nbsp;•&nbsp; Aspiring Engineer &amp; Computer Scientist</p>
              <p class="mp-ar-hero" dir="rtl" lang="ar">مصطفى ياسر فوزي</p>`,
  "hero title"
);

replaceOnce(
  `<p class="hero-second-subheading first-sub">Venkatesan</p>
              <p class="hero-second-description second-sub">Portfolio</p>`,
  `<p class="hero-second-subheading first-sub">Mostafa Yasser</p>
              <p class="hero-second-description second-sub">Portfolio 2026</p>`,
  "hero sub"
);

/* ---------------- Section title swaps (keep the template design) ---------------- */

const titleSwaps = [
  ['<span class="section-title-text">About Me!</span>', '<span class="section-title-text">About</span>'],
  ['<span class="section-title-text blue-text">My Work!</span>', '<span class="section-title-text blue-text">Leadership</span>'],
  ['<span class="section-title-text green-text">My Skills!</span>', '<span class="section-title-text green-text">Research</span>'],
  ['<span class="section-title-text blue-text">Contact Me!</span>', '<span class="section-title-text blue-text">Awards</span>'],
  ['<span class="section-title-text">FINALLY!</span>', '<span class="section-title-text">Contact</span>'],
];
for (const [from, to] of titleSwaps) replaceOnce(from, to, "section title");

/* ---------------- Certificate image manifest ---------------- */

const IMAGES = [
  ["1796485505951.jpg", "syc-appreciation.jpg", "Certificate of Appreciation — SYC · “Are You Living… or Just Letting the Days Pass?”", "cert"],
  ["1796765015258.jpg", "sdi-bioinformatics.jpg", "SDI Certificate of Organization — “Bioinformatics: Bridging Biology and Data”", "cert"],
  ["1796977343314.jpg", "aldevere-prize.jpg", "ALDEVERE — The Research Question Prize · Certificate of Entry", "cert"],
  ["1797103558362.jpg", "syc-invest-yourself.jpg", "Certificate of Attendance — SYC / MIR · “Invest in Yourself”", "cert"],
  ["1797201257872.jpg", "oxford-leading-character.jpg", "Leading with Character — Oxford / Legatum · 30-Day Leadership Journey", "cert"],
  ["1797249138994.jpg", "scholarship-poster.jpg", "“How to Apply for University Scholarships” — Online Workshop Poster (21/12)", "moment"],
  ["1797422869406.jpg", "teded-future-forward.jpg", "TED-Ed Certificate of Completion — Future Forward · 15 Lessons", "cert"],
  ["1797441898044.jpg", "sdi-safety-health.jpg", "SDI Certificate of Organization — “Your First Step in Occupational Safety &amp; Health”", "cert"],
  ["1797496485953.jpg", "misr-library.jpg", "Youth Ambassadors at Misr Public Library", "moment"],
  ["1797540103784.jpg", "aberdeen-nutrition.jpg", "Nutrition &amp; Wellbeing — FutureLearn / University of Aberdeen · Score 98%", "cert"],
  ["1797760951082.jpg", "ioy-ambassador.jpg", "IOY Official Ambassador Card — International Organization of Youth · Term 2026–2027", "moment"],
  ["1798221027114.jpg", "menzies-mental-health.jpg", "Menzies MS Research Flagship — Mental Health &amp; Multiple Sclerosis Course", "cert"],
  ["1798231270070.jpg", "suneeti-governance-quiz.jpg", "Good Governance Day Global Quiz — Suneeti Initiatives · Certificate of Participation", "cert"],
  ["1798292628827.jpg", "romana-thanks.jpg", "A Thank-You Note — “Thanks for your help, Ya Eng”", "moment"],
  ["1798478255571.jpg", "beyond-borders-slides.jpg", "“Beyond Borders” Workshop Slides — Common Application Mistakes (EN / AR)", "moment"],
  ["1798535192645.jpg", "sdi-science-tablet.jpg", "SDI Certificate of Organization — “The Science Behind Every Tablet”", "cert"],
];

fs.mkdirSync(CERT_DIR, { recursive: true });
for (const [src, dest] of IMAGES) {
  const from = path.join(IMG_SRC_DIR, src);
  const to = path.join(CERT_DIR, dest);
  if (fs.existsSync(from)) {
    fs.copyFileSync(from, to);
    console.log(`🖼  copied ${dest}`);
  } else {
    console.warn(`⚠️  Missing image: ${from}`);
  }
}

const galleryCards = IMAGES.map(([, file, caption, cat], i) => `
            <button class="mp-cert" data-cat="${cat}" aria-label="Open certificate: ${caption.replace(/<[^>]+>/g, "")}">
              <span class="mp-cert-imgwrap">
                <span class="mp-cert-badge ${cat === "moment" ? "is-moment" : ""}">${cat === "moment" ? "Moment" : "Certificate"}</span>
                <img data-mp-src="certificates/${file}" alt="${caption.replace(/&amp;/g, "&")}" loading="lazy" decoding="async">
              </span>
              <figcaption>${caption}</figcaption>
            </button>`).join("\n");

/* ---------------- Section 1 — About ---------------- */

const section1 = `
            <h3 class="section-heading">Personal Profile</h3>
            <p class="section-text mp-lead">Mostafa Yasser Fawzy is an ambitious Egyptian high school student with a strong interest in <strong>Engineering, Computer Science, Artificial Intelligence, Scientific Research,</strong> and technology-driven innovation.</p>
            <p class="section-text">He is passionate about exploring interdisciplinary fields, contributing to youth-led initiatives, participating in academic opportunities, and using knowledge to create meaningful impact. Alongside his academic journey, he has developed experience in public relations, youth engagement, educational activities, content creation, opportunity management, and community volunteering.</p>
            <p class="section-text">His long-term academic ambition is to pursue <strong>Engineering and Computer Science</strong>, with a particular interest in programming, artificial intelligence, and technological innovation.</p>

            <div class="mp-card mp-card-accent-blue">
              <span class="mp-meta">Quick Profile</span>
              <ul class="mp-list">
                <li><strong>Al-Saidiya Secondary School</strong> — Second-Year Secondary Student, Egypt (Expected Graduation: 2028).</li>
                <li>Focused on STEM, Engineering, Architecture, Artificial Intelligence and Scientific Research.</li>
                <li>Official Ambassador, International Organization of Youth (IOY), 2026–2027.</li>
              </ul>
            </div>

            <div class="mp-btn-row">
              <a class="mp-btn mp-btn-gold" href="./Mostafa-Yasser-CV.pdf" download="Mostafa-Yasser-CV.pdf">⬇ Download CV (PDF)</a>
              <a class="mp-btn mp-btn-blue" target="_blank" rel="noopener" href="https://www.linkedin.com/in/mostafa-yasser-527a063b5">🔗 LinkedIn</a>
            </div>

            <div class="mp-stats">
              <div class="mp-stat"><b>45%</b><span>Scholarship — Immerse Education</span></div>
              <div class="mp-stat"><b>14th</b><span>Place — GAAC</span></div>
              <div class="mp-stat"><b>~80</b><span>Students Reached — Lumi</span></div>
              <div class="mp-stat"><b>98%</b><span>Score — Aberdeen / FutureLearn</span></div>
            </div>

            <h3 class="section-heading">Focus Areas</h3>
            <div class="mp-chips">
              <span class="mp-chip"><span class="mp-dot"></span>Engineering</span>
              <span class="mp-chip"><span class="mp-dot"></span>Computer Science</span>
              <span class="mp-chip"><span class="mp-dot"></span>Artificial Intelligence</span>
              <span class="mp-chip"><span class="mp-dot"></span>Scientific Research</span>
              <span class="mp-chip"><span class="mp-dot"></span>Youth Leadership</span>
              <span class="mp-chip"><span class="mp-dot"></span>Public Relations</span>
              <span class="mp-chip"><span class="mp-dot"></span>Content Creation</span>
              <span class="mp-chip"><span class="mp-dot"></span>Community Volunteering</span>
            </div>

            <h3 class="section-heading">Languages</h3>
            <div class="mp-card mp-card-accent-pink">
              <ul class="mp-list">
                <li><strong>Arabic</strong> — Native.</li>
                <li><strong>English</strong> — B2 (Upper-Intermediate).</li>
              </ul>
            </div>

            <h3 class="section-heading">Academic Goals</h3>
            <p class="section-text">To pursue higher education in Engineering and Computer Science, deepen knowledge in programming and artificial intelligence, participate in meaningful research opportunities, and develop technology-driven projects with practical applications.</p>
`;

/* ---------------- Section 2 — Leadership & Events ---------------- */

const section2 = `
            <h3 class="section-heading">Leadership, Volunteering &amp; Organizational Experience</h3>

            <div class="mp-card mp-card-accent-pink">
              <span class="mp-meta">XPanders · Company Ambassador · Oct 2026 – Present</span>
              <h4>Ambassador</h4>
              <ul class="mp-list">
                <li>Represents the organization in outreach and youth engagement initiatives.</li>
                <li>Supports communication and awareness of the initiative’s activities.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-blue">
              <span class="mp-meta">ReedyGen · Public Relations · Nov 2026 – Present</span>
              <h4>Public Relations</h4>
              <ul class="mp-list">
                <li>Manages external communications, public relations and professional correspondence.</li>
                <li>Coordinates with trainers and supports workshop organization.</li>
                <li>Participates in planning educational activities, including sustainability-related workshops.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-green">
              <span class="mp-meta">Noqta Bedaya · Jul 2026 – Present</span>
              <h4>Application &amp; Opportunities Management</h4>
              <ul class="mp-list">
                <li>Manages application operations and handles application-related processes.</li>
                <li>Researches, collects and publishes educational opportunities, scholarships and programs.</li>
                <li>Helps students discover relevant opportunities and access information.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-gold">
              <span class="mp-meta">Resala · Volunteer · Dec 2026 – Present</span>
              <h4>Community Volunteer</h4>
              <ul class="mp-list">
                <li>Contributes to community service and social-impact activities.</li>
                <li>Took part in a charitable clothing fair in a village in Giza, supporting families in need.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-blue">
              <span class="mp-meta">MYOB · Jul 2026 – Present</span>
              <h4>Ambassador &amp; Technology Team Member</h4>
              <ul class="mp-list">
                <li>Serves as an ambassador and contributes to the technology team’s activities.</li>
                <li>Received a certificate and recognition message from the initiative’s team.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-green">
              <span class="mp-meta">Science Discovery Initiative (SDI) · Organizer · Nov 2026 – Present</span>
              <h4>Scientific Sessions Organizer</h4>
              <ul class="mp-list">
                <li>Organizes scientific and research-focused sessions on bioinformatics, research skills and AI in healthcare.</li>
                <li>Contributes to preparing and reviewing scientific educational content.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-pink">
              <span class="mp-meta">TEDxMillennium · Research Committee · Sep 2026 – Present</span>
              <h4>Research Committee Member — 🏆 Best Member</h4>
              <ul class="mp-list">
                <li>Conducts research and content preparation for event programming.</li>
                <li>Recognized as the committee’s <strong>Best Member</strong>.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-blue">
              <span class="mp-meta">American Center Cairo (ACC) · Oct 2026 – Present</span>
              <h4>Member &amp; English Session Speaker</h4>
              <ul class="mp-list">
                <li>Participates in the ACC speaking club and delivered an English session.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-gold">
              <span class="mp-meta">Muthaqafun (Intellectuals Across the Arab World) · Oct – Dec 2026</span>
              <h4>Member → Deputy Secretary</h4>
              <ul class="mp-list">
                <li>Assists with administrative coordination; promoted to Deputy Secretary in December 2026.</li>
                <li>Presented at <strong>“The Crescent on the Banks of the Ganges”</strong>, a cultural seminar on Indian and Arab-Islamic civilizations.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-pink">
              <span class="mp-meta">Former Roles · 2026</span>
              <h4>GIYM &amp; Rise of Us</h4>
              <ul class="mp-list">
                <li><strong>GIYM</strong> — Public Relations Member (Aug 5–8, 2026; no longer affiliated).</li>
                <li><strong>Rise of Us</strong> — Research Committee Member (Jul 15 – Aug 4, 2026; no longer affiliated).</li>
              </ul>
            </div>

            <h3 class="section-heading">Conferences, Events &amp; International Engagement</h3>
            <div class="mp-timeline">
              <div class="mp-tl-item"><h4>International Youth Conference — IYC13</h4><p>Delegate.</p></div>
              <div class="mp-tl-item"><h4>International Youth Conference — IYC14</h4><p>Ambassador.</p></div>
              <div class="mp-tl-item"><h4>TEDx</h4><p>Participation in youth-oriented events and networking experiences.</p></div>
              <div class="mp-tl-item"><h4>2026 Fall Harvard Global Health &amp; Leadership Conference</h4><p>Harvard VISION: Global Health Society — attended and took part in the Case Study Competition.</p></div>
              <div class="mp-tl-item"><h4>Resala STEM Event by Masar</h4><p>Event participation.</p></div>
              <div class="mp-tl-item"><h4>Cairo University Faculty of Engineering Job Fair — TCCD Group Fair</h4><p>Participation.</p></div>
              <div class="mp-tl-item"><h4>The Crescent on the Banks of the Ganges</h4><p><strong>Speaker/Presenter</strong> at the cultural seminar on Indian and Arab-Islamic civilizations, organized by Muthaqafun.</p></div>
            </div>
            <p class="section-text">These experiences reflect an interest in international engagement, cultural exchange, networking, and learning beyond the traditional classroom environment.</p>
`;

/* ---------------- Section 3 — Research & Skills ---------------- */

const section3 = `
            <h3 class="section-heading">Scientific Research &amp; STEM Engagement</h3>
            <p class="section-text">Mostafa has demonstrated a strong interest in scientific research and interdisciplinary STEM fields through various educational programs and activities.</p>

            <div class="mp-card mp-card-accent-green">
              <span class="mp-meta">SDI — Science Discovery Initiative</span>
              <h4>Scientific Activities &amp; Content</h4>
              <ul class="mp-list">
                <li><strong>Bioinformatics: Bridging Biology and Data.</strong></li>
                <li><strong>Research Unlocked.</strong></li>
                <li><strong>Beyond Diagnosis: AI in Healthcare.</strong></li>
                <li><strong>DNA / RNA Nanotechnology.</strong></li>
                <li><strong>BIOFUELS.</strong></li>
              </ul>
              <p>He also contributed to preparing and reviewing scientific educational content, focusing on communicating complex concepts in an accessible and engaging way.</p>
            </div>

            <h3 class="section-heading">Research Interests</h3>
            <div class="mp-chips">
              <span class="mp-chip">AI in Healthcare</span>
              <span class="mp-chip">Bioinformatics &amp; Computational Biology</span>
              <span class="mp-chip">DNA &amp; RNA Nanotechnology</span>
              <span class="mp-chip">Renewable Energy &amp; Biofuels</span>
              <span class="mp-chip">Computer Engineering &amp; Efficiency</span>
              <span class="mp-chip">Research Methodology</span>
            </div>

            <h3 class="section-heading">Technology &amp; Engineering Education</h3>
            <div class="mp-card mp-card-accent-blue">
              <ul class="mp-list">
                <li><strong>FreeAcademy.ai</strong> — Completed Deep Learning with PyTorch: six lessons and a final examination.</li>
                <li><strong>OPSWAT</strong> — ICIP certificate.</li>
                <li><strong>Georgia Tech / Coursera</strong> — Engineering Mechanics.</li>
                <li><strong>NASA Space Apps Challenge</strong> — Galactic Problem Solver recognition.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-gold">
              <span class="mp-meta">Academic Project</span>
              <h4>Moore’s Law &amp; Server Energy Consumption</h4>
              <p>An academic project examining the relationship between processor development, computational efficiency, and the increasing demand for computing resources — exploring how technological progress in processors affects server electricity consumption.</p>
            </div>

            <h3 class="section-heading">Core Skills &amp; Competencies</h3>

            <div class="mp-card mp-card-accent-pink">
              <h4>Communication &amp; Public Relations</h4>
              <ul class="mp-list">
                <li>Professional communication &amp; correspondence.</li>
                <li>Public relations and outreach.</li>
                <li>Team collaboration &amp; youth engagement.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-blue">
              <h4>Research &amp; Critical Thinking</h4>
              <ul class="mp-list">
                <li>Scientific research and information gathering.</li>
                <li>Research-question development &amp; scientific content review.</li>
                <li>Analytical, critical and interdisciplinary thinking.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-green">
              <h4>Content Creation &amp; Education</h4>
              <ul class="mp-list">
                <li>Scientific writing &amp; academic content development.</li>
                <li>Educational communication &amp; simplifying complex concepts.</li>
                <li>Knowledge sharing.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-gold">
              <h4>Operations &amp; Organization</h4>
              <ul class="mp-list">
                <li>Application management &amp; educational opportunity publishing.</li>
                <li>Workshop coordination &amp; information organization.</li>
                <li>Task coordination.</li>
              </ul>
            </div>

            <div class="mp-card mp-card-accent-blue">
              <h4>Technology &amp; STEM Interests</h4>
              <div class="mp-chips" style="margin-bottom:4px">
                <span class="mp-chip">Programming &amp; CS</span>
                <span class="mp-chip">Python / PyTorch</span>
                <span class="mp-chip">Artificial Intelligence</span>
                <span class="mp-chip">Deep Learning</span>
                <span class="mp-chip">Computer Engineering</span>
                <span class="mp-chip">Archicad &amp; BIM</span>
                <span class="mp-chip">Cybersecurity Awareness</span>
                <span class="mp-chip">Bioinformatics</span>
                <span class="mp-chip">Energy Research</span>
              </div>
            </div>

            <p class="section-text" style="margin-top:18px">📚 The complete <strong>7-domain Research Skills &amp; Scientific Competencies</strong> framework is showcased in the Research Hub at the end of this journey — keep scrolling.</p>
`;

/* ---------------- Section 4 — Awards, Education, Workshop, Projects ---------------- */

const section4 = `
            <h3 class="section-heading">Academic Competitions &amp; Achievements</h3>

            <div class="mp-card mp-card-accent-gold">
              <span class="mp-meta">Immerse Education Essay Competition</span>
              <h4>45% Scholarship Recipient</h4>
              <p>Participated in the international academic essay competition and successfully received a <strong>45% scholarship</strong> through the competition.</p>
            </div>

            <div class="mp-card mp-card-accent-blue">
              <span class="mp-meta">GAAC — Global Astronomy &amp; Astrophysics Challenge</span>
              <h4>14th Place &amp; Finalist · Team Cosmic Vanguard</h4>
              <p>Achieved <strong>14th place</strong> and a Finalist Certificate with Team Cosmic Vanguard.</p>
            </div>

            <div class="mp-card mp-card-accent-pink">
              <span class="mp-meta">ALDEVERE</span>
              <h4>The Research Question Prize</h4>
              <p>Received a <strong>Certificate of Entry</strong> for the research essay <em>“Are We Seeing Reality or the Brain’s Interpretation of It?”</em></p>
            </div>

            <div class="mp-card mp-card-accent-green">
              <span class="mp-meta">NASA Space Apps Challenge</span>
              <h4>Galactic Problem Solver</h4>
              <p>Recognized as a <strong>Galactic Problem Solver</strong> for participation in the international challenge.</p>
            </div>

            <h3 class="section-heading">Leadership &amp; Personal Development Certificates</h3>
            <div class="mp-card mp-card-accent-blue">
              <ul class="mp-list">
                <li><strong>Leading with Character</strong> — Oxford / Legatum / Oxford Character Project; a 30-day leadership development journey.</li>
                <li><strong>Certificate of Appreciation</strong> — SYC, for the event “Are You Living… or Just Letting the Days Pass?”</li>
                <li><strong>Earth School</strong> — TED-Ed; and <strong>Future Forward</strong> — 15 TED-Ed lessons completed.</li>
                <li><strong>Nutrition and Wellbeing</strong> — FutureLearn / University of Aberdeen; completed with an overall score of <strong>98%</strong>.</li>
                <li><strong>Wa3y Camp (Khaleek Wa3y)</strong> — participation &amp; appreciation certificates; also a speaker for <em>Youth Help Youth</em> on Social Anxiety.</li>
                <li><strong>Presidential Program for Youth Leadership Qualification (JPLP)</strong> — National Training Academy (NTA); reached the preliminary stage of the online track.</li>
                <li><strong>Aspire Leaders Program 2027</strong> — eligibility application submitted and confirmation received.</li>
              </ul>
            </div>

            <h3 class="section-heading">Technical &amp; Research Certifications</h3>
            <div class="mp-card mp-card-accent-green">
              <ul class="mp-list">
                <li><strong>Graphisoft Certified Archicad BIM User</strong> — Graphisoft Learn (Building Information Modeling).</li>
                <li><strong>FALAk Space Academy</strong> — Mission Completions, Nodes 8.1–8.3: Know Your Rocket; Choose Your Mission; Your Payload Has Requirements.</li>
                <li><strong>MindBridge Research Achievement</strong> — Psychiatry / Depression Mechanisms.</li>
                <li><strong>SDI Certificates of Organization</strong> — Bioinformatics; Research Unlocked; Beyond Diagnosis: AI in Healthcare (plus additional SDI sessions).</li>
                <li><strong>OPSWAT ICIP</strong> · <strong>Deep Learning with PyTorch (FreeAcademy.ai)</strong> · <strong>Engineering Mechanics (Georgia Tech / Coursera)</strong> · <strong>NASA Galactic Problem Solver</strong>.</li>
              </ul>
              <p style="margin-top:10px">🏅 <strong>16 real certificates, cards and event moments</strong> are displayed in the Certificate Gallery at the end of the page — and his full <strong>CV (PDF)</strong> is available for download above and in the contact section.</p>
            </div>

            <h3 class="section-heading">Education &amp; Knowledge Sharing — Lumi Academy</h3>
            <div class="mp-card mp-card-accent-green">
              <span class="mp-meta">English Coach · Sep 2026 – Present</span>
              <p>Delivers English language instruction and educational support to approximately <strong>80 students</strong>, building their speaking, presentation and communication skills — developing strong experience in communicating knowledge and supporting student learning.</p>
            </div>

            <h3 class="section-heading">Scholarship Awareness Workshop</h3>
            <div class="mp-card mp-card-accent-pink">
              <span class="mp-meta">Created &amp; Delivered by Mostafa</span>
              <h4>“Beyond Borders: Your Roadmap to Scholarships and Global Opportunities”</h4>
              <p>He is actively interested in helping secondary-school students discover international educational opportunities. The workshop follows a four-stage framework:</p>
              <div class="mp-steps">
                <div class="mp-step"><span class="mp-step-num">1</span><h5>Discover</h5><p>Identify educational opportunities.</p></div>
                <div class="mp-step"><span class="mp-step-num">2</span><h5>Verify</h5><p>Check eligibility, requirements and official sources.</p></div>
                <div class="mp-step"><span class="mp-step-num">3</span><h5>Prepare</h5><p>Prepare application materials.</p></div>
                <div class="mp-step"><span class="mp-step-num">4</span><h5>Apply</h5><p>Navigate the application process.</p></div>
              </div>
              <p>The broader objective is to introduce students to scholarship applications, personal essays, and future academic opportunities.</p>
            </div>

            <h3 class="section-heading">Projects &amp; Innovation</h3>
            <div class="mp-card mp-card-accent-blue">
              <span class="mp-meta">NAFS — Technology-Driven Concept</span>
              <h4>Mental-Health Technology Platform</h4>
              <p>An envisioned digital product in the mental-health technology field, with an interest in developing:</p>
              <ul class="mp-list">
                <li>A comprehensive digital platform.</li>
                <li>User accounts and database infrastructure.</li>
                <li>An accessible user experience.</li>
                <li>A scalable and publishable website.</li>
              </ul>
            </div>
            <div class="mp-card mp-card-accent-gold">
              <span class="mp-meta">Research Project</span>
              <h4>Moore’s Law &amp; Server Energy</h4>
              <p>Examining how technological progress in processors affects server electricity consumption and computational efficiency.</p>
            </div>
`;

/* ---------------- Section 5 — Contact & Philosophy ---------------- */

const section5 = `
            <h3 class="section-heading">Get in Touch</h3>
            <p class="section-text">Mostafa is open to <strong>collaborations, research opportunities, youth initiatives, scholarships and technology projects</strong> — especially where AI, research and social impact meet.</p>

            <div class="mp-card mp-card-accent-green">
              <div class="mp-contact-line"><span class="mp-ic">✉️</span><a href="mailto:mostafayasser1241@gmail.com">mostafayasser1241@gmail.com</a></div>
              <div class="mp-contact-line"><span class="mp-ic">📱</span><a href="https://wa.me/201123751234" target="_blank" rel="noopener">+20 112 375 1234 (WhatsApp)</a></div>
              <div class="mp-contact-line"><span class="mp-ic">🔗</span><a href="https://www.linkedin.com/in/mostafa-yasser-527a063b5" target="_blank" rel="noopener">linkedin.com/in/mostafa-yasser-527a063b5</a></div>
              <div class="mp-contact-line"><span class="mp-ic">📍</span><span>Egypt</span></div>
            </div>

            <div class="mp-btn-row">
              <a class="mp-btn mp-btn-gold" href="./Mostafa-Yasser-CV.pdf" download="Mostafa-Yasser-CV.pdf">⬇ Download CV (PDF)</a>
              <a class="mp-btn mp-btn-blue" target="_blank" rel="noopener" href="https://www.linkedin.com/in/mostafa-yasser-527a063b5">🔗 LinkedIn</a>
              <a class="mp-btn mp-btn-green" href="https://wa.me/201123751234" target="_blank" rel="noopener">💬 WhatsApp</a>
            </div>
            <div class="mp-btn-row">
              <a class="mp-btn mp-btn-ghost" target="_blank" rel="noopener" href="mailto:mostafayasser1241@gmail.com">✉️ Email Mostafa</a>
              <a class="mp-btn mp-btn-ghost" target="_blank" rel="noopener" href="https://github.com/omarahameds2010-lab/MS">💻 Project Repository</a>
              <button class="mp-btn mp-btn-pink mp-jump-gallery" type="button">🏅 Certificates Gallery</button>
            </div>

            <h3 class="section-heading">Personal Philosophy</h3>
            <blockquote class="mp-quote">
              Learning should extend beyond the classroom. Every opportunity, research experience, challenge, and collaboration is a chance to build knowledge, develop character, and create meaningful impact.
              <footer>— Mostafa Yasser Fawzy</footer>
            </blockquote>

            <h3 class="section-heading">Languages</h3>
            <p class="section-text">Arabic — Native &nbsp;•&nbsp; English — B2 (Upper-Intermediate).</p>

            <div class="mp-btn-row" style="margin-top:26px">
              <button class="mp-btn mp-btn-ghost mp-jump-gallery" type="button">↓ Explore the Research Hub &amp; Certificates</button>
            </div>

            <div class="button-div credit" style="margin-top:34px"><h5>© Mostafa Yasser Fawzy — Crafted with pride by <a class="mp-credit-link" href="https://www.linkedin.com/in/omar-ase" target="_blank" rel="noopener">Omar</a> · <a class="mp-credit-link" href="https://github.com/omarahameds2010-lab" target="_blank" rel="noopener">GitHub</a></h5></div>
`;

/* ---------------- Hub — Research competencies + Gallery ---------------- */

const competencies = [
  ["Research Design & Methodology", [
    "Understanding different research approaches and methodologies.",
    "Developing research questions and identifying research problems.",
    "Formulating research objectives, hypotheses and assumptions.",
    "Understanding qualitative, quantitative and mixed-methods research.",
    "Structuring research projects and selecting appropriate methodologies.",
    "Understanding research ethics and academic integrity.",
  ]],
  ["Literature Review & Academic Research", [
    "Conducting literature searches using academic and scientific resources.",
    "Identifying, evaluating and comparing scholarly sources.",
    "Reviewing existing studies and identifying research gaps.",
    "Synthesizing information from multiple academic sources.",
    "Understanding the structure of academic papers and publications.",
    "Applying appropriate referencing and citation practices.",
  ]],
  ["Data Analysis & Interpretation", [
    "Understanding quantitative and qualitative data.",
    "Organizing and interpreting research findings.",
    "Developing analytical and evidence-based conclusions.",
    "Identifying patterns, relationships and inconsistencies in data.",
    "Understanding basic statistical concepts and their applications.",
    "Distinguishing correlation from causation.",
  ]],
  ["Scientific Writing & Research Communication", [
    "Developing research proposals and structured academic reports.",
    "Writing research questions, abstracts, introductions and conclusions.",
    "Presenting scientific arguments using evidence.",
    "Summarizing complex scientific literature.",
    "Communicating findings to academic and non-specialist audiences.",
    "Reviewing scientific content for clarity, accuracy and coherence.",
  ]],
  ["Critical Thinking & Scientific Reasoning", [
    "Evaluating the reliability and validity of scientific evidence.",
    "Identifying assumptions, limitations and potential sources of bias.",
    "Comparing competing scientific explanations.",
    "Assessing the strength of research conclusions.",
    "Distinguishing established findings from hypotheses and interpretations.",
    "Applying logical reasoning and evidence-based problem-solving.",
  ]],
  ["Interdisciplinary & Applied Research", [
    "Computer Science and Artificial Intelligence Research.",
    "Engineering and Computational Research.",
    "Bioinformatics and Computational Biology.",
    "Biotechnology and Molecular Sciences.",
    "Healthcare and Medical Technology Research.",
    "Renewable Energy and Environmental Research.",
    "Educational and Social Research.",
  ]],
  ["Research Ethics & Academic Integrity", [
    "Understanding responsible research practices.",
    "Recognizing plagiarism and the importance of originality.",
    "Evaluating research limitations and methodological constraints.",
    "Understanding responsible data interpretation.",
    "Maintaining transparency and accuracy in academic communication.",
  ]],
];

const compCards = competencies.map(([title, items], i) => `
              <article class="mp-comp">
                <span class="mp-comp-num">${String(i + 1).padStart(2, "0")}</span>
                <h4>${title}</h4>
                <ul>${items.map((it) => `<li>${it}</li>`).join("")}</ul>
              </article>`).join("\n");

const HUB = `
        <!-- ===================== MOSTAFA CONTENT HUB ===================== -->
        <section class="mp-hub" id="mp-gallery">
          <div class="mp-hub-inner">

            <div class="mp-hub-head">
              <span class="mp-hub-kicker">Research Hub &amp; Certificate Gallery</span>
              <h2 class="mp-hub-title">The Full Story Behind the Journey</h2>
              <p class="mp-hub-sub">A complete map of Mostafa’s research competencies, plus the real certificates, ambassador cards and workshop moments collected along the way. Click any certificate to view it full-size.</p>
            </div>

            <div class="mp-hub-section">
              <h3 class="mp-hub-title">Research Skills &amp; Scientific Competencies</h3>
              <p class="mp-hub-sub">A strong interest in scientific research and interdisciplinary investigation — spanning research methodology, literature review, data analysis, scientific writing, critical reasoning, applied fields and research ethics.</p>
              <div class="mp-comp-grid">
${compCards}
              </div>
              <div class="mp-goal-banner">
                🎯 <strong>Overall goal:</strong> to strengthen the ability to investigate complex questions, evaluate scientific evidence, develop structured research projects, and contribute to meaningful academic and technological research.
              </div>
            </div>

            <div class="mp-hub-section">
              <h3 class="mp-hub-title" style="text-align:center">Certificates &amp; Moments Gallery</h3>
              <p class="mp-hub-sub" style="text-align:center">Real documents and memories — from Oxford character development and TED-Ed to SDI scientific organization, NASA, IOY ambassadorship and the “Beyond Borders” workshop.</p>

              <div class="mp-filters" id="mpFilters">
                <button class="mp-filter-btn is-active" data-filter="all" type="button">All · 16</button>
                <button class="mp-filter-btn" data-filter="cert" type="button">Certificates · 11</button>
                <button class="mp-filter-btn" data-filter="moment" type="button">Moments · 5</button>
              </div>

              <div class="mp-gallery-grid" id="mpGalleryGrid">
${galleryCards}
              </div>
            </div>

            <footer class="mp-hub-footer">
              <div class="mp-footer-name">Mostafa Yasser Fawzy — مصطفى ياسر فوزي</div>
              <p>High School Student · Youth Ambassador · Research &amp; STEM Enthusiast · Aspiring Engineer &amp; Computer Scientist</p>
              <p>“Learning should extend beyond the classroom.”</p>
              <p>Designed &amp; built with <span class="mp-heart">♥</span> as a surprise by
                <a class="mp-credit-link" href="https://www.linkedin.com/in/omar-ase" target="_blank" rel="noopener"><strong>Omar</strong></a>
                &nbsp;•&nbsp;
                <a class="mp-credit-link" href="https://github.com/omarahameds2010-lab" target="_blank" rel="noopener">Omar’s GitHub</a>
                &nbsp;•&nbsp;
                <a class="mp-credit-link" href="https://github.com/omarahameds2010-lab/MS" target="_blank" rel="noopener">Project Source</a>
              </p>
              <p style="margin-top:10px">Like this website? It was designed and developed by <a class="mp-credit-link" href="https://www.linkedin.com/in/omar-ase" target="_blank" rel="noopener"><strong>Omar</strong></a> — open to freelance &amp; collaboration opportunities.</p>
              <p style="margin-top:14px;font-size:12px;opacity:.68;line-height:1.7">The 3D room experience is based on the open-source <a class="mp-credit-link" href="https://github.com/Venkatesan-M/VenkaTesanPortfolio" target="_blank" rel="noopener">Venka Tesan Portfolio</a> template by Venkatesan M; content architecture, sections, certificate gallery, CV &amp; contact flows, deployment and custom styling were designed and built by Omar for Mostafa.</p>
            </footer>

          </div>
        </section>
`;

/* ---------------- Replace the 5 detail wrappers ---------------- */

const sections = [section1, section2, section3, section4, section5];
let wrapperIndex = 0;

html = html.replace(
  /<div class="section-detail-wrapper">[\s\S]*?<\/div>\s*<\/section>/g,
  () => {
    const content = sections[wrapperIndex++];
    return `<div class="section-detail-wrapper">
${content}
          </div>
        </section>`;
  }
);

if (wrapperIndex !== 5) {
  console.error(`❌ Expected 5 section wrappers, replaced ${wrapperIndex}. Aborting write.`);
  process.exit(1);
}
console.log("✔ Replaced all 5 section content blocks");

/* ---------------- Insert hub after the final </section> ---------------- */

const lastSectionClose = html.lastIndexOf("</section>");
if (lastSectionClose === -1) {
  console.error("❌ Could not find insertion point for hub.");
  process.exit(1);
}
const insertAt = lastSectionClose + "</section>".length;
html = html.slice(0, insertAt) + "\n" + HUB + html.slice(insertAt);
console.log("✔ Inserted Research Hub + Gallery");

/* ---------------- Write output ---------------- */

fs.writeFileSync(OUT_HTML, html, "utf8");
console.log(`\n✅ index.html written (${(html.length / 1024).toFixed(1)} KB)`);
console.log("✅ Images copied to public/certificates/");
console.log("🎉 Build complete. Run: npm run dev");
