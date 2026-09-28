import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer-inner">
        <div className="site-footer-copy">
          <strong>OmsetPro</strong>
          <span>
            Physical item lending with native USDC security deposits on Arc Mainnet.
          </span>
        </div>
        <nav className="site-footer-links" aria-label="Legal navigation">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </nav>
      </div>
    </footer>
  );
}
