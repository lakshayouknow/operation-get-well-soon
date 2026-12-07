import { useEffect, useState, type ReactNode } from 'react'
import type { CSSProperties } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronRight, Heart, HeartPulse, LockKeyhole, Sparkles, X } from 'lucide-react'
import { friendData } from '../data/friendData'

function SectionTitle({ eyebrow, title, detail }: { eyebrow: string; title: ReactNode; detail: string }) {
  return <div className="section-title"><span className="eyebrow"><i />{eyebrow}</span><h2>{title}</h2><p>{detail}</p></div>
}

function PhotoCard({ photo, index, onClick }: { photo: typeof friendData.photos[number]; index: number; onClick: () => void }) {
  const [broken, setBroken] = useState(false)
  return <button className={`photo-card photo-card-${index + 1}`} onClick={onClick} aria-label={`Open photo ${index + 1}: ${photo.caption}`}>
    <div className={`photo-image ${broken ? 'photo-placeholder' : ''}`}>
      {!broken ? <img src={photo.src} alt={photo.caption} loading="lazy" onError={() => setBroken(true)} /> : <div className="placeholder-art"><span>{['✳', '♡', '☼', '✴', '❀'][index]}</span><small>{photo.note}</small></div>}
      <span className="photo-index">0{index + 1}</span>
    </div>
    <span className="photo-caption">{photo.caption}</span>
    <span className="photo-tape" aria-hidden="true" />
  </button>
}

export function PhotoMuseum() {
  const [active, setActive] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    if (active === null) return
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((n) => n === null ? 0 : (n + 1) % friendData.photos.length)
      if (event.key === 'ArrowLeft') setActive((n) => n === null ? 0 : (n - 1 + friendData.photos.length) % friendData.photos.length)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [active])
  const photo = active === null ? null : friendData.photos[active]
  return <section id="photos" className="section photos-section">
    <div className="section-wrap">
      <div className="gallery-intro"><SectionTitle eyebrow="The evidence folder" title={<>The <em>photo</em><br />museum</>} detail="A small collection of excellent reasons to hurry back to being your usual self." /><div className="gallery-side-note"><span>ARCHIVE NO. 001–005</span><p>Tap a photo<br />for a closer look <ArrowDown size={15} /></p></div></div>
      <div className="photo-grid">{friendData.photos.map((item, index) => <motion.div key={item.src} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.07 }}><PhotoCard photo={item} index={index} onClick={() => setActive(index)} /></motion.div>)}</div>
      <p className="gallery-footnote"><span>✳</span> Your actual photos go in <code>public/images/</code> — the captions live in one easy-to-edit file.</p>
    </div>
    <AnimatePresence>{photo && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
      <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close photo viewer"><X /></button>
      <button className="lightbox-arrow lightbox-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); setActive((active! - 1 + friendData.photos.length) % friendData.photos.length) }}><ArrowLeft /></button>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}><PhotoCard photo={photo} index={active!} onClick={() => {}} /><p>{photo.caption}</p></div>
      <button className="lightbox-arrow lightbox-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); setActive((active! + 1) % friendData.photos.length) }}><ArrowRight /></button>
    </motion.div>}</AnimatePresence>
  </section>
}

export function MedicalReport() {
  return <section id="report" className="section report-section"><div className="section-wrap report-layout">
    <div className="report-lead"><SectionTitle eyebrow="Strictly unofficial" title={<>A very serious<br /><em>medical report.</em></>} detail="Reviewed by the world’s least qualified, most concerned doctor." /><div className="doctor-stamp"><HeartPulse size={23} /><span>CARE DEPT.<br /><b>EST. BESTIE</b></span></div></div>
    <article className="medical-paper">
      <div className="paper-top"><span><LockKeyhole size={13} /> CONFIDENTIAL PATIENT REPORT</span><span>FILE NO. 001 / BFF</span></div>
      <div className="paper-patient"><div><small>PATIENT</small><h3>{friendData.report.patient}</h3></div><div><small>DOCTOR</small><h3>{friendData.report.doctor}</h3></div></div>
      <div className="observations"><small className="paper-label">MEDICAL OBSERVATIONS</small>{friendData.report.observations.map(([name, value], index) => <div className="observation" key={name}><span><i>0{index + 1}</i>{name}</span><b className={index === 1 ? 'critical' : ''}>{value}</b></div>)}</div>
      <div className="diagnosis"><small className="paper-label">THE VERY OFFICIAL DIAGNOSIS</small><p>“{friendData.report.diagnosis}”</p></div>
      <div className="prescription"><small className="paper-label">PRESCRIBED TREATMENT</small><ol>{friendData.report.treatment.map((t) => <li key={t}>{t}</li>)}</ol></div>
      <div className="paper-bottom"><span>✳ PLEASE NOTE: THIS IS FRIENDSHIP HUMOUR, NOT MEDICAL ADVICE.</span><span>Dr. L. <Heart size={13} fill="currentColor" /></span></div>
      <span className="paper-seal" aria-hidden="true">✓</span>
    </article>
  </div></section>
}

