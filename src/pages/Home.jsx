import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function Home() {
  const navigate = useNavigate()

  const cardOptions = [
    {
      id: 1,
      title: 'Apply New Credit Card',
      description: 'Get instant approval on your new RBL credit card with exclusive benefits and rewards.',
      image: '/images/imgi_64_RBL_PersonalBanking_CC_LP_Banner_0.jpg'
    },
    {
      id: 2,
      title: 'Activate Credit Card',
      description: 'Activate your new credit card instantly and start enjoying seamless transactions.',
      image: '/images/imgi_65_RBL_PersonalBanking_CC_LP_Banner_1.jpg'
    },
    {
      id: 3,
      title: 'Deactivate Credit Card',
      description: 'Temporarily or permanently deactivate your credit card with easy steps.',
      image: '/images/imgi_31_commercial-cards_1.png'
    },
    {
      id: 4,
      title: 'Card Protection Program',
      description: 'Protect your credit card with our comprehensive security and insurance program.',
      image: '/images/imgi_32_rbl-bank-prepaid-cards_1.webp'
    },
    {
      id: 5,
      title: 'Increase Credit Card Limit',
      description: 'Enhance your purchasing power by increasing your credit card limit quickly.',
      image: '/images/1.webp'
    },
    {
      id: 6,
      title: 'Loan Against Card',
      description: 'Get instant loans against your credit card limit at attractive interest rates.',
      image: '/images/2.jpg'
    }
  ]

  const handleCardClick = (option) => {
    navigate('/apply', { state: { option: option.title } })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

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

      <motion.section 
        className="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-content">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Welcome to RBL Credit Card Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Manage your credit cards with ease and enjoy exclusive benefits, rewards, and premium services
          </motion.p>
          <motion.div 
            className="hero-buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <button className="btn-primary" onClick={() => navigate('/apply', { state: { option: 'Apply New Credit Card' } })}>
              Apply Now
            </button>
            <button className="btn-primary" onClick={() => navigate('/apply', { state: { option: 'Login Now' } })}>
              Login Now
            </button>
          </motion.div>
        </div>
      </motion.section>

      <div className="container">
        <div className="section-title">
          <h2>Our Services</h2>
          <p>Explore our comprehensive credit card solutions</p>
        </div>
        
        <motion.div 
          className="cards-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {cardOptions.map((option) => (
            <motion.div 
              key={option.id} 
              className="card" 
              onClick={() => handleCardClick(option)}
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <img src={option.image} alt={option.title} className="card-image" />
              <div className="card-content">
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <button className="btn">Get Started</button>
              </div>
            </motion.div>
          ))}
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

export default Home
