import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="page page--center">
      <form className="form-card" onSubmit={(e) => e.preventDefault()}>
        <h1>Welcome back</h1>
        <p className="form-card__sub">Log in to track your speaking progress.</p>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="••••••••" />
        </div>
        <button className="btn btn--amber" type="submit">Log in</button>
        <p className="form-card__footer">
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
