import Link from "next/link";
import { getCopy, getPages, getProfile, getSocials } from "@/lib/content";
import { ReturnToLaunchpad } from "./ReturnToLaunchpad";
import { OffscreenPause } from "@/components/effects/OffscreenPause";

/** "Beyond orbit" footer with live build badge from Vercel env vars (see next.config.ts). */
export function Footer({ home = false }: { home?: boolean }) {
  const copy = getCopy();
  const profile = getProfile();
  const commit = (process.env.NEXT_PUBLIC_COMMIT_SHA ?? "local").slice(0, 7);
  const region = process.env.NEXT_PUBLIC_DEPLOY_REGION ?? "local";
  const built = process.env.NEXT_PUBLIC_BUILD_TIME ?? "";
  return (
    <footer className="site-footer shell" data-chrome>
      <OffscreenPause />
      <div className="footer-top">
        <p className="mono muted">{copy.footer.beyond}</p>
        <nav aria-label="Footer">
          <ul className="footer-links">
            {getPages().map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="link-u">
                  {p.label}
                </Link>
              </li>
            ))}
            {getSocials()
              .filter((s) => s.id !== "email")
              .map((s) => (
                <li key={s.id}>
                  <a href={s.href!} className="link-u" target="_blank" rel="noopener noreferrer me">
                    {s.label} ↗
                  </a>
                </li>
              ))}
          </ul>
        </nav>
        {home && <ReturnToLaunchpad label={copy.orbit.returnToLaunchpad} />}
      </div>
      <div className="footer-bottom">
        <p className="mono muted">
          © {built.slice(0, 4) || "2026"} {profile.name}. {copy.footer.rights}
        </p>
        <p className="build-badge mono" aria-label="Deployment information">
          <span className="beacon-dot is-live" aria-hidden="true" />
          <span>
            {copy.footer.region} {region}
          </span>
          <span>
            {copy.footer.commit} {commit}
          </span>
          {built && (
            <span>
              {copy.footer.build} <time dateTime={built}>{built.replace("T", " ").slice(0, 16)} UTC</time>
            </span>
          )}
        </p>
      </div>
    </footer>
  );
}
