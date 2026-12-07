import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Heart, Music2, VolumeX } from 'lucide-react'
import { Navigation } from './components/Navigation'
import { PhotoMuseum, MedicalReport, FunZone, PersonalLetter, GiftReveal } from './components/Sections'
import { friendData } from './data/friendData'
function MusicToggle() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      try {
        await audio.play()
        setPlaying(true)
      } catch (error) {
        console.error('Audio playback failed:', error)
        setPlaying(false)
      }
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/Coconut%20Kind%20of%20Love.mp3"
        loop
        preload="auto"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      <button
        className={`music-toggle ${playing ? 'music-on' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Turn off music' : 'Turn on music'}
      >
        {playing ? <Music2 size={15} /> : <VolumeX size={15} />}
        <span>Sound {playing ? 'on' : 'off'}</span>
        <i />
      </button>
    </>
  )
}

function Intro() {
  const reduceMotion = useReducedMotion()
  const ornaments = ['✳', '♡', '✦', '✧', '❀', '♡', '✴']
  return <section className="intro" id="intro">
    <div className="intro-grain" />
    <div className="intro-orbit orbit-a" /><div className="intro-orbit orbit-b" />
    {ornaments.map((mark, i) => <motion.span key={i} className={`float-mark float-mark-${i + 1}`} aria-hidden="true" animate={reduceMotion ? undefined : { y: [0, -12 - i % 3 * 4, 0], rotate: [0, i % 2 ? 8 : -8, 0] }} transition={{ duration: 3.5 + i * 0.31, repeat: Infinity, ease: 'easeInOut' }}>{mark}</motion.span>)}
    <div className="intro-content">
      <motion.span className="intro-kicker" initial={reduceMotion ? false : { opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}><i /> A LITTLE INTERNET CARE PACKAGE <i /></motion.span>
      <motion.div className="intro-title" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.25 }}>
        <p className="intro-shout">{friendData.intro[0]}</p><h1>{friendData.intro[1]}</h1>
      </motion.div>
      <motion.p className="intro-note" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>{friendData.introNote}</motion.p>
      <motion.a className="intro-button" href="#home" initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}>OPEN YOUR SURPRISE <span><ArrowDown size={17} /></span></motion.a>
      <div className="intro-bottom"><span>SCROLL FOR YOUR VERY IMPORTANT BRIEFING</span><span>01 — 06 <ArrowRight size={14} /></span></div>
    </div>
    <div className="intro-scribble" aria-hidden="true">made with<br /><em>too much</em><br />love <Heart size={15} fill="currentColor" /></div>
   <div className="intro-photo-card" aria-hidden="true">
  <div className="intro-photo-art">
    <img
      src="/images/1.png"
      alt="My favourite person"
      className="intro-bestie-image"
    />
    <small>BESTIE<br />ENERGY</small>
  </div>

  <p>filed under: favourite person</p>
  <b>♥</b>
</div>
  </section>
}

function Headquarters() {
  return <section id="home" className="section home-section"><div className="section-wrap">
    <div className="dashboard-top"><div><span className="eyebrow"><i /> Welcome back, {friendData.nickname}</span><h2>Your personal<br /><em>recovery headquarters.</em></h2><p>Because apparently, keeping you healthy is now a full-time responsibility.</p></div><div className="dashboard-stamp"><span>THE GET WELL SOON<br />DEPARTMENT</span><Heart size={25} fill="currentColor" /><small>EST. BEST FRIENDSHIP</small></div></div>
    <div className="dashboard-panel"><div className="dashboard-label"><span><i /> OFFICIAL-ISH STATUS BOARD</span><small>NO MEDICAL SCIENCE WAS USED HERE</small></div><div className="dashboard-progress"><div className="progress-copy"><span>GENERAL GOOD-VIBES LEVEL</span><b>looking up <span>↗</span></b></div><div className="progress-track"><i /></div><div className="progress-scale"><span>meh</span><span>excellent snacks & naps</span><span>legendary</span></div></div><div className="dashboard-note"><span>✳</span><p>Today's plan: be gentle with yourself. We'll handle the nonsense.</p></div></div>
    <div className="dashboard-next"><span>YOUR ITINERARY</span><a href="#photos">01 <span>The evidence folder</span><ArrowRight size={16} /></a><a href="#report">02 <span>Medical findings</span><ArrowRight size={16} /></a><a href="#fun">03 <span>Important assignments</span><ArrowRight size={16} /></a></div>
  </div></section>
}

function ClosingNote() {
  return <footer className="closing-note"><span>END OF TRANSMISSION</span><span>Made with love, a little concern & questionable medical credentials</span><a href="#intro" aria-label="Back to top"><ArrowDown size={15} /></a></footer>
}

export default function App() {
  useEffect(() => {
    const anchors = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
    const scroll = (event: MouseEvent) => {
      const anchor = (event.currentTarget as HTMLAnchorElement)
      const target = document.querySelector(anchor.getAttribute('href') || '')
      if (target) { event.preventDefault(); target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); history.replaceState(null, '', anchor.getAttribute('href')) }
    }
    anchors.forEach((a) => a.addEventListener('click', scroll))
    return () => anchors.forEach((a) => a.removeEventListener('click', scroll))
  }, [])
  return <><Navigation /><MusicToggle /><main><Intro /><Headquarters /><PhotoMuseum /><MedicalReport /><FunZone /><PersonalLetter /><GiftReveal /></main><ClosingNote /></>
}
