import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [showPhone, setShowPhone] = useState(false);
  const subject = encodeURIComponent('Portfolio Contact');
  const body = encodeURIComponent('Hi Arjun,');
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=pparjun918@gmail.com&su=${subject}&body=${body}`;
  const githubHref = 'https://github.com/Arjunpp1';
  const linkedinHref = 'https://www.linkedin.com/in/arjun-pp-2311b2256';
  const phoneNumber = '7736972761';

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">
            <span className="title-line">Let's write to each other</span>
          </h2>
          <p className="contact-subtitle">
            But you start, since I don't have your email address.<br />
            I pre-filled the subject line and everything.<br />
            Looking forward!
          </p>
        </div>
        <div className="contact-cta">
          <a className="btn-send" href={gmailHref} target="_blank" rel="noopener noreferrer">
            Send Email
          </a>
          <button
            type="button"
            className="btn-send btn-call"
            onClick={() => setShowPhone((prev) => !prev)}
          >
            Call
          </button>
          {showPhone && <span className="contact-phone">{phoneNumber}</span>}
        </div>
        <div className="contact-email">
          <div className="contact-info-links">
            <div className="contact-social">
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.35-1.17-3.35-1.17-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.84.09-.65.35-1.09.63-1.34-2.21-.25-4.54-1.11-4.54-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.5 9.5 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.9-1.29 2.74-1.02 2.74-1.02.56 1.38.21 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.86v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
                </svg>
              </a>
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06C21.4 8.58 22 11 22 14.06V21h-4v-6.16c0-1.47-.03-3.36-2.05-3.36-2.05 0-2.36 1.6-2.36 3.25V21h-4V9Z" />
                </svg>
              </a>
            </div>
            <span className="contact-location">Kannur</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
