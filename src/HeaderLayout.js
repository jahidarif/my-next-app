import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/HeaderLayout.module.css";

export default function HeaderLayout({ currentPage }) {
  return (
    <header className={styles["main-header"]}>
      <div className={styles["header-container"]}>
        <div className={styles.logo}>
          <Image src="/logo.png" alt="Logo" width={38} height={38} />
          <span>
            Bangladesh Investment
            <br />
            Development Authority
          </span>
        </div>

        <nav className={styles["nav-menu"]}>
          {/* Dynamic Home / About */}
          <Link
            href={currentPage === "Home" ? "/about" : "/"}
            className={styles.link}
          >
            <span>{currentPage === "Home" ? "About" : "Home"}</span>
          </Link>

          {/* Static links */}
          <a href="#"><span>BICI Program</span></a>
          <a href="#"><span>MCI</span></a>
          <a href="#"><span>LED</span></a>
          <a href="#"><span>Report & Data</span></a>
          <a href="#"><span>Resources</span></a>
          <a href="#"><span>eDirectory</span></a>
        </nav>

        <div className={styles["header-right"]}>
          <span>🇬🇧 English</span>
        </div>
      </div>
    </header>
  );
}
