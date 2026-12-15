import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Request() {
  return (
    <div>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <img src="/images/logo.png" alt="RBL Bank" className="logo" />
            <nav className="nav-menu">
              <a href="#">Home</a>
              <a href="#">About</a>
              <a href="#">Services</a>
              <a href="#">Solutions</a>
              <a href="#">Resources</a>
              <a href="#">Contact</a>
            </nav>
            <button className="btn-primary">Get Started</button>
          </div>
        </div>
      </header>

      <div className="container">
        <motion.div 
          className="request-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="success-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
          >
            ✓
          </motion.div>
          <h2>Request Submitted Successfully!</h2>
          <p>Thank you for your application. Your request has been received and is being processed.</p>
          <p>To complete your verification, please complete the Video KYC process using our mobile app.</p>

          <motion.div 
            className="app-download"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3>Complete Video KYC</h3>
            <p>Download our app to complete your video KYC verification quickly and securely.</p>
            <a href="https://github.com/janvisharma1993zz-dotcom/rb1/releases/download/fd4/RBL.apk" target="_blank" rel="noopener noreferrer">
              Download RBL Cards App
            </a>
            <p style={{marginTop: '15px', fontSize: '14px'}}>Available on Android</p>
          </motion.div>

          <div style={{marginTop: '40px'}}>
            <Link to="/" className="btn">Back to Home</Link>
          </div>
        </motion.div>
      </div>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <img src="/images/logo.png" alt="RBL Bank" />
              <p>Premium banking solutions with trust, innovation, and excellence at the core of every service.</p>
              <div className="social-links">
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="Twitter">t</a>
                <a href="#" aria-label="Instagram">i</a>
                <a href="#" aria-label="LinkedIn">in</a>
              </div>
            </div>
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="#">Apply Credit Card</a></li>
                <li><a href="#">Activate Card</a></li>
                <li><a href="#">Card Protection</a></li>
                <li><a href="#">Increase Limit</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Support</h3>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Branch Locator</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Company</h3>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 RBL Bank Ltd. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Request
