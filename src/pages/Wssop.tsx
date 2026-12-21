import { useState, type FormEvent } from "react";
import { unseal, type Sealed } from "../lib/decrypt";

const sealed = Object.values(
  import.meta.glob<Sealed>("../wssop.enc.json", { eager: true, import: "default" }),
)[0];

let unlocked: string | null = null;

export function Wssop() {
  const [html, setHtml] = useState(unlocked);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!sealed) {
    return (
      <section className="section">
        <h2>WSSOP</h2>
        <p className="lede">Coming soon.</p>
      </section>
    );
  }

  if (html !== null) {
    return (
      <section className="section">
        <h2>WSSOP</h2>
        <div className="unlocked" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      unlocked = await unseal(sealed!, password);
      setHtml(unlocked);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section">
      <h2>WSSOP</h2>
      <form className="unlock" onSubmit={submit}>
        <label htmlFor="wssop-password">This page is password protected.</label>
        <div className="unlock-row">
          <input
            id="wssop-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError(false);
            }}
          />
          <button type="submit" disabled={busy || password === ""}>
            {busy ? "Unlocking…" : "Unlock"}
          </button>
        </div>
        {error && <p className="unlock-error">That password didn't work.</p>}
      </form>
    </section>
  );
}
