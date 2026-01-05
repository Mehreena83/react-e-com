import React from "react";
import styles from "../About/About.module.css";
function About() {
  return (
    <div>
      <div className={styles.about}>
        <h1>
          <b>ABOUT OUR COMPANY</b>
        </h1>
        <div className={styles.container}>
          <p>
            Welcome to WebNova, a modern web application crafted with passion,
            precision, and purpose. Our journey began with a simple vision — to
            build a platform that brings people and technology closer together
            through seamless digital experiences. In today’s world, technology
            evolves faster than ever. We wanted to create something that doesn’t
            just keep up, but sets a new standard for how users interact with
            the web. That’s how WebNova was born — a product of innovation,
            collaboration, and countless hours of creativity.
          </p>
          <h4>Our Mission</h4>
          <p>
            Our mission is to empower individuals and organizations with smart,
            easy-to-use web tools that simplify their lives and inspire
            creativity. We believe great technology should be: Fast , because
            your time matters. Beautiful ,because design impacts every
            experience. Reliable , because trust is built through consistency.
            We focus on crafting user-friendly interfaces and lightning-fast
            functionality using React, Node.js, and modern cloud technologies.
            Whether you’re browsing, managing tasks, or exploring new features —
            everything is built to feel effortless and natural.
          </p>
          <h4>Our Vision</h4>
          <p>
            We aim to redefine what web applications can do. Our long-term
            vision is to create an ecosystem where users can connect,
            collaborate, and grow — all within one unified digital space. We
            don’t just build software; we design experiences that adapt to your
            needs, no matter where you are or what device you use. With
            continuous updates, data-driven insights, and a strong commitment to
            innovation, we’re working toward a future where the web feels truly
            personal.
          </p>
          <h4>Our Team</h4>
          <p>
            Behind WebNova is a passionate group of developers, designers, and
            problem-solvers who share a single goal: to make the web smarter,
            faster, and more human. Each member brings unique creativity — from
            coding and UI design to user experience and strategy — working
            together to turn ideas into reality. We don’t just work on projects;
            we build relationships. Collaboration, curiosity, and constant
            learning are part of our DNA. Every version we release is a step
            closer to perfection.
          </p>
          <h4>Our Promise</h4>
          <p>
            We promise to keep evolving. Technology never stops changing, and
            neither do we. As we grow, we’ll continue to listen to our users,
            implement their ideas, and deliver features that truly make a
            difference. Our goal is not just to create another web app — it’s to
            build a living digital experience that inspires creativity and
            connects people across the world.
          </p>
        </div>
      </div>
    </div>
  );
}
export default About;
