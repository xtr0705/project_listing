import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-name" href="/">
        The Little Blog
      </Link>
      <nav aria-label="Main navigation" className="site-nav">
        <Link href="/">All posts</Link>
      </nav>
    </header>
  );
}
