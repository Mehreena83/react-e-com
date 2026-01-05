import React from "react";
import styles from "../Contact/Contact.module.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { MdLocalPhone, MdOutlinePersonalInjury } from "react-icons/md";
import { TfiEmail } from "react-icons/tfi";
import { BiCommentDetail } from "react-icons/bi";
import { BsCalendarDate } from "react-icons/bs";
import { AiOutlineComment } from "react-icons/ai";

function Contact() {
  return (
    <div className={styles.contactContainer}>
      <div className={styles.contactBox}>
        <h2 className={styles.title}>
          <u>CONTACT US :</u>
        </h2>

        <form className={styles.form}>
          <div className={styles.inputGroup}>
            <MdOutlinePersonalInjury size={20} />
            <input type="text" placeholder="FULL NAME" />
          </div>

          <div className={styles.inputGroup}>
            <MdLocalPhone size={20} />
            <input type="number" placeholder="PHONE NUMBER" />
          </div>

          <div className={styles.inputGroup}>
            <TfiEmail size={20} />
            <input type="email" placeholder="EMAIL ADDRESS" />
          </div>

          <div className={styles.inputGroup}>
            <AiOutlineComment size={20} />
            <input type="text" placeholder="REASON..." />
          </div>

          <div className={styles.inputGroup}>
            <BiCommentDetail size={20} />
            <input type="text" placeholder="ANY MESSAGES" />
          </div>

          <div className={styles.inputGroup}>
            <BsCalendarDate size={20} />
            <input type="date" />
          </div>

          <button type="submit" className={styles.button}>
            SUBMIT
          </button>
        </form>
      </div>

      <Row className={styles.infoBox}>
        <Col md={4} sm={12}>
          <h5>📍 Address</h5>
          <p>123 Innovation Street, Kochi, Kerala, India</p>
        </Col>
        <Col md={4} sm={12}>
          <h5>📞 Phone</h5>
          <p>+91 9876543210</p>
        </Col>
        <Col md={4} sm={12}>
          <h5>✉️ Email</h5>
          <p>webnova@gmail.com</p>
        </Col>
      </Row>
    </div>
  );
}

export default Contact;
