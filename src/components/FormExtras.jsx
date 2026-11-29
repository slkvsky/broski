import { Link } from "react-router-dom";
import { HONEYPOT_NAME } from "../lib/sendRequest.js";

// Invisible to people (off-screen, skipped by keyboard and screen readers),
// but naive bots fill in every input they find. A filled-in value makes the
// API drop the request silently.
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function PrivacyNotice({ className = "" }) {
  return (
    <p className={`text-xs leading-relaxed text-ink-soft ${className}`}>
      Mit dem Absenden werden deine Angaben zur Bearbeitung der Anfrage verarbeitet. Mehr dazu in der{" "}
      <Link to="/datenschutz" className="underline underline-offset-2 transition-colors duration-150 hover:text-ink">
        Datenschutzerklärung
      </Link>
      .
    </p>
  );
}
