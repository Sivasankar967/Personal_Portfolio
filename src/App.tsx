import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, ExternalLink, GitBranch, Github, Linkedin, Mail, Sparkles, Star } from 'lucide-react'
import './App.css'

const bootDesktop = [
  '> sivasankar.dev ~ %',
  '$ whoami',
  '  -> Siva Sankar, Frontend React Developer',
  '$ skills --list',
  '  -> React · Redux · Stripe BNPL · Gemini AI · Socket.IO',
  '$ status',
  '  -> OPEN TO WORK [OK]',
  '$ launch portfolio',
  '  ████████████████████ 100% - READY',
]

const bootMobile = ['> sivasankar.dev ~ %', '-> Siva Sankar, Frontend React Developer', '-> OPEN TO WORK [OK]']
const orbitTags = ['React.js', 'Stripe BNPL', 'AI / Gemini']
const codeLines = [
  'const developer = {',
  '',
  '  // - Frontend -',
  "  frontend: ['React.js', 'Next.js', 'JavaScript ES6+',",
  "             'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],",
  '',
  '  // - State Management -',
  "  state: ['Redux', 'React Hooks', 'Context API'],",
  '',
  '  // - AI & Real-time -',
  "  ai_realtime: ['Google Gemini API', 'Vercel AI SDK',",
  "                'Socket.IO', 'WebSockets'],",
  '',
  '  // - Payments -',
  "  payments: ['Stripe', 'Affirm', 'Klarna', 'Afterpay'],",
  '',
  '  // - Tools -',
  "  tools: ['Git', 'Vite', 'Webpack', 'Postman', 'Axios'],",
  '',
  '  // - Currently Learning -',
  "  learning: ['TypeScript', 'Jest', 'React Testing Library'],",
  '',
  '  openToWork: true,',
  '}',
]

const tooltipText: Record<string, string> = {
  'React.js': 'Reusable interfaces and component architecture.',
  TypeScript: 'Leaning deeper into type-safe UI systems.',
  Stripe: 'BNPL and checkout UX through Stripe.',
  'Socket.IO': 'Live chat and event-driven products.',
  'Google Gemini API': 'Streaming assistant interfaces and AI chat UX.',
}

const projects = [
  ['nova-ai-chat', 'Real-time AI streaming chat powered by Gemini 2.0 Flash', 'JavaScript', 47, 12, ['ai', 'gemini', 'streaming', 'react', 'express'], 'https://nova-ai-chat.vercel.app', '#a78bfa'],
  ['realtime-chat-app', 'Full-stack chat with JWT auth, Socket.IO, group rooms', 'JavaScript', 31, 8, ['socket.io', 'jwt', 'real-time', 'react'], 'https://realtime-chat-application-beta-snowy.vercel.app/login', '#38bdf8'],
  ['dag-pipeline-designer', 'Visual drag-and-drop workflow graph builder', 'TypeScript', 28, 6, ['react-flow', 'tailwind', 'visual-editor'], 'https://dag-pipeline-designer.vercel.app', '#f97316'],
  ['github-user-finder', 'GitHub profile explorer via REST API', 'JavaScript', null, null, ['github-api', 'search', 'react'], 'https://github-user-finder-h4dn.vercel.app/', '#39d353'],
  ['crypto-ui-dashboard', 'Cryptocurrency listing with search and pagination', 'JavaScript', null, null, ['dashboard', 'pagination', 'api'], 'https://ironic-smart-block-chain.vercel.app', '#38bdf8'],
  ['stripe-bnpl-system', 'Affirm · Klarna · Afterpay BNPL flows via Stripe API', 'JavaScript', 22, 4, ['stripe', 'payments', 'bnpl', 'affirm', 'klarna'], '', '#635bff'],
] as const

const heatmapMessages = [
  'feat: built Nova AI Chat with Gemini 2.0 Flash',
  'feat: launched DAG pipeline visual editor',
  'feat: designed Stripe BNPL checkout edge states',
  'refactor: tightened React component composition',
  'ui: refined crypto dashboard pagination',
]

