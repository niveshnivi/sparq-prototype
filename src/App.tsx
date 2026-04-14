import { useState } from 'react'
import './index.css'

type Screen = 'onboarding' | 'discover' | 'match' | 'conversations' | 'chat' | 'circle' | 'profile'

const CONFETTI = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 2}s`,
  dur: `${2 + Math.random() * 2}s`,
  color: ['#FF4B6E','#FFD700','#B44FFF','#00D4B4','#FF8C00','#FF6B9D','#00C2FF','#00E676'][i % 8],
  size: `${5 + Math.random() * 7}px`,
  shape: i % 3 === 0 ? '50%' : '3px',
}))

function StatusBar({ dark = false }) {
  const c = dark ? 'var(--ink)' : 'var(--ink)'
  return (
    <div className="status-bar">
      <span className="status-time" style={{ color: c }}>9:41</span>
      <div className="status-icons" style={{ color: c }}>
        <span>●●●</span><span style={{ fontSize: 11 }}>WiFi</span><span>🔋</span>
      </div>
    </div>
  )
}

function TabBar({ active, go }: { active: Screen; go: (s: Screen) => void }) {
  const tabs: { id: Screen; icon: string; label: string }[] = [
    { id: 'discover',      icon: '🔥', label: 'Discover' },
    { id: 'match',         icon: '❤️', label: 'Matches'  },
    { id: 'conversations', icon: '💬', label: 'Chats'    },
    { id: 'circle',        icon: '👥', label: 'Circle'   },
    { id: 'profile',       icon: '✨', label: 'Me'       },
  ]
  return (
    <div className="tab-bar">
      {tabs.map(t => (
        <div key={t.id} className={`tab-item${active === t.id ? ' active' : ''}`} onClick={() => go(t.id)}>
          <span className="tab-icon">{t.icon}</span>
          <span className="tab-label">{t.label}</span>
        </div>
      ))}
    </div>
  )
}

// ── ONBOARDING ────────────────────────────────────────────
function Onboarding({ go }: { go: (s: Screen) => void }) {
  return (
    <div className="screen onboard-screen fade">
      <div className="blob blob1" /><div className="blob blob2" /><div className="blob blob3" />
      <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="ob-badge">✦ New way to date ✦</div>
        <div className="ob-logo">Sparq</div>
        <span className="ob-flame">🔥</span>
        <p className="ob-tagline">
          <span>Personality first.</span> Photos after.<br />
          Bring your family. Make it real.
        </p>
        <div className="ob-actions">
          <button className="ob-btn primary" onClick={() => go('discover')}>✨ Find my Sparq</button>
          <div className="ob-divider">or</div>
          <button className="ob-btn apple">🍎 Continue with Apple</button>
          <button className="ob-btn ghost">📱 Use phone number</button>
        </div>
        <p className="ob-terms">By continuing you agree to our <a href="#">Terms</a> &amp; <a href="#">Privacy</a>. Must be 18+.</p>
      </div>
    </div>
  )
}

// ── DISCOVER ──────────────────────────────────────────────
const PROFILES = [
  {
    name: 'Priya', age: 26, dist: '1.2 mi',
    tags: ['adventurous', 'foodie', 'art', 'travel'],
    blocks: [
      { cls: 'music',   icon: '🎵', cat: 'Currently playing',   title: 'Arctic Monkeys — Do I Wanna Know?',  sub: 'On repeat since 2013. Not sorry.' },
      { cls: 'book',    icon: '📖', cat: 'Book that changed me', title: 'The Midnight Library',               sub: 'Matt Haig · made me rethink everything' },
      { cls: 'thought', icon: '💬', cat: 'My life motto',        title: '"Sunsets over plans. Every single time."', sub: '' },
    ]
  },
  {
    name: 'Anika', age: 24, dist: '3 mi',
    tags: ['creative', 'music', 'poetry', 'coffee'],
    blocks: [
      { cls: 'art',     icon: '🎨', cat: 'Something I made',    title: 'Painted this last Sunday',           sub: 'Still learning watercolors — slowly but surely' },
      { cls: 'music',   icon: '🎵', cat: 'Soul song',           title: 'Frank Ocean — Nights',               sub: 'This song is my entire personality honestly' },
      { cls: 'thought', icon: '💬', cat: 'Life in one line',    title: '"Coffee then chaos. Always in that order."', sub: '' },
    ]
  },
  {
    name: 'Meera', age: 27, dist: '0.8 mi',
    tags: ['yoga', 'books', 'chai', 'wanderlust'],
    blocks: [
      { cls: 'thought', icon: '✍️', cat: 'Big win recently',    title: 'Finished writing my first short story', sub: 'Only took 2am and three cups of chai ☕' },
      { cls: 'music',   icon: '🎵', cat: 'Writing soundtrack',  title: 'Hozier — Work Song',                 sub: 'Put this on and I become unstoppable' },
      { cls: 'book',    icon: '📖', cat: 'Top 3 book ever',     title: 'Pachinko — Min Jin Lee',             sub: 'No contest. Destroyed me in the best way.' },
    ]
  },
]

function Discover({ go }: { go: (s: Screen) => void }) {
  const [idx, setIdx] = useState(0)
  const p = PROFILES[idx % PROFILES.length]
  return (
    <div className="screen fade">
      <StatusBar />
      <div className="nav-bar">
        <div className="nav-logo">Sparq</div>
        <div className="nav-icons">
          <div className="nav-icon-btn">🔍</div>
          <div className="nav-icon-btn">⚡</div>
        </div>
      </div>
      <div className="discover-feed">
        <div className="cover-card">
          {/* identity header */}
          <div style={{ padding: '14px 16px 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid var(--border)' }}>
            <div>
              <div className="cover-name">{p.name}, {p.age}</div>
              <div className="vtags" style={{ marginBottom: 0, marginTop: 6 }}>
                {p.tags.map(t => <span key={t} className="vtag">#{t}</span>)}
              </div>
            </div>
            <span className="cover-dist">📍 {p.dist}</span>
          </div>

          {/* stacked content blocks */}
          <div className="cover-blocks">
            {p.blocks.map((b, i) => (
              <div key={i} className={`cblock ${b.cls}`}>
                <div className="cblock-inner">
                  <div className="cblock-bar" />
                  <div className="cblock-body">
                    <div className="cblock-cat">
                      <div className="cblock-cat-icon">{b.icon}</div>
                      <span className="cblock-cat-label">{b.cat}</span>
                    </div>
                    <div className="cblock-title">{b.title}</div>
                    {b.sub && <div className="cblock-sub">{b.sub}</div>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* action footer */}
          <div className="cover-foot" style={{ paddingTop: 10 }}>
            <button className="sparq-btn" onClick={() => go('match')}>🔥 Sparq them</button>
          </div>
        </div>
        <button className="pass-btn" onClick={() => setIdx(i => i + 1)}>Pass  ↓</button>
        <div style={{ height: 8 }} />
      </div>
      <TabBar active="discover" go={go} />
    </div>
  )
}

// ── MATCH ─────────────────────────────────────────────────
function Match({ go }: { go: (s: Screen) => void }) {
  return (
    <div className="screen fade">
      <div className="match-screen">
        <div className="m-blob1" /><div className="m-blob2" />
        {CONFETTI.map(c => (
          <div key={c.id} className="confetti-piece" style={{
            left: c.left, animationDelay: c.delay, animationDuration: c.dur,
            background: c.color, width: c.size, height: c.size, borderRadius: c.shape,
          }} />
        ))}
        <div className="match-badge">✦ It's a Match ✦</div>
        <div className="match-emoji">🔥</div>
        <div className="match-title">It's a Sparq!</div>
        <div className="match-sub">You and Priya liked each other 🌸</div>
        <div className="match-duo">
          <div className="match-card you">
            <div className="match-card-emoji">😊</div>
            <div className="match-card-name">You</div>
          </div>
          <div className="match-vs">⚡</div>
          <div className="match-card them">
            <div className="match-card-emoji">🌸</div>
            <div className="match-card-name">Priya</div>
          </div>
        </div>
        <div className="match-actions">
          <button className="m-btn p1" onClick={() => go('chat')}>💬 Send a Sparq</button>
          <button className="m-btn p2">📸 Unlock her photos</button>
          <button className="m-btn p2" onClick={() => go('circle')}>👥 Invite your Circle</button>
          <button className="m-btn p2" onClick={() => go('discover')}>Later →</button>
        </div>
      </div>
    </div>
  )
}

// ── CONVERSATIONS ─────────────────────────────────────────
function Conversations({ go }: { go: (s: Screen) => void }) {
  const newM = [
    { e: '🌸', n: 'Priya',  bg: 'linear-gradient(135deg,#FFE0EC,#FFDDE8)' },
    { e: '🎨', n: 'Anika',  bg: 'linear-gradient(135deg,#EAE0FF,#D8D0FF)' },
    { e: '✨', n: 'Meera',  bg: 'linear-gradient(135deg,#D6FFF5,#C0F5E8)' },
    { e: '🌺', n: 'Sana',   bg: 'linear-gradient(135deg,#FFF3D0,#FFE8A0)' },
  ]
  const convos = [
    { cls: 'a', e: '🌸', name: 'Priya',        preview: 'Omg yes tacos fix EVERYTHING 😂🌮', time: '2m',  unread: true  },
    { cls: 'c', e: '✨', name: 'Meera + Circle', preview: 'Mom: She sounds wonderful! 💛',   time: '1h',  unread: true  },
    { cls: 'b', e: '🎨', name: 'Anika',          preview: 'Okay we absolutely need to hang', time: '3h',  unread: false },
  ]
  return (
    <div className="screen convos-screen fade">
      <StatusBar />
      <div className="nav-bar">
        <div className="nav-logo">Sparq</div>
        <div className="nav-icons"><div className="nav-icon-btn">✏️</div></div>
      </div>
      <div className="scroll-area">
        <div className="section-lbl">New Matches</div>
        <div className="nm-row">
          {newM.map(m => (
            <div key={m.n} className="nm-item" onClick={() => go('chat')}>
              <div className="nm-av-wrap">
                <div className="nm-av" style={{ background: m.bg }}>{m.e}</div>
              </div>
              <span className="nm-name">{m.n}</span>
            </div>
          ))}
        </div>
        <div className="section-lbl">Messages</div>
        {convos.map(c => (
          <div key={c.name} className="conv-row" onClick={() => go('chat')}>
            <div className={`conv-av ${c.cls}`}>{c.e}</div>
            <div className="conv-info">
              <div className="conv-name">{c.name}</div>
              <div className="conv-prev">{c.preview}</div>
            </div>
            <div className="conv-meta">
              <span className="conv-time">{c.time}</span>
              {c.unread && <div className="unread">2</div>}
            </div>
          </div>
        ))}
      </div>
      <TabBar active="conversations" go={go} />
    </div>
  )
}

// ── CHAT ──────────────────────────────────────────────────
function Chat({ go }: { go: (s: Screen) => void }) {
  const [msg, setMsg] = useState('')
  const messages = [
    { id: 1, t: 'r', text: 'Your music taste is UNREAL 😭 Arctic Monkeys???', time: '2:14 PM' },
    { id: 2, t: 's', text: 'Finally someone who gets it!! They are everything', time: '2:15 PM' },
    { id: 3, t: 'r', text: 'And Midnight Library had me crying for like an hour 😭', time: '2:15 PM' },
    { id: 4, t: 's', text: 'SAME!! Nora just completely wrecked me lol', time: '2:16 PM' },
    { id: 5, t: 'r', text: 'Okay we have to talk about this in person. There\'s this amazing taco spot near me 🌮', time: '2:17 PM' },
    { id: 6, t: 's', text: 'Sunsets AND tacos? I am already on my way 😂🔥', time: '2:18 PM' },
  ]
  return (
    <div className="screen chat-screen fade">
      <StatusBar />
      <div className="chat-top">
        <span className="chat-back" onClick={() => go('conversations')}>‹</span>
        <div className="chat-av">🌸</div>
        <div className="chat-info">
          <div className="cname">Priya</div>
          <div className="cstatus">● Active now</div>
        </div>
        <div className="chat-act" onClick={() => go('circle')}>👥</div>
        <div className="chat-act">📸</div>
      </div>
      <div className="msgs-area">
        {messages.map(m => (
          <div key={m.id} className={`msg-wrap ${m.t}`}>
            <div className="bub">{m.text}</div>
            <div className="msg-time">{m.time}</div>
          </div>
        ))}
        <div className="typing-row">
          <div className="typing-bub">
            <div className="tdot" /><div className="tdot" /><div className="tdot" />
          </div>
        </div>
      </div>
      <div className="chat-bar">
        <input className="chat-inp" placeholder="Send a Sparq..." value={msg} onChange={e => setMsg(e.target.value)} />
        <button className="send-btn">↑</button>
      </div>
    </div>
  )
}

// ── CIRCLE ────────────────────────────────────────────────
function Circle({ go }: { go: (s: Screen) => void }) {
  return (
    <div className="screen circle-screen fade">
      <StatusBar />
      <div className="nav-bar">
        <span style={{ fontSize: 24, color: 'var(--coral)', cursor: 'pointer', fontWeight: 800 }} onClick={() => go('chat')}>‹</span>
        <div className="nav-logo" style={{ fontSize: 18 }}>Your Circle</div>
        <div style={{ fontSize: 12, color: 'var(--coral)', fontWeight: 800, cursor: 'pointer', background: '#FFE0EC', border: '2px solid rgba(255,75,110,0.25)', padding: '5px 12px', borderRadius: 20 }}>+ Invite</div>
      </div>
      <div className="scroll-area">
        <div className="circle-hero">
          <div className="circle-hero-icon">🫂</div>
          <div className="circle-hero-text">
            <div className="t1">Priya wants to meet your people</div>
            <div className="t2">Invite family or friends to connect with her privately — no awkwardness required</div>
          </div>
        </div>

        <div className="circle-slbl">Your Circle</div>
        <div className="circle-card">
          <div className="c-av mom">👩</div>
          <div className="c-info"><div className="c-name">Mom</div><div className="c-rel">Chatting with Priya right now 💬</div></div>
          <span className="pill ok">Connected ✓</span>
        </div>
        <div className="circle-card">
          <div className="c-av bff">🧑</div>
          <div className="c-info"><div className="c-name">Rohan · Best Friend</div><div className="c-rel">Invite sent, waiting to accept</div></div>
          <span className="pill wait">Pending ⏳</span>
        </div>

        <div className="circle-slbl" style={{ marginTop: 4 }}>Priya's Circle</div>
        <div className="circle-card">
          <div className="c-av sis">👧</div>
          <div className="c-info"><div className="c-name">Nisha · Priya's Sister</div><div className="c-rel">Wants to meet you 👋</div></div>
          <span className="pill ok">Connected ✓</span>
        </div>

        <button className="group-wait-btn">⏳ Waiting for Priya to agree to Group Chat...</button>
        <button className="group-open-btn">🎉 Open Group Conversation</button>
        <div style={{ height: 24 }} />
      </div>
      <TabBar active="circle" go={go} />
    </div>
  )
}

// ── PROFILE ───────────────────────────────────────────────
function Profile({ go }: { go: (s: Screen) => void }) {
  return (
    <div className="screen profile-screen fade">
      <StatusBar />
      <div className="nav-bar">
        <div className="nav-logo">Profile</div>
        <div className="nav-icons"><div className="nav-icon-btn">⚙️</div></div>
      </div>
      <div className="scroll-area">
        <div className="profile-banner">
          <div className="p-ring"><div className="p-ring-inner">😊</div></div>
          <div>
            <div className="p-nm">Nivesh, 28</div>
            <div className="p-badge">🔥 Active Dater</div>
          </div>
        </div>
        <div className="p-stats">
          <div className="pst"><span className="pst-n">12</span><span className="pst-l">Likes</span></div>
          <div className="pst"><span className="pst-n">4</span><span className="pst-l">Matches</span></div>
          <div className="pst"><span className="pst-n">3</span><span className="pst-l">Circle</span></div>
        </div>
        <div className="p-cover">
          <div className="p-cover-title">Your Cover</div>
          <div className="p-cover-row"><div className="p-icon m">🎵</div><span className="p-icon-txt">Kendrick Lamar — PRIDE. · My Sunday morning song</span></div>
          <div className="p-cover-row"><div className="p-icon q">💬</div><span className="p-icon-txt">"Build things. Break things. Repeat."</span></div>
        </div>
        {[
          { icon: '📸', label: 'Edit Photos' },
          { icon: '🏷️', label: 'Vibe Tags' },
          { icon: '🔄', label: 'Dating Mode: Active' },
          { icon: '🔒', label: 'Privacy Controls' },
          { icon: '🔔', label: 'Notifications' },
        ].map(r => (
          <div key={r.label} className="p-row">
            <span className="p-row-l">{r.icon} {r.label}</span>
            <span className="p-row-r">›</span>
          </div>
        ))}
        <div style={{ height: 16 }} />
      </div>
      <TabBar active="profile" go={go} />
    </div>
  )
}

// ── ROOT ──────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<Screen>('onboarding')
  const screens: { id: Screen; label: string }[] = [
    { id: 'onboarding', label: '🏠' }, { id: 'discover', label: '🔥' },
    { id: 'match', label: '❤️' }, { id: 'conversations', label: '💬' },
    { id: 'chat', label: '✉️' }, { id: 'circle', label: '👥' }, { id: 'profile', label: '✨' },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: 11, letterSpacing: 3, color: 'rgba(0,0,0,0.3)', textTransform: 'uppercase' }}>
        Sparq · Interactive Prototype
      </div>
      <div className="phone-shell">
        {screen === 'onboarding'    && <Onboarding go={setScreen} />}
        {screen === 'discover'      && <Discover   go={setScreen} />}
        {screen === 'match'         && <Match      go={setScreen} />}
        {screen === 'conversations' && <Conversations go={setScreen} />}
        {screen === 'chat'          && <Chat       go={setScreen} />}
        {screen === 'circle'        && <Circle     go={setScreen} />}
        {screen === 'profile'       && <Profile    go={setScreen} />}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {screens.map(s => (
          <button key={s.id} onClick={() => setScreen(s.id)} style={{
            background: screen === s.id ? '#FF4B6E' : 'rgba(255,255,255,0.8)',
            border: screen === s.id ? '2px solid #FF4B6E' : '2px solid rgba(0,0,0,0.1)',
            borderRadius: 12, padding: '7px 13px', color: screen === s.id ? '#fff' : '#555',
            fontSize: 16, cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}