import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <main className="container-x flex min-h-[100svh] flex-col items-start justify-center gap-8">
      <Logo />
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-mute">Error 404</p>
      <h1 className="font-wide text-5xl font-medium uppercase tracking-[-0.03em] md:text-7xl">Wrong turn.</h1>
      <p className="max-w-md text-silver">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link
        href="/"
        className="inline-flex h-14 items-center bg-pearl px-7 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-chrome"
      >
        Back to the studio
      </Link>
    </main>
  );
}