const gitLog = [
  ['a9f3c21', 'feat: joined Gigame Info Tech', 'Jul 2023 - Oct 2025', ['Stripe BNPL (Affirm, Klarna, Afterpay)', 'Calendar scheduling system', 'Video FAQ and admin approval workflow', 'Reusable React component library', 'Email automation and HRMS modules']],
  ['4d82b10', 'feat: promoted to React Developer @ Azure', 'Jan 2023 - Jun 2023', ['Feature development', 'Bug fixes', 'Optimization']],
  ['1c0f77e', 'init: internship @ Azure Soft Tech', 'Jun 2022 - Dec 2022', ['Responsive UIs', 'REST API integration', 'Refactoring']],
] as const

const shards = [
  'polygon(0 0, 36% 0, 24% 44%, 0 58%)',
  'polygon(36% 0, 62% 0, 52% 40%, 24% 44%)',
  'polygon(62% 0, 100% 0, 100% 30%, 72% 44%, 52% 40%)',
  'polygon(0 58%, 24% 44%, 40% 72%, 12% 100%, 0 100%)',
  'polygon(24% 44%, 52% 40%, 48% 74%, 40% 72%)',
  'polygon(52% 40%, 72% 44%, 88% 78%, 48% 74%)',
  'polygon(72% 44%, 100% 30%, 100% 100%, 88% 78%)',
  'polygon(12% 100%, 40% 72%, 48% 74%, 38% 100%)',
  'polygon(38% 100%, 48% 74%, 88% 78%, 100% 100%)',
]

function typeLine(text: string, index: number, active: boolean) {
  const [shown, setShown] = useState('')
  useEffect(() => {
    if (!active) return
    let char = 0
    const start = window.setTimeout(() => {
      const timer = window.setInterval(() => {
        char += 1
        setShown(text.slice(0, char))
        if (char >= text.length) window.clearInterval(timer)
      }, 16)
    }, index * 380)
    return () => window.clearTimeout(start)
  }, [active, index, text])
  return shown
}

function TypedBoot({ text, index, active }: { text: string; index: number; active: boolean }) {
  return <div className="boot-line">{typeLine(text, index, active)}</div>
}

function useTyped(text: string, start: boolean, speed = 40) {
  const [shown, setShown] = useState(start ? '' : text)
  useEffect(() => {
    if (!start) return
    let index = 0
    setShown('')
    const timer = window.setInterval(() => {
      index += 1
      setShown(text.slice(0, index))
      if (index >= text.length) window.clearInterval(timer)
    }, speed)
    return () => window.clearInterval(timer)
  }, [speed, start, text])
  return shown
}

function useInView<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T | null>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true)
        observer.disconnect()
      }
    }, { threshold })
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])
  return { ref, seen }
}

function Heading({ label, title, color }: { label: string; title: string; color: string }) {
  const { ref, seen } = useInView<HTMLDivElement>(0.5)
  const typed = useTyped(title, seen, 32)
  return (
    <div ref={ref} className="section-heading">
      <span style={{ color }}>{label}</span>
      <h2>{typed}{seen && typed.length < title.length ? <i className="caret">_</i> : null}</h2>
    </div>
  )
}

