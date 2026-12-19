import { login } from "../actions";

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <main className="shell">
      <section className="panel">
        <div className="brand"><div className="logo">A</div><div><strong>ADMIN PORTAL</strong><div className="muted" style={{fontSize:12}}>Private workspace</div></div></div>
        <h1>Welcome back</h1>
        <p className="muted">Sign in with your administrator credentials to continue.</p>
        {searchParams.error && <div className="error" role="alert">Incorrect email or password. Please try again.</div>}
        <form action={login}>
          <label className="field"><span>Administrator email</span><input name="email" type="email" autoComplete="username" placeholder="admin@example.com" required /></label>
          <label className="field"><span>Password</span><input name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required /></label>
          <button className="primary" type="submit">Sign in securely</button>
        </form>
        <div className="foot">Restricted area · Authorized administrators only</div>
      </section>
    </main>
  );
}
