import { useRef, useState } from "react";
import NativeReveal from "../../../components/Reveal/NativeReveal";
import SectionLabel from "../../../components/SectionLabel/SectionLabel";
import profilePhoto from "../../../assets/profile/rafif-sava-adyvka-pratama-contact-portrait.webp";
import Image from "../../../components/Image/Image";

import {
  MailIcon,
  LinkedInIcon,
  GithubIcon,
  YoutubeIcon,
  InstagramIcon,
  TiktokIcon,
  ArrowRightIcon,
} from "../../../components/Icons/Icons";

import { personalInfo } from "../../../data/portfolio";
import { dispatchContactForm } from "../../../utils/contactForm";
import styles from "./ContactLayout.module.css";

export default function ContactLayout() {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const lastSubmitRef = useRef(0);
  const [formStatus, setFormStatus] = useState("IDLE");
  const [errorMessage, setErrorMessage] = useState("");

  // =====================================
  // MOUSE MOVE (3D Effect)
  // =====================================
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    // Gating: Jika ini perangkat layar sentuh (HP / Tablet), hentikan fungsi.
    if (
      window.innerWidth <= 1024 ||
      window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
      "ontouchstart" in window
    )
      return;

    if (frameRef.current) cancelAnimationFrame(frameRef.current);

    frameRef.current = requestAnimationFrame(() => {
      // Baca rect TEPAT SAAT DIBUTUHKAN, di dalam rAF
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      cardRef.current.style.setProperty("--x", `${x}px`);
      cardRef.current.style.setProperty("--y", `${y}px`);
      cardRef.current.style.setProperty("--cx", `${x}px`);
      cardRef.current.style.setProperty("--cy", `${y}px`);

      const rotateY = (x / rect.width - 0.5) * 30;
      const rotateX = (y / rect.height - 0.5) * -30;

      cardRef.current.style.setProperty("--rotX", `${rotateX}deg`);
      cardRef.current.style.setProperty("--rotY", `${rotateY}deg`);
    });
  };

  const resetCard = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--rotX", `0deg`);
    cardRef.current.style.setProperty("--rotY", `0deg`);
  };

  // =====================================
  // SUBMIT
  // =====================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatchContactForm({
      form: e.target,
      lastSubmitRef,
      setFormStatus,
      setErrorMessage,
      resetDelayMs: 3000,
    });
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.mainGrid}>
          {/* =====================================
              INTERACTIVE PROFILE CARD
          ===================================== */}
          <NativeReveal className="reveal-slide-up" style={{ height: "100%" }}>
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetCard}
              className={`card glass-hi ${styles.cardName}`}
              aria-label="Profile Card"
              style={{ height: "100%" }}
            >
              <div className={styles.mouseGlow} aria-hidden="true" />
              <div className={styles.cardBorder} aria-hidden="true" />
              <div className={styles.gridDotsBg} aria-hidden="true" />

              <div className={styles.inner3D}>
                <div className={styles.portraitGlow} aria-hidden="true" />

                <div className={styles.ncContent}>
                  <h3 className={styles.ncName}>
                    Rafif Sava
                    <br />
                    Adyvka P.
                  </h3>
                  <p className={styles.ncRole}>{personalInfo.role}</p>
                </div>

                <div className={styles.ncAvatarWrapper} aria-hidden="true">
                  <Image
                    src={profilePhoto}
                    alt={`${personalInfo.name}, ${personalInfo.role} Contact Portrait`}
                    className={styles.ncAvatar}
                    width={470}
                    height={470}
                    sizes="(max-width: 768px) 100vw, 470px"
                  />
                  <div className={styles.ncImageOverlay} />
                </div>

                <div className={styles.bottomBar}>
                  <span className={styles.bottomText}>
                    Software Engineering Student · SMK IDN Boarding School
                  </span>
                  <div className={styles.bottomArrow}>
                    <ArrowRightIcon size={14} />
                  </div>
                </div>
              </div>
            </div>
          </NativeReveal>

          {/* =====================================
              CONTACT FORM
          ===================================== */}
          <NativeReveal
            delay={0.15}
            className="reveal-slide-up"
            style={{ height: "100%" }}
          >
            <div
              className={`card glass-hi ${styles.cardForm}`}
              style={{ height: "100%" }}
            >
              <div className={styles.glowTop} aria-hidden="true" />

              <div className={styles.grid}>
                <div>
                  <SectionLabel number="05" label="Contact" />
                  <h2 className={`${styles.headline} text-fade`}>
                    Let's build{" "}
                    <span className={`font-serif ${styles.italic} text-glow`}>
                      something
                    </span>
                    .
                  </h2>
                  <p className={styles.subhead}>
                    Whether recruiting, contracting, or just curious, the inbox is
                    open. I usually reply within 24 hours.
                  </p>

                  <div
                    className={styles.socials}
                    aria-label="Social media links"
                  >
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className={styles.socialLink}
                    >
                      <span className={`glass ${styles.iconBox}`}>
                        <MailIcon />
                      </span>
                      Email
                    </a>

                    <a
                      href={personalInfo.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      <span className={`glass ${styles.iconBox}`}>
                        <LinkedInIcon />
                      </span>
                      LinkedIn
                    </a>

                    <a
                      href={personalInfo.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      <span className={`glass ${styles.iconBox}`}>
                        <GithubIcon />
                      </span>
                      GitHub
                    </a>

                    <a
                      href={personalInfo.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      <span className={`glass ${styles.iconBox}`}>
                        <YoutubeIcon />
                      </span>
                      YouTube
                    </a>

                    <a
                      href={personalInfo.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      <span className={`glass ${styles.iconBox}`}>
                        <InstagramIcon />
                      </span>
                      Instagram
                    </a>

                    <a
                      href={personalInfo.socials.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      <span className={`glass ${styles.iconBox}`}>
                        <TiktokIcon />
                      </span>
                      TikTok
                    </a>
                  </div>
                </div>

                <form
                  className={styles.form}
                  onSubmit={handleSubmit}
                  aria-label="Contact form"
                >
                  {/* Honeypot field for bot trap */}
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex="-1"
                    autoComplete="off"
                    style={{ display: "none" }}
                    aria-hidden="true"
                  />

                  <div>
                    <label htmlFor="contact-name" className={styles.label}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      maxLength={100}
                      autoComplete="name"
                      className={styles.input}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={styles.label}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      className={styles.input}
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={styles.label}>
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      maxLength={3000}
                      rows="5"
                      className={`${styles.input} ${styles.textarea}`}
                      placeholder="What are you building?"
                    ></textarea>
                  </div>

                  {errorMessage && (
                    <div
                      style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "-0.25rem", marginBottom: "0.5rem" }}
                      role="alert"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={
                      formStatus === "SUBMITTING" || formStatus === "SUCCESS"
                    }
                    className={`btn-primary ${styles.submitBtn}`}
                    style={{
                      backgroundColor:
                        formStatus === "SUCCESS" ? "#10b981" : "",
                      borderColor: formStatus === "SUCCESS" ? "#10b981" : "",
                    }}
                    aria-live="polite"
                  >
                    {formStatus === "IDLE" && "Send message"}
                    {formStatus === "SUBMITTING" && "Sending..."}
                    {formStatus === "SUCCESS" && "Message Sent!"}
                    {formStatus === "ERROR" && "Failed. Try again."}
                    <ArrowRightIcon size={14} />
                  </button>
                </form>
              </div>
            </div>
          </NativeReveal>
        </div>
      </div>
    </section>
  );
}
