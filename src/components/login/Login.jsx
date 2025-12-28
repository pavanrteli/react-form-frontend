import React from 'react';
import styles from "./Login.module.css";
import Header from '../header/Header';

export default function Login() {
    return (
        <>
            <Header />
            <form className={styles.loginContent}>
                <div className={styles.navText}>BonStay with Us</div>
                <div style={{ textAlign: "left", width: '90%' }}>
                    <label htmlFor="userid">UserId</label>
                    <br />
                    <input type="text" style={{ width: '100%' }} name='userid' />
                </div>

                <div style={{ textAlign: "left", width: '90%' }}>
                    <label htmlFor="password" style={{ textAlign: "left" }}>Password</label>
                    <br />
                    <input type="text" style={{ width: '100%' }} name='password' />
                </div>

                <div style={{ width: "100%" }}>
                    <button type='submit' style={{ backgroundColor: 'brown', width: "90%" }}>Register</button>
                </div>

                < div>
                    <p><span style={{ color: 'blue' }}>Login</span> with your existing account</p>
                </div>
            </form>
        </>
    )
}