function CatchHearts() {
  const [playing, setPlaying] = useState(false)
  const [seconds, setSeconds] = useState(15)
  const [score, setScore] = useState(0)
  const [hearts, setHearts] = useState<{ id: number; left: number; glyph: string }[]>([])
  const end = !playing && seconds === 0
  useEffect(() => {
    if (!playing) return
    const clock = window.setInterval(() => setSeconds((s) => {
      if (s <= 1) { setPlaying(false); return 0 }
      return s - 1
    }), 1000)
    const fall = window.setInterval(() => setHearts((all) => [...all, { id: Date.now() + Math.random(), left: 6 + Math.random() * 86, glyph: ['♥', '♡', '✦'][Math.floor(Math.random() * 3)] }].slice(-14)), 470)
    return () => { window.clearInterval(clock); window.clearInterval(fall) }
  }, [playing])
  const start = () => { setScore(0); setSeconds(15); setHearts([]); setPlaying(true) }
  return <article className="game-card heart-game"><div className="game-topline"><span>GAME 01 / REFLEXES</span><Heart size={17} /></div><h3>Catch the <em>hearts.</em></h3><p>One thumb, fifteen seconds. Show us what you’ve got.</p>
    <div className={`heart-arena ${end ? 'heart-round-ended' : ''}`} aria-label="Catch falling hearts game"><div className="arena-stats"><span>♥ {score.toString().padStart(2, '0')}</span><span>{playing ? `00:${seconds.toString().padStart(2, '0')}` : end ? 'TIME!' : 'READY?'}</span></div>
      {!playing && <div className="arena-prompt"><span>{end ? 'Nice catching.' : 'Ready, bestie?'}</span><button onClick={start}>{end ? 'Play again' : 'Start game'} <ChevronRight size={14} /></button></div>}
      {playing && hearts.map((heart) => <button key={heart.id} className="falling-heart" style={{ left: `${heart.left}%` }} aria-label="Catch heart" onClick={() => { setScore((s) => s + 1); setHearts((list) => list.filter((h) => h.id !== heart.id)) }}>{heart.glyph}</button>)}
    </div><div className="game-footer"><span>Current best effort</span><b>{score} <small>hearts</small></b></div>
  </article>
}

function FriendshipQuiz() {
  const [question, setQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [done, setDone] = useState(false)
  const current = friendData.quiz[question]
  const choose = (index: number) => {
    if (picked !== null) return
    setPicked(index)
    if (index === current.answer) setScore((n) => n + 1)
    window.setTimeout(() => {
      if (question + 1 === friendData.quiz.length) setDone(true)
      else setQuestion((n) => n + 1)
      setPicked(null)
    }, 950)
  }
  const reset = () => { setQuestion(0); setScore(0); setPicked(null); setDone(false) }
  return <article className="game-card quiz-game"><div className="game-topline"><span>GAME 02 / FRIENDSHIP IQ</span><Sparkles size={17} /></div><h3>How well do you <em>know us?</em></h3>
    {done ? <div className="quiz-result"><span className="result-score">{score}<small>/{friendData.quiz.length}</small></span><p>{score === friendData.quiz.length ? 'Disturbingly good. We see you.' : score > 0 ? 'A respectable amount of bestie knowledge.' : 'We may need to schedule a friendship refresher.'}</p><button className="text-button" onClick={reset}>Take it again <ArrowRight size={15} /></button></div> : <>
      <div className="quiz-progress"><span>QUESTION 0{question + 1}</span><div><i style={{ width: `${((question + 1) / friendData.quiz.length) * 100}%` }} /></div></div>
      <p className="quiz-question">{current.question}</p><div className="quiz-choices">{current.choices.map((choice, i) => <button key={choice} onClick={() => choose(i)} disabled={picked !== null} className={picked === i ? (i === current.answer ? 'answer-correct' : 'answer-wrong') : picked !== null && i === current.answer ? 'answer-correct' : ''}><span>0{i + 1}</span>{choice}{picked === i && i === current.answer && <Check size={16} />}</button>)}</div>
    </>}
  </article>
}

function RecoveryMission() {
  const [checked, setChecked] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('ogs-recovery-tasks') || '[]') as number[] } catch { return [] }
  })
  useEffect(() => { localStorage.setItem('ogs-recovery-tasks', JSON.stringify(checked)) }, [checked])
  const toggle = (index: number) => setChecked((all) => all.includes(index) ? all.filter((n) => n !== index) : [...all, index])
  return <article className="game-card mission-game"><div className="game-topline"><span>GAME 03 / THE MISSION</span><Check size={17} /></div><h3>Five tiny acts of <em>self-care.</em></h3><p>Agent, your only assignment today. Progress saves automatically.</p><div className="mission-progress"><div className="mission-track"><i style={{ width: `${checked.length / friendData.tasks.length * 100}%` }} /></div><b>{checked.length}<small> / {friendData.tasks.length}</small></b></div>
    <div className="mission-list">{friendData.tasks.map((task, i) => <button key={task} onClick={() => toggle(i)} className={checked.includes(i) ? 'task-done' : ''}><span className="task-check">{checked.includes(i) && <Check size={13} />}</span><span>{task}</span><small>{checked.includes(i) ? 'DONE' : `0${i + 1}`}</small></button>)}</div>
  </article>
}

