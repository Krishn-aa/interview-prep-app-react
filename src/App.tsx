import { useEffect } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { BookOpen, Braces, Dices, Home as HomeIcon, Layers, MessageSquare, Search, Settings as Cog, Star } from 'lucide-react';
import Home from './screens/Home';
import Cheatsheet from './screens/Cheatsheet';
import Practice from './screens/Practice';
import Weak from './screens/Weak';
import Library from './screens/Library';
import TopicPage from './screens/TopicPage';
import Notes from './screens/Notes';
import Settings from './screens/Settings';
import SearchPalette, { openSearch } from './screens/SearchPalette';
import { getAllCheatsheets, useAsync } from './lib/data';
import { useStore } from './lib/store';

const nav = [
  { to: '/', label: 'Home', icon: HomeIcon, match: (p: string) => p === '/' },
  { to: '/cheatsheet/js', label: 'Cheatsheet', icon: Layers, match: (p: string) => p.startsWith('/cheatsheet') },
  { to: '/practice', label: 'Practice', icon: Dices, match: (p: string) => p.startsWith('/practice') },
  { to: '/weak', label: 'Weak spots', icon: Star, match: (p: string) => p.startsWith('/weak') },
  { to: '/library', label: 'Deep dives', icon: BookOpen, match: (p: string) => p.startsWith('/library') || p.startsWith('/topic') },
  { to: '/comments', label: 'Comments', icon: MessageSquare, match: (p: string) => p.startsWith('/comments') },
  { to: '/settings', label: 'Settings', icon: Cog, match: (p: string) => p.startsWith('/settings') },
];
const bottom = [nav[0], nav[1], nav[2], nav[3], nav[4]];

export default function App() {
  const { pathname } = useLocation();
  const { weakCount } = useStore();
  const all = useAsync(getAllCheatsheets, []);
  const onCheat = pathname.startsWith('/cheatsheet');
  const track = pathname.split('/')[2] || 'js';
  const sections = onCheat ? all?.find(c => c.id === track)?.sections : undefined;

  useEffect(() => { if (!/\/cheatsheet\/.+\/.+/.test(pathname)) window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="shell">
      <aside className="side">
        <div className="brand"><span className="logo"><Braces size={20} /></span><div><b>Prep Notes</b><small>Interview cheatsheet</small></div></div>
        <button className="searchbtn" onClick={openSearch}><Search size={16} /> Search <kbd>Ctrl K</kbd></button>
        <nav>
          {nav.map(t => (
            <div key={t.to}>
              <NavLink to={t.to} className={t.match(pathname) ? 'nav active' : 'nav'}>
                <t.icon size={19} /><span>{t.label}</span>
                {t.to === '/weak' && weakCount > 0 && <em className="count">{weakCount}</em>}
              </NavLink>
              {t.to === '/cheatsheet/js' && sections && (
                <div className="toc">
                  {sections.map(s => <Link key={s.id} to={`/cheatsheet/${track}/${s.id}`}>{s.title}</Link>)}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="buildinfo" title={`Built ${__BUILD_DATE__}`}>
          v{__APP_VERSION__} · built {new Date(__BUILD_DATE__).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
        </div>
      </aside>
      <header className="topbar">
        <span className="logo sm"><Braces size={16} /></span><b>Prep Notes</b>
        <span className="grow" />
        <button className="nm" onClick={openSearch} aria-label="Search"><Search size={20} /></button>
        <Link className="nm" to="/comments" aria-label="Comments"><MessageSquare size={20} /></Link>
        <Link className="nm" to="/settings" aria-label="Settings"><Cog size={20} /></Link>
      </header>
      <main>
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cheatsheet" element={<Navigate to="/cheatsheet/js" replace />} />
            <Route path="/cheatsheet/:track" element={<Cheatsheet />} />
            <Route path="/cheatsheet/:track/:anchor" element={<Cheatsheet />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/weak" element={<Weak />} />
            <Route path="/library" element={<Library />} />
            <Route path="/topic/:id" element={<TopicPage />} />
            <Route path="/comments" element={<Notes />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
      </main>
      <nav className="bottom">
        {bottom.map(t => (
          <NavLink key={t.to} to={t.to} className={t.match(pathname) ? 'active' : ''}>
            <t.icon size={22} /><span>{t.label}</span>
            {t.to === '/weak' && weakCount > 0 && <em className="count">{weakCount}</em>}
          </NavLink>
        ))}
      </nav>
      <SearchPalette />
    </div>
  );
}
