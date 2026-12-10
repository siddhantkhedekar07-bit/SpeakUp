import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="page page--center">
      <form className="form-card" onSubmit={(e) => e.preventDefault()}>
        <h1>Take the stage</h1>
        <p className="form-card__sub">Create a free account to save your sessions.</p>
        <div className="form-field">
          <label htmlFor="name">Name</label>
          <input id="name" type="text" placeholder="Your name" />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="you@example.com" />
        </div>
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="••••••••" />
        </div>
        <button className="btn btn--amber" type="submit">Sign up</button>
        <p className="form-card__footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
}