export function FunZone() {
  return <section id="fun" className="section fun-section"><div className="section-wrap"><div className="fun-heading"><SectionTitle eyebrow="A tiny distraction" title={<>Boredom is <em>cancelled.</em></>} detail="Three highly important assignments from the Get Well Soon department." /><span className="fun-doodle" aria-hidden="true">✳<small>have fun<br />out there</small></span></div><div className="games-grid"><CatchHearts /><FriendshipQuiz /><RecoveryMission /></div></div></section>
}

export function PersonalLetter() {
  const [open, setOpen] = useState(false)
  return <section id="letter" className="section letter-section"><div className="letter-orbit letter-orbit-one" /><div className="letter-orbit letter-orbit-two" /><div className="letter-wrap">
    <div className="letter-copy"><span className="eyebrow"><i />Something real, underneath the nonsense</span><h2>When the jokes<br />take a <em>breather.</em></h2><p>There’s one more thing I wanted to say. It’s in here, whenever you’re ready.</p><button className="letter-cta" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Fold the letter' : 'Open your letter'} <ArrowDown size={16} className={open ? 'arrow-rotate' : ''} /></button></div>
    <div className={`letter-scene ${open ? 'letter-open' : ''}`}><button className="envelope" onClick={() => setOpen(!open)} aria-label={open ? 'Close the letter' : 'Open the letter'}><div className="envelope-paper"><span className="letter-heart">♥</span><span>for you,<br />always</span></div><div className="envelope-back" /><div className="envelope-flap" /><div className="envelope-front" /><span className="envelope-seal">♥</span></button><div className="letter-shadow" /></div>
    {open && <div className="letter-paper" role="region" aria-label="A personal letter"><div className="letter-paper-top"><span>A NOTE FOR {friendData.nickname.toUpperCase()}</span><button onClick={() => setOpen(false)} aria-label="Close letter"><X size={17} /></button></div><div className="letter-body">{friendData.letter.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><span className="letter-signoff">with all my love <Heart size={15} fill="currentColor" /></span></div>}
  </div></section>
}

export function GiftReveal() {
  const [opened, setOpened] = useState(false)
  const [accepted, setAccepted] = useState(() => localStorage.getItem('ogs-promise') === 'true')
  const pieces = Array.from({ length: 22 }, (_, i) => i)
  const promise = () => { localStorage.setItem('ogs-promise', 'true'); setAccepted(true) }
  return <section id="surprise" className="section surprise-section"><div className="surprise-grain" /><div className="surprise-wrap"><span className="eyebrow eyebrow-light"><i />The grand finale</span><h2>One more little<br /><em>surprise.</em></h2><p>Some very official gift-wrapping was involved.</p>
    <div className={`gift-stage ${opened ? 'gift-opened' : ''}`}><button className="gift-box" onClick={() => setOpened(true)} aria-label="Open the surprise gift" aria-expanded={opened}><span className="gift-bow"><i /><b /></span><span className="gift-lid" /><span className="gift-body"><i className="gift-ribbon" /></span><span className="gift-spark gift-spark-a">✦</span><span className="gift-spark gift-spark-b">✧</span></button>
      <AnimatePresence>{opened && <div className="confetti-burst" aria-hidden="true">{pieces.map((i) => <motion.i key={i} initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }} animate={{ opacity: [0, 1, 1, 0], x: Math.cos(i / pieces.length * Math.PI * 2) * (90 + i % 4 * 23), y: Math.sin(i / pieces.length * Math.PI * 2) * (90 + i % 4 * 23), rotate: i * 61 }} transition={{ duration: 1.5, delay: (i % 5) * 0.035 }} style={{ '--confetti': ['#e7a5ba', '#efc77f', '#faf1e5', '#98afa1'][i % 4] } as CSSProperties} />)}</div>}</AnimatePresence>
    </div>
    <AnimatePresence>{opened ? <motion.div className="final-message" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}><span>{friendData.finalMessage[0]}</span><p>{friendData.finalMessage[1]}</p><h3>{friendData.finalMessage[2]}</h3><button className={`promise-button ${accepted ? 'promise-accepted' : ''}`} onClick={promise}>{accepted ? <><Check size={16} /> PROMISE SAVED — I’VE GOT THIS</> : <>I PROMISE TO TAKE CARE OF MYSELF <Heart size={15} fill="currentColor" /></>}</button>{accepted && <p className="promise-thanks">Promise noted. Your favourite doctor is very proud of you. ♥</p>}</motion.div> : <button className="gift-hint" onClick={() => setOpened(true)}>Tap to unwrap <ArrowDown size={15} /></button>}</AnimatePresence>
  </div><div className="surprise-footer"><span>MADE WITH AN UNREASONABLE AMOUNT OF LOVE</span><span>♥&nbsp; GET WELL SOON, {friendData.nickname.toUpperCase()}</span></div></section>
}
