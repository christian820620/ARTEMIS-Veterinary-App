import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brand } from "../components/Brand";
import { signIn } from "../services/auth";
export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const [show, setShow] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (signIn(fields.get("username"), fields.get("password"))) navigate("/dashboard", { replace: true });
    else setError(true);
  };

  return (
    <main className="login-shell">
      <section className="login-visual">
        <Brand light />
        <div className="login-message">
          <span className="eyebrow light">Care, beautifully coordinated</span>
          <h1>More time for the patients who matter.</h1>
          <p>One calm workspace for records, clinical notes, and patient visualization.</p>
        </div>
        <p className="login-quote">Willow Creek Animal Hospital · Clinical workspace</p>
      </section>
      <section className="login-form-wrap">
        <form className="login-form" onSubmit={submit}>
          <div className="mobile-brand"><Brand /></div>
          <span className="eyebrow">Welcome back</span>
          <h2>Sign in to ARTEMIS</h2>
          <p className="muted">Enter your practice account details to continue.</p>
          <label>
            <span>Username</span>
            <input name="username" autoComplete="username" required />
          </label>
          <label>
            <span>Password</span>
            <div className="password-field">
              <input aria-label="Password" autoComplete="current-password" name="password" type={show ? "text" : "password"} required />
              <button type="button" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
            </div>
          </label>
          {error && <p role="alert">Incorrect username or password.</p>}
          <button className="primary-button login-button" type="submit">Sign in</button>
          <p className="demo-hint">Demo username: <b>test</b> · Password: <b>test</b></p>
        </form>
        <p className="form-footer">Development only · Fictional records</p>
      </section>
    </main>
  );
}