function App() {
  const [mobile, setMobile] = useState(window.innerWidth < 768)
  const [stage, setStage] = useState<'boot' | 'shatter' | 'reveal'>('boot')
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false, click: false })
  const [tooltip, setTooltip] = useState<{ skill: string; x: number; y: number } | null>(null)
  const [heatMessage, setHeatMessage] = useState(heatmapMessages[0])
  const [egg, setEgg] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const subtitle = useTyped('Frontend React Developer', stage === 'reveal', 55)
  const about = useInView<HTMLDivElement>(0.35)
  const skills = useInView<HTMLDivElement>(0.2)
  const contactRef = useRef<HTMLElement | null>(null)
  const lastTyped = useRef('')

  useEffect(() => {
    const resize = () => setMobile(window.innerWidth < 768)
    const shatter = window.setTimeout(() => setStage('shatter'), 4000)
    const reveal = window.setTimeout(() => setStage('reveal'), 5500)
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      window.clearTimeout(shatter)
      window.clearTimeout(reveal)
    }
  }, [])

  useEffect(() => {
    const move = (event: MouseEvent) => setCursor((v) => ({ ...v, x: event.clientX, y: event.clientY }))
    const over = (event: Event) => {
      const target = event.target as HTMLElement | null
      setCursor((v) => ({ ...v, active: !!target?.closest('a,button,input,textarea') }))
    }
    const down = () => {
      setCursor((v) => ({ ...v, click: true }))
      window.setTimeout(() => setCursor((v) => ({ ...v, click: false })), 180)
    }
    const keydown = (event: KeyboardEvent) => {
      if (event.key.length !== 1 || event.metaKey || event.ctrlKey || event.altKey) return
      const updateSequence = (value: string) => {
        const next = `${value}${event.key.toLowerCase()}`.slice(-4)
        if (next === 'hire') {
          setEgg(true)
          window.setTimeout(() => setEgg(false), 3200)
          contactRef.current?.scrollIntoView({ behavior: 'smooth' })
          return ''
        }
        return next
      }
      lastTyped.current = updateSequence(lastTyped.current)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mousedown', down)
    window.addEventListener('keydown', keydown)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('keydown', keydown)
    }
  }, [])

  const stars = useMemo(() => Array.from({ length: 72 }, (_, i) => ({
    id: i, top: `${(i * 17) % 100}%`, left: `${(i * 13) % 100}%`, size: 1 + (i % 3), dur: 10 + (i % 5) * 3, layer: i % 3,
  })), [])

  const heat = useMemo(() => Array.from({ length: 42 }, (_, i) => ({
    id: i, level: i % 5, message: heatmapMessages[i % heatmapMessages.length],
  })), [])

  const stats = [
    ['2.9+', 'Years Experience'],
    ['10+', 'Projects Shipped'],
    ['3', 'BNPL Integrations'],
  ]

  return (
    <main className="app-shell">
      <motion.div className="progress" style={{ width: progress }} />
      <div className={`cursor ${cursor.active ? 'is-active' : ''} ${cursor.click ? 'is-click' : ''}`} style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}>{cursor.active ? '( > )' : '_'}</div>

      <div className="backdrop" aria-hidden="true">
        <div className="nebula nebula--green" />
        <div className="nebula nebula--orange" />
        <div className="nebula nebula--purple" />
        <div className="grid" />
        {stars.map((star) => <span key={star.id} className={`star star--${star.layer}`} style={{ top: star.top, left: star.left, width: star.size, height: star.size, animationDuration: `${star.dur}s` }} />)}
      </div>

      <AnimatePresence>{egg ? <motion.div className="egg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><div>$ hire</div><p>Smart choice. Let&apos;s talk.</p><b /></motion.div> : null}</AnimatePresence>

      <header className="nav">
        <a href="#hero" className="brand">S.S</a>
        <nav>{['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav>
      </header>

      <section id="hero" className="hero">
        <AnimatePresence mode="wait">
          {stage !== 'reveal' ? (
            <motion.div key="boot" className={`terminal ${mobile ? 'is-mobile' : ''}`} exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}>
              <div className="terminal__chrome"><span /><span /><span /></div>
              <div className="terminal__body">{(mobile ? bootMobile : bootDesktop).map((line, index) => <TypedBoot key={line} text={line} index={index} active={stage === 'boot'} />)}</div>
              {stage === 'shatter' ? <div className="shatter">{shards.map((clip, index) => <motion.span key={clip} className="shard" style={{ clipPath: clip } as CSSProperties} animate={mobile ? { opacity: [1, 0] } : { x: `${(index % 3 - 1) * 28}vw`, y: `${Math.floor(index / 3 - 1) * 22}vh`, rotate: (index - 4) * 8, opacity: [1, 0] }} transition={{ duration: mobile ? 0.7 : 1.15, ease: 'easeOut' }} />)}</div> : null}
            </motion.div>
          ) : (
            <motion.div key="hero" className="hero__content" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}>
              <span className="eyebrow">THE TERMINAL THAT BECAME A UNIVERSE</span>
              <h1>{'SIVA SANKAR'.split('').map((char, index) => <motion.span key={`${char}-${index}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}>{char === ' ' ? '\u00A0' : char}</motion.span>)}</h1>
              <p className="subtitle">{subtitle}{subtitle.length < 'Frontend React Developer'.length ? <i className="caret">_</i> : null}</p>
              <div className="orbits">{orbitTags.map((tag, index) => <motion.span key={tag} className={`orbit orbit--${index + 1}`} animate={{ rotate: [0, index % 2 ? -8 : 8, 0] }} transition={{ repeat: Infinity, duration: 11 + index * 2 }}>{tag}</motion.span>)}</div>
              <div className="hero__actions">
                <a href="#projects" className="button button--primary">View Projects <ArrowRight size={16} /></a>
                <a href="/SivaSankar_Frontend_React_Developer.pdf" className="button button--secondary" download>Download CV <Download size={16} /></a>
                <a href="#contact" className="button button--ghost">Let&apos;s Talk</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section id="about" className="section">
        <Heading label="ABOUT" title="From Madurai to product-grade interfaces." color="#39d353" />
        <div ref={about.ref} className="about">
          <div className="stats">{stats.map(([value, label], index) => <div key={label} className={`stat ${about.seen ? 'is-on' : ''}`} style={{ transitionDelay: `${index * 120}ms` }}><strong>{value}</strong><span>{label}</span></div>)}</div>
          <div className="copy">
            <p>Frontend Developer from Madurai, Tamil Nadu. I build AI streaming interfaces, real-time chat systems, and complex payment flows using React ecosystems.</p>
            <p>Currently deepening expertise in TypeScript and testing while staying anchored in practical UI delivery, performance, and clean component systems.</p>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <Heading label="SKILLS" title="An open config file with the stack inside." color="#38bdf8" />
        <div ref={skills.ref} className="code">
          <div className="code__tab">sivasankar.config.js</div>
          <div className="code__body">
            {codeLines.map((line, index) => (
              <div key={`${line}-${index}`} className={`code__line ${skills.seen ? 'is-on' : ''}`} style={{ transitionDelay: `${index * 70}ms` }}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{line.split(/('(?:[^']+)')/g).map((part, partIndex) => part.startsWith("'") ? <mark key={partIndex} onMouseEnter={(event) => setTooltip({ skill: part.slice(1, -1), x: event.clientX + 18, y: event.clientY + 18 })} onMouseLeave={() => setTooltip(null)}>{part}</mark> : <i key={partIndex} className={part.trim().startsWith('//') ? 'comment' : part.includes('const') || part.includes('true') ? 'keyword' : ''}>{part}</i>)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <Heading label="PROJECTS" title="GitHub-shaped stories with real product energy." color="#f97316" />
        <div className="heatmap">
          <div className="heatmap__copy"><span>Contribution Heatmap</span><p>{heatMessage}</p></div>
          <div className="heatmap__grid">{heat.map((cell) => <button key={cell.id} type="button" className={`heat heat--${cell.level}`} onMouseEnter={() => setHeatMessage(cell.message)} aria-label={cell.message} />)}</div>
        </div>
        <div className="project-grid">
          {projects.map(([name, desc, language, stars, forks, tags, href, color]) => (
            <motion.article key={name} className="project" whileHover={{ y: -8 }}>
              <div className="project__top">
                <div><h3>{name}</h3><p>{desc}</p></div>
                {href ? <a href={href} target="_blank" rel="noreferrer"><ExternalLink size={18} /></a> : null}
              </div>
              <div className="project__meta">
                <span><b style={{ background: color }} />{language}</span>
                {stars ? <span><Star size={14} />{stars}</span> : null}
                {forks ? <span><GitBranch size={14} />{forks}</span> : null}
                <span>Updated recently</span>
              </div>
              <div className="project__tags">{tags.map((tag) => <span key={tag}>[{tag}]</span>)}</div>
              <div className="project__diff"><small>git diff</small><span>+ shipped polished user-facing outcomes for {name}</span><span>+ focused on delivery, clarity, and interaction quality</span></div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <Heading label="EXPERIENCE" title="A git log timeline of shipped work." color="#39d353" />
        <div className="timeline">
          {gitLog.map(([hash, title, date, bullets], index) => (
            <article key={hash} className="commit">
              <div className="commit__title"><span>*</span><b>{hash}</b><strong>{title}</strong>{index === 0 ? <em>(HEAD -&gt; career)</em> : null}</div>
              <div className="commit__body"><p>| {date}</p>{bullets.map((bullet) => <p key={bullet}>| + {bullet}</p>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section dual">
        <div className="focus focus--ai"><Sparkles size={20} /><Heading label="AI SECTION" title="Streaming interfaces built for live conversation." color="#a78bfa" /><p>Designing chat products that feel responsive while models stream, recover, and branch in real time.</p></div>
        <div className="focus focus--pay"><Heading label="PAYMENTS" title="Stripe BNPL experience with checkout-grade clarity." color="#635bff" /><p>Affirm, Klarna, and Afterpay flows handled through Stripe with trust-building UI and conversion-aware details.</p><div className="pills">{['Stripe', 'Affirm', 'Klarna', 'Afterpay'].map((item) => <span key={item}>{item}</span>)}</div></div>
      </section>

      <section id="contact" ref={contactRef} className="section">
        <Heading label="CONTACT" title="Open a PR with Siva ->" color="#f0f6fc" />
        <div className="pr">
          <div className="pr__top"><div><span>Title</span><h3>Hire Siva Sankar as Frontend Developer</h3></div><strong>Ready to merge</strong></div>
          <div className="pr__flow"><span>your-company:main</span><ArrowRight size={16} /><span>sivasankar:available</span></div>
          <div className="form">
            <label><span>PR title</span><input type="text" placeholder="Hire Siva Sankar as Frontend Developer" /></label>
            <label><span>your branch</span><input type="email" placeholder="team@company.com" /></label>
            <label><span>describe your changes</span><textarea rows={5} placeholder="Share the role, team, and what you want to build together." /></label>
            <a className="button button--primary button--full" href="mailto:sankarsiva6464@outlook.com?subject=Hire%20Siva%20Sankar%20as%20Frontend%20Developer">Open Pull Request</a>
          </div>
          <div className="links">
            <a href="mailto:sankarsiva6464@outlook.com"><Mail size={16} />sankarsiva6464@outlook.com</a>
            <a href="https://linkedin.com/in/siva-sankar-297192208" target="_blank" rel="noreferrer"><Linkedin size={16} />linkedin.com/in/siva-sankar-297192208</a>
            <a href="https://sivasankar-portfolio-sigma.vercel.app" target="_blank" rel="noreferrer"><Github size={16} />sivasankar-portfolio-sigma.vercel.app</a>
          </div>
        </div>
      </section>

      <footer className="footer">Built in React + Vite with a terminal heart and a product engineer&apos;s eye for UI details.</footer>
      {tooltip ? <div className="tooltip" style={{ left: tooltip.x, top: tooltip.y }}>{tooltip.skill}<small>{tooltipText[tooltip.skill] ?? 'Strong working proficiency in this area.'}</small></div> : null}
    </main>
  )
}

export default App
