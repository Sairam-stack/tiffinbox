import React from "react";
import styles from "../styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <img src="/vite.svg" alt="Tiffinbox" className={styles.logo} />
        <h1 className={styles.title}>Tiffinbox</h1>
      </div>
      <nav>
        <button className={styles.cta}>Order Now</button>
      </nav>
    </header>
  );
}
