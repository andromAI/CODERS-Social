import React, { useMemo, useState } from "react";
import "./App.css";

type Post = {
  id: number; name: string; handle: string; initials: string; role: string;
  time: string; text: string; tags: string[]; likes: number; comments: number;
  reposts: number; color: string; code?: string;
};

const starterPosts: Post[] = [
  { id: 1, name: "Maya Chen", handle: "mayacodes", initials: "MC", role: "Frontend Engineer", time: "18 min ago",
    text: "Finally shipped a tiny component library I've been working on. The best part? Making the boring details feel effortless. What small DX improvement made the biggest difference in your workflow lately?",
    tags: ["React", "DesignSystems", "DX"], likes: 128, comments: 24, reposts: 11, color: "violet",
    code: "const Button = ({ children, ...props }) => (\\n  <button className=\\"btn\\" {...props}>\\n    {children}\\n  </button>\\n);" },
  { id: 2, name: "Noah Williams", handle: "noahbuilds", initials: "NW", role: "Backend Developer", time: "42 min ago",
    text: "A reminder that readable code is a feature. Future-you is a real user, and future-you deserves a good experience.",
    tags: ["CleanCode", "Engineering"], likes: 86, comments: 13, reposts: 8, color: "blue" },
  { id: 3, name: "Sara Rahimi", handle: "sara.dev", initials: "SR", role: "Open-source Contributor", time: "1 hr ago",
    text: "Looking for contributors for a beginner-friendly open-source project. We're building a collection of practical accessibility patterns. Good first issues, kind reviews, and lots to learn.",
    tags: ["OpenSource", "Accessibility", "Community"], likes: 203, comments: 37, reposts: 29, color: "orange" }
];
const trends = [
  { tag: "BuildInPublic", posts: "2.4k posts" }, { tag: "TypeScript", posts: "1.8k posts" },
  { tag: "OpenSource", posts: "964 posts" }, { tag: "WebDev", posts: "812 posts" }
];
const people = [
  { initials: "AK", name: "Alex Kim", handle: "@alexbuilds", role: "Full-stack developer", color: "blue" },
  { initials: "LP", name: "Lina Park", handle: "@linapark", role: "Product designer", color: "orange" },
  { initials: "JM", name: "Jordan Miller", handle: "@jordancode", role: "DevOps engineer", color: "violet" }
];

