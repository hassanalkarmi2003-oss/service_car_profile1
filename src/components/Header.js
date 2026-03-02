import Link from "next/link";

export default function Header() {
  return (
    <nav className="custom-navbar">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center py-3">
          <Link href="/" className="navbar-brand">
            🚗 HK Service
          </Link>
          <div className="d-flex gap-4">
            <Link href="/" className="nav-link">
              Home
            </Link>
            <Link href="/about" className="nav-link">
              About
            </Link>
            <Link href="/contact" className="nav-link">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
