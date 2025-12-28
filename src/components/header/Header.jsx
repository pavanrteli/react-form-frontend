import React from "react";
import styles from "./Header.module.css";

export default function Header() {
    return (
        <>
            <nav className={styles.navBar}>
                <div className={styles.navText}>BONSTAY</div>
            </nav>
        </>
    )
}