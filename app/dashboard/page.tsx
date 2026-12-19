import { logout } from "../actions";

export default function DashboardPage() {
  return (
    <main className="shell">
      <section className="dashboard">
        <header className="topbar">
          <div className="brand" style={{margin:0}}><div className="logo">A</div><div><strong>ADMIN PORTAL</strong><div className="muted" style={{fontSize:12}}>Control center</div></div></div>
          <form action={logout}><button className="logout" type="submit">Sign out ↗</button></form>
        </header>
        <div className="hero">
          <p style={{color:"#93b4ff",fontSize:12,fontWeight:700,letterSpacing:1.5}}>PRIVATE DASHBOARD</p>
          <h1>You’re signed in.</h1>
          <p className="muted">This page is protected by a server-verified administrator session. Only the configured admin account can access it.</p>
        </div>
        <div className="grid">
          <article className="tile"><strong>Protected</strong><span className="muted">Dashboard routes require a valid signed session.</span></article>
          <article className="tile"><strong>8 hours</strong><span className="muted">Administrator session lifetime.</span></article>
          <article className="tile"><strong>Private</strong><span className="muted">No public registration or visitor accounts.</span></article>
        </div>
        <p className="muted" style={{fontSize:12,marginTop:24}}>Demo dashboard · Add your own admin tools and content here.</p>
      </section>
    </main>
  );
}
