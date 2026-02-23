import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p className="footer-text">
            Built with love, sweat and React
          </p>
        </div>
        <p className="footer-copyright">
          © {currentYear} ARJUN P P • All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
