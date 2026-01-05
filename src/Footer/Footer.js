import React from "react";
import styles from "../Footer/Footer.module.css";
function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.box}>
        <div>
          <h4>Get to Know Us</h4>
          <div style={{ padding: 0 }}>
            <p>About Amazon</p>
            <p>Careers</p>
            <p>Press Releases</p>
            <p>Amazon Science</p>
          </div>
        </div>
        <div>
          <h4>Consumer Policy</h4>
          <div style={{ padding: 0 }}>
            <p>Cancellation & returns</p>
            <p>Returns Centre</p>
            <p>Security</p>
            <p>Privacy</p>
            <p>Help</p>
          </div>
        </div>
        <div>
          <h4>Help</h4>
          <div style={{ padding: 0 }}>
            <p>Payments</p>
            <p>Shipping</p>
            <p>Cancellation & Returns</p>
            <p>FAQ</p>
          </div>
        </div>
        <div>
          <h4>Connect with Us</h4>
          <div style={{ padding: 0 }}>
            <p>Facebook</p>
            <p>Twitter</p>
            <p>Instagram</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
