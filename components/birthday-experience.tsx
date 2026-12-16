'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Disc3, ExternalLink, Heart, RotateCcw, Sparkles } from 'lucide-react'

type Scene = 'countdown' | 'cake' | 'reveal' | 'world'

const films = [
  { title: 'BAREILLY KI BARFI', note: 'I hope you get your barfi', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-seftIwEfiIOCoDrof8HriqfCnca2jE.png', fallback: '/bareilly-ki-barfi-poster.png', alt: 'Bareilly Ki Barfi poster featuring three leads seated together', shape: 'portrait' },
  { title: 'LA LA LAND', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wfrCiCZR6DzUVR5RF2MAMzhSD2hrSh.png', fallback: '/la-la-land-poster.png', alt: 'La La Land soundtrack artwork with two dancers against a purple city skyline', shape: 'square' },
  { title: 'SEVEN', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7n5zhi5dp08rKJUGrW0x6jzF97jfu6.png', fallback: '/seven-poster.png', alt: 'Seven poster artwork showing two lead actors with the title in red', shape: 'square' },
  { title: 'DEADPOOL', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-G3fQGqRtcjmp2glrhpTIxiGhcp1dA4.webp', fallback: '/deadpool-poster.webp', alt: 'Deadpool in a red and black suit making a heart shape with his hands', shape: 'portrait' },
]

const artistGroups = [
  {
    region: 'INDIA',
    tone: 'sage',
    tracks: [
      { artist: 'KR$NA', title: 'Hola Amigo', href: 'https://open.spotify.com/search/Hola%20Amigo%20KR%24NA' },
      { artist: 'Sambata', title: 'Browse artist', href: 'https://open.spotify.com/search/Sambata' },
      { artist: 'Seedhe Maut', title: 'Namastute', href: 'https://open.spotify.com/search/Namastute%20Seedhe%20Maut' },
    ],
  },
  {
    region: 'OUTSIDE INDIA',
    tone: 'red',
    tracks: [
      { artist: 'Kendrick Lamar', title: 'Not Like Us', href: 'https://open.spotify.com/search/Not%20Like%20Us%20Kendrick%20Lamar' },
      { artist: 'Kanye West', title: 'Flashing Lights', href: 'https://open.spotify.com/search/Flashing%20Lights%20Kanye%20West' },
      { artist: 'J. Cole', title: 'No Role Modelz', href: 'https://open.spotify.com/search/No%20Role%20Modelz%20J%20Cole' },
      { artist: 'Eminem', title: 'Without Me', href: 'https://open.spotify.com/search/Without%20Me%20Eminem' },
    ],
  },
]

function Cake() {
  return (
    <div className="cake-scene" role="img" aria-label="A birthday cake with 25 candles">
      <div className="cake-glow" />
      <div className="cake-candles" aria-hidden="true">
        {Array.from({ length: 25 }, (_, index) => (
          <span className="candle" key={index} style={{ '--candle-index': index } as React.CSSProperties}>
            <i className="flame" />
          </span>
        ))}
      </div>
      <div className="cake-top"><span className="cake-piping" /></div>
      <div className="cake-body"><span className="cake-icing" /><span className="cake-drip drip-one" /><span className="cake-drip drip-two" /><span className="cake-drip drip-three" /></div>
      <div className="cake-plate" />
    </div>
  )
}

function BirthdaySections({ onReplay }: { onReplay: () => void }) {
  const [letterOpen, setLetterOpen] = useState(false)

  return (
    <main className="birthday-world">
      <nav className="world-nav" aria-label="Birthday sections">
        <a className="wordmark" href="#top">P. / 25</a>
        <div className="nav-links"><a href="#about">About Paarth</a><a href="#movies">Movies</a><a href="#music">Music</a><a href="#food">Food</a><a href="#letter">Letter</a></div>
        <button className="nav-replay" onClick={onReplay} aria-label="Replay birthday intro"><RotateCcw size={15} /> Replay</button>
      </nav>

      <header className="world-hero" id="top">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A VERY PAARTH DAY · THE BIG 25</span>
          <h1>Twenty-five.<br /><em>And all yours.</em></h1>
          <p>A quick introduction to the birthday boy: the things he loves, the people who matter, and one very personal letter.</p>
          <a className="text-link" href="#about">Meet the birthday boy <ArrowDown size={15} /></a>
        </div>
        <div className="hero-art">
          <img className="hero-photo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-b2zBdq9bTPW0W4pJTbK1FCK7Q6gnKQ.png" alt="Paarth wearing sunglasses in front of a music and anime collage" />
          <div className="hero-art-bottom"><span>ONE OF ONE</span><span>IT’S YOUR DAY</span></div>
        </div>
        <span className="hero-side-note">A FEATURE PRESENTATION — 2026</span>
      </header>

      <section className="chapter intro-chapter" id="about">
        <div className="chapter-heading"><span className="eyebrow">CHAPTER 01 / A QUICK INTRO</span><h2>The birthday boy,<br /><em>in a nutshell.</em></h2><p>Meeting Paarth for the first time? Here are a few things he loves—and the people who mean the most to him.</p></div>
        <div className="intro-grid">
          <article className="intro-card"><span className="intro-label">THE SWEET SPOT</span><strong>Ice cream</strong><p>Always room for one more scoop.</p></article>
          <article className="intro-card"><span className="intro-label">THE SIGNATURE REACTION</span><strong>“HUH?”</strong><p>One little word. A whole mood.</p></article>
          <article className="intro-card"><span className="intro-label">THE CHAOS CORNER</span><strong>Ragebaiting</strong><p>Keeping the group chat on its toes.</p></article>
          <article className="intro-card"><span className="intro-label">THE INNER CIRCLE</span><strong>His close friends</strong><p>His favourite people, always part of the story.</p></article>
        </div>
      </section>

      <section className="chapter movie-chapter" id="movies">
        <div className="chapter-heading"><span className="eyebrow">CHAPTER 02 / THE MOVIE UNIVERSE</span><h2>Life is a movie.<br /><em>You’re the main character.</em></h2><p>These are the favourites I know: La La Land, Seven, Deadpool and Bareilly Ki Barfi. I don&apos;t know the rest, so sorry if I missed any!</p></div>
        <div className="movie-grid">
          {films.map((film) => <article className={`movie-poster movie-poster-${film.shape}`} key={film.title}>
            <img className="movie-poster-image" src={film.src} alt={film.alt} loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = film.fallback }} />
            <span className="poster-kicker">PAARTH&apos;S MOVIE PICKS</span><div className="poster-bottom"><span className="poster-title">{film.title}</span>{film.note && <span className="poster-note">{film.note}</span>}</div>
          </article>)}
        </div>
        <span className="margin-note">THE PICKS I KNOW</span>
      </section>

      <section className="chapter music-chapter" id="music">
        <div className="music-copy"><span className="eyebrow">CHAPTER 03 / THE MUSIC ROOM</span><h2>Turn it up.<br /><em>Feel every word.</em></h2><p>From homegrown bars to global heavyweights, this is the soundtrack to your next trip around the sun.</p><span className="mixtape-label"><Disc3 size={17} /> PAARTH’S SIDE A · 25:00</span></div>
        <div className="track-list">
          {artistGroups.map((group) => <div className="artist-group" key={group.region}>
            <h3 className="artist-group-heading">{group.region}<span>{group.tracks.length} TRACKS</span></h3>
            {group.tracks.map((track) => <a className="track-row" key={track.artist} href={track.href} target="_blank" rel="noopener noreferrer" aria-label={`Search Spotify for ${track.artist}: ${track.title}`}>
              <span className={`album-art album-${group.tone}`}><span>{track.artist.slice(0, 2).toUpperCase()}</span></span>
              <span className="track-meta"><strong>{track.title}</strong><small>{track.artist}</small></span>
              <span className="play-control" aria-hidden="true"><ExternalLink size={16} /></span>
            </a>)}
          </div>)}
          <p className="track-footnote"><ExternalLink size={14} aria-hidden="true" /> Opens Spotify search in a new tab.</p>
        </div>
      </section>

      <section className="chapter food-chapter" id="food">
        <div className="food-gallery">
          <figure className="food-photo food-photo-brinjal"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-H9ZkuCSbVidiASSnDvrhVmZylFJEe2.png" alt="Golden masala-fried eggplant slices on a white plate" loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/masala-brinjal.png' }} /><figcaption>MASALA BRINJAL</figcaption></figure>
          <figure className="food-photo food-photo-chicken"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qWD6sYZe8ZU7G1GIA6ZTxt9ejl16Vg.png" alt="A basket of red fried chicken with coriander, onion, and lemon" loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/spiced-chicken.png' }} /><figcaption>SPICED CHICKEN</figcaption></figure>
          <figure className="food-photo food-photo-rassa"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fdKqmelpsMzANzkcGcNcyzjV17mkKY.png" alt="Kolhapuri pandhara rassa in a red-rimmed bowl" loading="lazy" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = '/pandhara-rassa.png' }} /><figcaption>KOLHAPURI PANDHARA RASSA</figcaption></figure>
        </div>
        <div className="food-copy"><span className="eyebrow">CHAPTER 04 / THE FOOD ZONE</span><h2>Good food.<br /><em>No bad days.</em></h2><p>A birthday rule worth keeping: more biryani, one more kebab, and absolutely no sharing the last bite.</p><div className="food-tags"><span>BIRYANI FIRST</span><span>KEBAB ALWAYS</span><span>EXTRA RAITA</span><span>ICE CREAM ALWAYS</span></div></div>
      </section>

      <section className="finale">
        <span className="eyebrow">THAT’S A WRAP</span><h2>Here’s to the<br /><em>next 25.</em></h2><p>Keep being entirely, unapologetically you. The world is better with you in it.</p>
        <button className="replay-button" onClick={onReplay}><RotateCcw size={16} /> RUN IT BACK</button>
        <div className="footer-bottom"><span>MADE FOR PAARTH, WITH LOVE</span><span>END CREDITS · 2026</span></div>
      </section>

      <section className="letter-chapter" id="letter">
        <div className="letter-heading"><span className="eyebrow">CHAPTER 05 / SOMETHING PERSONAL</span><h2>A little something<br /><em>for you...</em></h2><p>Some things are better said in a letter.</p></div>
        <button className={`envelope ${letterOpen ? 'envelope-open' : ''}`} onClick={() => setLetterOpen(!letterOpen)} aria-expanded={letterOpen} aria-label={letterOpen ? 'Close the birthday letter' : 'Open the birthday letter'}>
          <span className="envelope-paper"><strong>DEAR PAARTH,</strong><small>A little note for your 25th birthday.</small><span className="letter-signoff">With love, always.</span></span><span className="envelope-flap" /><span className="envelope-seal"><Heart size={19} fill="currentColor" /></span>
        </button>
        <span className="letter-hint">{letterOpen ? 'CLICK TO FOLD IT BACK' : 'TAP TO OPEN YOUR LETTER'}</span>
        {letterOpen && <article className="birthday-letter" aria-label="Birthday letter for Paarth">
          <h3>Dear Paarth,</h3>
          <p>Okay, 25 already. Damn. 😭</p>
          <p>We&apos;ve spent quite some time being friends, and honestly, you&apos;re a pretty cool person. Thank you for listening to all my rona-dhona, my endless bakbak, my random problems and all the unnecessary situations I somehow find myself in. Thank you for patiently listening and helping me figure things out, even when my problems make absolutely no sense.</p>
          <p>You&apos;ve genuinely been a good friend. And I don&apos;t think you realise how much your presence helped me, especially during the whole Tanishq phase. You helped me move on, get out of that headspace and see things differently. I&apos;ll always appreciate that.</p>
          <p>You&apos;re a genuinely good person, Paarth. You deserve the world, all the happiness, good opportunities, amazing experiences, great music, endless movies and obviously unlimited non-veg food.</p>
          <p>I know things are a little weird and complicated these days, and honestly, I don&apos;t want to comment on everything or get into unnecessary explanations. I&apos;ve reached a point where I just want to protect my peace, stay happy and live life peacefully. I don&apos;t want or need anything more than that.</p>
          <p>But that doesn&apos;t take away from the fact that I&apos;m grateful to have known you and shared all these conversations, laughs and random moments with you.</p>
          <p>I hope 25 is kind to you. Keep being the person you are, keep doing your thing and please never stop being cool (thoda annoying hona allowed hai).</p>
          <p><strong>Happy Birthday, Paarth. Have the best year ahead.</strong></p>
          <p>And please, birthday boy, go eat something good. You deserve it. ♡</p>
        </article>}
      </section>

    </main>
  )
}

export function BirthdayExperience() {
  const [scene, setScene] = useState<Scene>('countdown')
  const [age, setAge] = useState(1)
  const [blown, setBlown] = useState(false)

  useEffect(() => {
    if (scene !== 'countdown') return
    let current = 1
    const timer = window.setInterval(() => {
      current += 1
      if (current >= 25) {
        setAge(25)
        window.clearInterval(timer)
        window.setTimeout(() => setScene((currentScene) => currentScene === 'countdown' ? 'cake' : currentScene), 1050)
      } else setAge(current)
    }, 88)
    return () => window.clearInterval(timer)
  }, [scene])

  useEffect(() => {
    if (!blown) return
    const timer = window.setTimeout(() => setScene((currentScene) => currentScene === 'cake' ? 'reveal' : currentScene), 1300)
    return () => window.clearTimeout(timer)
  }, [blown])

  function replay() {
    setBlown(false)
    setAge(1)
    setScene('countdown')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="birthday-app">
      {scene === 'countdown' && <section className="countdown-screen" aria-label="Birthday countdown">
        <div className="countdown-grid" />
        <span className="countdown-label">A NEW CHAPTER BEGINS</span>
        <span className="sr-only" aria-live="polite">{age === 25 ? 'Paarth is now 25.' : ''}</span>
        <div className="age-number" aria-hidden="true" key={age}>{String(age).padStart(2, '0')}</div>
        <div className="countdown-bottom"><span>PAARTH’S STORY</span><span>CHAPTER 25</span></div>
        <span className="countdown-orbit orbit-one" /><span className="countdown-orbit orbit-two" />
      </section>}
      {scene === 'cake' && <section className={`cake-screen ${blown ? 'candles-blown' : ''}`}>
        <div className="cake-scene-grid" /><span className="eyebrow">A WISH, A WISH, A WISH</span><h1>25 looks good<br /><em>on you.</em></h1>
        <Cake />
        <p className="cake-prompt">Make a wish and blow the candles.</p>
        <button className="blow-button" onClick={() => setBlown(true)} disabled={blown}>{blown ? 'WISH SENT INTO THE UNIVERSE' : 'BLOW THE CANDLES'} <span>→</span></button>
        {blown && <div className="smoke-puffs" aria-hidden="true"><i /><i /><i /><i /><i /></div>}
      </section>}
      {scene === 'reveal' && <section className="reveal-screen">
        <div className="confetti-field" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ '--i': i } as React.CSSProperties} />)}</div>
        <span className="eyebrow"><Sparkles size={13} /> THE DAY IS YOURS <Sparkles size={13} /></span>
        <h1>HAPPY<br /><span>25TH</span><br /><em>BIRTHDAY, PAARTH!</em></h1>
        <p>One whole quarter-century of being one of one.<br />And the best is still unwritten.</p>
        <button className="enter-button" onClick={() => setScene('world')}>ENTER YOUR BIRTHDAY WORLD <ArrowRight size={16} /></button>
      </section>}
      {scene === 'world' && <BirthdaySections onReplay={replay} />}
    </div>
  )
}
