import Link from "next/link";
import { SiteShell } from "@/components/site/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="section pt-32">
        <div className="container-px">
          <p className="label-mono">404</p>
          <h1 className="display mt-4 text-3xl md:text-4xl lg:text-5xl">Page introuvable.</h1>
          <p className="mt-4 max-w-md text-bone-muted">
            Cette page n&apos;existe pas.
          </p>
          <Link href="/" className="btn-crimson mt-8">
            Retour à l&apos;accueil
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
