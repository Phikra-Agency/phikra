import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-5 text-center">
      <p className="label-mono">404</p>
      <h1 className="display mt-4 text-4xl md:text-6xl">Page introuvable.</h1>
      <p className="mt-4 max-w-md text-bone-muted">
        Cette page n&apos;existe pas.
      </p>
      <Link href="/" className="btn-crimson mt-8">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
