import Link from "next/link";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-glow">
          404
        </p>
        <h1 className="mt-5 font-display text-4xl font-bold md:text-5xl">
          Den sidan finns inte.
        </h1>
        <p className="mt-4 text-lg text-muted">
          That page doesn&apos;t exist. But now you know how to say it in
          Swedish.
        </p>
        <p className="mt-8">
          <Link href="/" className="text-ink underline hover:text-glow">
            Back to swescroll.com
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
