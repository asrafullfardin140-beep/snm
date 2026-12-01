import Link from "next/link";
import { siteConfig } from "@/content/site";

/** Closing CTA band used across marketing pages. */
export function CtaBand({
  title = "Tell us what you're building.",
  body,
  showSecondary = true,
}: {
  title?: string;
  body?: string;
  showSecondary?: boolean;
}) {
  const copy =
    body ??
    `Send drawings, photos or a rough idea. We reply within ${siteConfig.replyWindow} with next steps and a budget range.`;

  return (
    <section className="s cta-band">
      <div className="w cta-band-in">
        <div className="cta-band-copy">
          <h2 className="d2">{title}</h2>
          <p className="p">{copy}</p>
        </div>
        <div className="cta-band-actions">
          <Link className="btn pulse" href="/quote">
            Get a Quote
          </Link>
          {showSecondary && (
            <Link className="cta-secondary" href="/projects">
              Browse projects
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