function App() {
  const [posts, setPosts] = useState(starterPosts);
  const [draft, setDraft] = useState("");
  const [activeTab, setActiveTab] = useState("For you");
  const [activeNav, setActiveNav] = useState("Home");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  const [showComposer, setShowComposer] = useState(false);

  const visiblePosts = useMemo(() => {
    let result = [...posts];
    if (activeTab === "Following") result = result.filter(p => following.includes(p.handle) || p.id === 1);
    if (activeNav === "Bookmarks") result = result.filter(p => saved.includes(p.id));
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p => \`\${p.name} \${p.handle} \${p.text} \${p.tags.join(" ")}\`.toLowerCase().includes(q));
    }
    return result;
  }, [posts, activeTab, activeNav, search, following, saved]);

  const publish = () => {
    if (!draft.trim()) return;
    const newPost: Post = {
      id: Date.now(), name: "You", handle: "yourhandle", initials: "YO", role: "Developer",
      time: "Just now", text: draft.trim(),
      tags: (draft.match(/#[a-zA-Z0-9_]+/g) || []).map(t => t.slice(1)),
      likes: 0, comments: 0, reposts: 0, color: "green"
    };
    setPosts([newPost, ...posts]); setDraft(""); setShowComposer(false); setActiveNav("Home");
  };
  const toggle = (list: number[], setter: (v: number[]) => void, id: number) =>
    setter(list.includes(id) ? list.filter(x => x !== id) : [...list, id]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><span>&lt;/&gt;</span></div><span>CODERS<span className="brand-dash">·</span>SOCIAL</span></div>
        <div className="profile-mini"><div className="avatar avatar-green">YO</div><div className="profile-mini-copy"><strong>Your Profile</strong><span>@yourhandle</span></div><span className="online-dot" /></div>
        <nav className="main-nav">
          {[
            ["Home", "⌂"], ["Explore", "⌕"], ["Notifications", "♧"], ["Messages", "✉"], ["Bookmarks", "▣"], ["Communities", "◈"]
          ].map(([label, icon]) => (
            <button key={label} className={\`nav-item \${activeNav === label ? "active" : ""}\`} onClick={() => setActiveNav(label)}>
              <span className="nav-icon">{icon}</span><span>{label}</span>{label === "Notifications" && <i className="nav-count">3</i>}
            </button>
          ))}
        </nav>
        <button className="write-btn" onClick={() => setShowComposer(true)}><span>＋</span> Create post</button>
        <div className="sidebar-bottom">
          <div className="sidebar-promo"><div className="promo-icon">⌘</div><strong>Build together.</strong><p>Share what you're making and learn from the community.</p><button onClick={() => setActiveNav("Communities")}>Explore communities <span>↗</span></button></div>
          <button className="account-row"><div className="avatar avatar-green">YO</div><div><strong>Your Profile</strong><span>@yourhandle</span></div><span className="more">···</span></button>
        </div>
      </aside>

      <main className="main-column">
        <header className="topbar">
          <div><span className="eyebrow">YOUR DEVELOPER COMMUNITY</span><h1>{activeNav === "Home" ? "Home feed" : activeNav}</h1></div>
          <div className="top-actions"><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search coders, topics..." /></label><button className="icon-btn" aria-label="Notifications" onClick={() => setActiveNav("Notifications")}>♧<i /></button></div>
        </header>
        {activeNav === "Home" && <div className="feed-tabs"><button className={activeTab === "For you" ? "selected" : ""} onClick={() => setActiveTab("For you")}>For you</button><button className={activeTab === "Following" ? "selected" : ""} onClick={() => setActiveTab("Following")}>Following</button><span className="live-label"><i /> LIVE COMMUNITY</span></div>}
        {activeNav === "Home" && <section className="composer-card"><div className="avatar avatar-green">YO</div><div className="composer-content"><button className="composer-placeholder" onClick={() => setShowComposer(true)}>What are you building today?</button><div className="composer-bottom"><div className="composer-tools"><span>⌘ <small>Code</small></span><span>▧ <small>Media</small></span><span># <small>Topic</small></span></div><button className="post-btn" onClick={() => setShowComposer(true)}>Create post <span>↗</span></button></div></div></section>}
        {activeNav !== "Home" && <div className="section-intro"><div className="section-symbol">{activeNav === "Bookmarks" ? "▣" : activeNav === "Explore" ? "⌕" : "◈"}</div><div><h2>{activeNav}</h2><p>{activeNav === "Bookmarks" ? "Your saved posts, all in one place." : \`Discover what's happening in \${activeNav.toLowerCase()}.\`}</p></div></div>}
        <section className="feed-list">
          {visiblePosts.length === 0 ? <div className="empty-state"><div>⌕</div><h3>Nothing to see here yet</h3><p>Try another search or explore the community.</p><button onClick={() => {setSearch(""); setActiveNav("Home");}}>Back to home</button></div> : visiblePosts.map(post => (
            <article className="post-card" key={post.id}>
              <div className="post-avatar"><div className={\`avatar avatar-\${post.color}\`}>{post.initials}</div></div>
              <div className="post-body">
                <div className="post-heading"><div><strong>{post.name}</strong><span className="verified">✓</span><span className="handle">@{post.handle} · {post.time}</span><div className="role">{post.role}</div></div><button className="more-btn" aria-label="More options">···</button></div>
                <p className="post-text">{post.text}</p>
                {post.code && <pre className="code-snippet"><div className="code-top"><span><i /> <i /> <i /></span><small>Button.tsx</small><button onClick={() => navigator.clipboard?.writeText(post.code || "")}>Copy code</button></div><code>{post.code}</code></pre>}
                {post.tags.length > 0 && <div className="post-tags">{post.tags.map(tag => <button key={tag} onClick={() => setSearch(tag)}>#{tag}</button>)}</div>}
                <div className="post-actions">
                  <button className={liked.includes(post.id) ? "liked" : ""} onClick={() => {toggle(liked, setLiked, post.id); setPosts(posts.map(p => p.id === post.id ? {...p, likes: p.likes + (liked.includes(post.id) ? -1 : 1)} : p));}}><span>♡</span>{post.likes}</button>
                  <button onClick={() => setSearch(post.handle)}><span>▢</span>{post.comments}</button>
                  <button onClick={() => setSearch(post.tags[0] || post.handle)}><span>⟳</span>{post.reposts}</button>
                  <button className={\`save-action \${saved.includes(post.id) ? "is-saved" : ""}\`} onClick={() => toggle(saved, setSaved, post.id)}><span>{saved.includes(post.id) ? "▣" : "♧"}</span></button>
                  <button className="share-action" onClick={() => navigator.clipboard?.writeText(\`\${post.text} — CODERS·SOCIAL\`)}><span>↗</span></button>
                </div>
              </div>
            </article>
          ))}
        </section>
        <footer className="footer-note">Made for people who make things. <span>CODERS·SOCIAL © 2026</span></footer>
      </main>

      <aside className="right-column">
        <div className="right-header"><span>COMMUNITY PULSE</span><button>···</button></div>
        <section className="side-card trends-card"><div className="card-heading"><h3>Trending topics</h3><span className="spark">✳</span></div>{trends.map((t, i) => <button className="trend-row" key={t.tag} onClick={() => {setSearch(t.tag); setActiveNav("Home");}}><span className="trend-number">0{i + 1}</span><span><strong>#{t.tag}</strong><small>{t.posts}</small></span><b>↗</b></button>)}<button className="see-all" onClick={() => setActiveNav("Explore")}>Explore all topics <span>→</span></button></section>
        <section className="side-card people-card"><div className="card-heading"><h3>People to follow</h3><button onClick={() => setActiveNav("Explore")}>See all</button></div>{people.map(person => <div className="person-row" key={person.handle}><div className={\`avatar avatar-\${person.color}\`}>{person.initials}</div><div className="person-info"><strong>{person.name}</strong><span>{person.handle}</span><small>{person.role}</small></div><button className={\`follow-btn \${following.includes(person.handle) ? "following" : ""}\`} onClick={() => setFollowing(following.includes(person.handle) ? following.filter(x => x !== person.handle) : [...following, person.handle])}>{following.includes(person.handle) ? "Following" : "Follow"}</button></div>)}</section>
        <section className="side-card challenge-card"><div className="challenge-top"><span>WEEKLY CHALLENGE</span><span className="challenge-icon">⌘</span></div><h3>Ship something small.</h3><p>Build a tiny tool, share your process, and learn out loud.</p><div className="challenge-progress"><span style={{width: "68%"}} /></div><div className="challenge-meta"><span>68% community progress</span><strong>4 days left</strong></div><button onClick={() => setShowComposer(true)}>Join the challenge ↗</button></section>
        <div className="right-footer"><span>About</span><span>Guidelines</span><span>Privacy</span><span>Terms</span><p>© 2026 CODERS·SOCIAL</p></div>
      </aside>

      {showComposer && <div className="modal-backdrop" onClick={() => setShowComposer(false)}><div className="composer-modal" onClick={e => e.stopPropagation()}><div className="modal-heading"><div><span className="eyebrow">SHARE WITH THE COMMUNITY</span><h2>Create a post</h2></div><button onClick={() => setShowComposer(false)}>×</button></div><div className="modal-user"><div className="avatar avatar-green">YO</div><div><strong>Your Profile</strong><span>@yourhandle</span></div></div><textarea autoFocus value={draft} onChange={e => setDraft(e.target.value)} placeholder="Share an idea, a question, a win, or something you're building..." maxLength={1000} /><div className="modal-bottom"><span>{draft.length}/1000 · Be kind. Be curious. Build together.</span><button className="post-btn" disabled={!draft.trim()} onClick={publish}>Publish post ↗</button></div></div></div>}
    </div>
  );
}

export default App;
