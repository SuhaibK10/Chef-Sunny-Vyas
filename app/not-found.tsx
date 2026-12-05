import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-24 text-center">
      <p className="font-display text-9xl leading-none font-extrabold text-chai">404</p>
      <h1 className="font-display text-4xl font-extrabold">Ye dish menu pe nahi hai.</h1>
      <p className="text-lg text-ink-soft">The page you were looking for does not exist, or it moved. Plenty of other things are cooking, though.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/recipes" className="btn btn-ink">
          Browse recipes
        </Link>
        <Link href="/" className="btn btn-line">
          Go home
        </Link>
      </div>
    </section>
  );
}
