import React, { useState, useEffect } from 'react';

const SLTechSolutions = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleSmoothScroll = (e) => {
      if (e.target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    // Header scroll effect
    const handleScroll = () => {
      const header = document.querySelector('header');
      const scrollY = window.scrollY;
      
      if (scrollY > 100) {
        header.style.background = 'rgba(15, 23, 42, 0.95)';
        header.style.backdropFilter = 'blur(30px) saturate(200%)';
        header.style.borderBottom = '1px solid rgba(37, 99, 235, 0.4)';
      } else {
        header.style.background = 'rgba(15, 23, 42, 0.9)';
        header.style.backdropFilter = 'blur(20px) saturate(180%)';
        header.style.borderBottom = '1px solid rgba(37, 99, 235, 0.2)';
      }

      // Hide/show header based on scroll direction
      if (scrollY > 200) {
        header.style.transform = scrollY > window.lastScrollY ? 'translateY(-100%)' : 'translateY(0)';
      } else {
        header.style.transform = 'translateY(0)';
      }
      window.lastScrollY = scrollY;
    };

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    document.addEventListener('click', handleSmoothScroll);
    window.addEventListener('scroll', handleScroll);
    
    // Observe fade-in elements
    document.querySelectorAll('.fade-in-up').forEach(el => {
      observer.observe(el);
    });

    return () => {
      document.removeEventListener('click', handleSmoothScroll);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    if (e && e.target) {
      const submitBtn = e.target;
      submitBtn.textContent = 'Sending...';
      submitBtn.style.opacity = '0.7';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
        
        setTimeout(() => {
          submitBtn.textContent = 'Send Message';
          submitBtn.style.background = 'var(--gradient-primary)';
          submitBtn.style.opacity = '1';
          submitBtn.disabled = false;
          setFormData({
            name: '',
            email: '',
            company: '',
            service: '',
            message: ''
          });
        }, 2000);
      }, 1500);
    }
  };

  const handleNewsletterSubmit = (e) => {
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    if (e && e.target) {
      const subscribeBtn = e.target;
      subscribeBtn.textContent = 'Subscribing...';
      subscribeBtn.disabled = true;

      setTimeout(() => {
        alert(`Thank you for subscribing, ${newsletterEmail}!`);
        setNewsletterEmail('');
        subscribeBtn.textContent = 'Subscribe';
        subscribeBtn.disabled = false;
      }, 1500);
    }
  };

  return (
    <div className="App">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        :root {
            --primary-blue: #2563EB;
            --secondary-blue: #3B82F6;
            --accent-blue: #60A5FA;
            --dark-blue: #1E40AF;
            --light-blue: #DBEAFE;
            --purple: #7C3AED;
            --dark-bg: #0F172A;
            --darker-bg: #020617;
            --gray-800: #1F2937;
            --gray-700: #374151;
            --gray-600: #4B5563;
            --gray-300: #D1D5DB;
            --white: #FFFFFF;
            --text-primary: #FFFFFF;
            --text-secondary: #94A3B8;
            --gradient-primary: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
            --gradient-secondary: linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', sans-serif;
            background: var(--dark-bg);
            color: var(--text-primary);
            overflow-x: hidden;
            line-height: 1.6;
        }

        .animated-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            background: radial-gradient(ellipse at center, rgba(37, 99, 235, 0.1) 0%, var(--dark-bg) 70%);
        }

        .bg-grid {
            position: absolute;
            width: 100%;
            height: 100%;
            opacity: 0.1;
            background-image: 
                linear-gradient(rgba(37, 99, 235, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(37, 99, 235, 0.1) 1px, transparent 1px);
            background-size: 50px 50px;
            animation: gridMove 20s linear infinite;
        }

        @keyframes gridMove {
            0% { transform: translate(0, 0); }
            100% { transform: translate(50px, 50px); }
        }

        header {
            position: fixed;
            top: 0;
            width: 100%;
            z-index: 1000;
            padding: 1rem 0;
            backdrop-filter: blur(20px) saturate(180%);
            background: rgba(15, 23, 42, 0.9);
            border-bottom: 1px solid rgba(37, 99, 235, 0.2);
            transition: all 0.3s ease;
        }

        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1400px;
            margin: 0 auto;
            padding: 0 2rem;
        }

        .logo {
            display: flex;
            align-items: start;
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--text-primary);
            text-decoration: none;
            text-align: left;
            position: relative;
        }

        .nav-links {
            display: flex;
            list-style: none;
            gap: 2.5rem;
        }

        .nav-links a {
            color: var(--text-secondary);
            text-decoration: none;
            font-weight: 500;
            transition: all 0.3s ease;
            padding: 0.5rem 0;
            position: relative;
        }

        .nav-links a:hover {
            color: var(--text-primary);
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--gradient-primary);
            transition: width 0.3s ease;
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        .nav-toggle {
            display: none;
            flex-direction: column;
            cursor: pointer;
            gap: 4px;
        }

        .nav-toggle span {
            width: 25px;
            height: 2px;
            background: var(--text-primary);
            transition: all 0.3s ease;
        }

        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            padding: 6rem 2rem 2rem;
            position: relative;
        }

        .hero-container {
            max-width: 1400px;
            margin: 0 auto;
            text-align: center;
        }

        .hero-title {
            font-size: clamp(2.5rem, 6vw, 4.5rem);
            font-weight: 900;
            margin-bottom: 1.5rem;
            background: var(--gradient-primary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            line-height: 1.1;
        }

        .hero-subtitle {
            font-size: 1.5rem;
            color: var(--secondary-blue);
            margin-bottom: 2rem;
            font-weight: 600;
        }

        .hero-description {
            font-size: 1.2rem;
            color: var(--text-secondary);
            margin-bottom: 3rem;
            max-width: 800px;
            margin-left: auto;
            margin-right: auto;
            line-height: 1.7;
        }

        .cta-container {
            display: flex;
            gap: 1.5rem;
            justify-content: center;
            flex-wrap: wrap;
            margin-bottom: 4rem;
        }

        .cta-primary, .cta-secondary {
            padding: 1rem 2.5rem;
            border-radius: 50px;
            font-weight: 600;
            text-decoration: none;
            transition: all 0.3s ease;
            font-size: 1.1rem;
        }

        .cta-primary {
            background: var(--gradient-primary);
            color: white;
            border: none;
            box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
        }

        .cta-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 40px rgba(37, 99, 235, 0.4);
        }

        .cta-secondary {
            background: transparent;
            color: var(--text-primary);
            border: 2px solid var(--primary-blue);
        }

        .cta-secondary:hover {
            background: var(--primary-blue);
            transform: translateY(-3px);
        }

        .about {
            padding: 8rem 2rem;
            background: rgba(37, 99, 235, 0.05);
        }

        .about-container {
            max-width: 1400px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .section-title {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 2rem;
        }

        .about-text {
            color: var(--text-secondary);
            font-size: 1.1rem;
            line-height: 1.8;
            margin-bottom: 2rem;
        }

        .about-features {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-top: 2rem;
        }

        .feature-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            color: var(--text-secondary);
        }

        .feature-icon {
            width: 40px;
            height: 40px;
            background: var(--gradient-primary);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }

        .about-visual {
            background: url("https://png.pngtree.com/png-clipart/20240111/original/pngtree-technology-background-with-points-and-lines-png-image_14086693.png") no-repeat center center;
            background-size: cover;
            width: 500px;
            height: 300px;
        }

        .services {
            padding: 8rem 2rem;
            background: var(--dark-bg);
        }

        .services-header {
            text-align: center;
            margin-bottom: 4rem;
        }

        .services-subtitle {
            color: var(--text-secondary);
            font-size: 1.2rem;
            max-width: 600px;
            margin: 0 auto;
            line-height: 1.7;
        }

        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
            max-width: 1400px;
            margin: 0 auto;
        }

        .service-card {
            background: rgba(37, 99, 235, 0.05);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(37, 99, 235, 0.2);
            border-radius: 20px;
            padding: 2.5rem;
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;
            overflow: hidden;
        }

        .service-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.1), transparent);
            transition: left 0.5s;
        }

        .service-card:hover::before {
            left: 100%;
        }

        .service-card:hover {
            transform: translateY(-10px);
            border-color: var(--primary-blue);
            box-shadow: 0 20px 60px rgba(37, 99, 235, 0.2);
        }

        .service-icon {
            font-size: 3rem;
            margin-bottom: 1.5rem;
            display: block;
        }

        .service-title {
            font-size: 1.5rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: var(--text-primary);
        }

        .service-description {
            color: var(--text-secondary);
            line-height: 1.7;
            margin-bottom: 2rem;
        }

        .why-choose {
            padding: 8rem 2rem;
            background: var(--darker-bg);
        }

        .why-choose-container {
            max-width: 1400px;
            margin: 0 auto;
            text-align: center;
        }

        .why-choose-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }

        .why-card {
            background: rgba(37, 99, 235, 0.05);
            border: 1px solid rgba(37, 99, 235, 0.2);
            border-radius: 15px;
            padding: 2rem;
            transition: all 0.3s ease;
        }

        .why-card:hover {
            transform: translateY(-5px);
            border-color: var(--secondary-blue);
        }

        .why-icon {
            font-size: 2.5rem;
            margin-bottom: 1rem;
        }

        .why-title {
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 1rem;
            color: var(--text-primary);
        }

        .why-description {
            color: var(--text-secondary);
            line-height: 1.6;
        }

        .contact {
            padding: 8rem 2rem;
            background: var(--dark-bg);
        }

        .contact-container {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .contact-info h2 {
            font-size: 2.5rem;
            margin-bottom: 2rem;
            background: var(--gradient-primary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .contact-details {
            margin-bottom: 2rem;
        }

        .contact-item {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
            color: var(--text-secondary);
        }

        .contact-icon {
            width: 40px;
            height: 40px;
            background: var(--gradient-primary);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }

        .contact-form {
            background: rgba(37, 99, 235, 0.05);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(37, 99, 235, 0.2);
            border-radius: 20px;
            padding: 2.5rem;
        }

        .form-group {
            margin-bottom: 2rem;
        }

        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            color: var(--text-primary);
            font-weight: 500;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            width: 100%;
            padding: 1rem;
            background: rgba(37, 99, 235, 0.1);
            border: 1px solid rgba(37, 99, 235, 0.3);
            border-radius: 10px;
            color: var(--text-primary);
            font-family: inherit;
            transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
            outline: none;
            border-color: var(--secondary-blue);
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.2);
        }

        .newsletter {
            padding: 4rem 2rem;
            background: var(--darker-bg);
            text-align: center;
            border-top: 1px solid rgba(37, 99, 235, 0.2);
        }

        .newsletter-container {
            max-width: 800px;
            margin: 0 auto;
        }

        .newsletter h2 {
            font-size: 2.2rem;
            margin-bottom: 1.5rem;
            color: var(--text-primary);
        }

        .newsletter p {
            color: var(--text-secondary);
            margin-bottom: 2rem;
            line-height: 1.7;
        }

        .newsletter-form {
            display: flex;
            justify-content: center;
            gap: 1rem;
            flex-wrap: wrap;
        }

        .newsletter-form input[type="email"] {
            flex-grow: 1;
            max-width: 400px;
            padding: 1rem 1.5rem;
            border-radius: 50px;
            border: 1px solid var(--primary-blue);
            background: rgba(37, 99, 235, 0.1);
            color: var(--text-primary);
            font-family: 'Inter', sans-serif;
            font-size: 1rem;
            transition: all 0.3s ease;
        }

        .newsletter-form input[type="email"]::placeholder {
            color: var(--gray-600);
        }

        .newsletter-form input[type="email"]:focus {
            outline: none;
            border-color: var(--secondary-blue);
            box-shadow: 0 0 15px rgba(59, 130, 246, 0.3);
        }

        .newsletter-form button {
            padding: 1rem 2.5rem;
            border-radius: 50px;
            background: var(--gradient-primary);
            color: white;
            border: none;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 5px 20px rgba(37, 99, 235, 0.2);
        }

        .newsletter-form button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
        }

        footer {
            background: var(--darker-bg);
            padding: 3rem 2rem 2rem;
            text-align: center;
            border-top: 1px solid rgba(37, 99, 235, 0.2);
        }

        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
        }

        .footer-links {
            display: flex;
            justify-content: center;
            gap: 2rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }

        .footer-links a {
            color: var(--text-secondary);
            text-decoration: none;
            transition: color 0.3s ease;
        }

        .footer-links a:hover {
            color: var(--secondary-blue);
        }

        @media (max-width: 768px) {
            .nav-links {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background: rgba(15, 23, 42, 0.95);
                flex-direction: column;
                padding: 2rem;
                border-top: 1px solid rgba(37, 99, 235, 0.2);
            }
            
            .nav-links.active {
                display: flex;
            }
            
            .nav-toggle {
                display: flex;
            }

            .about-container,
            .contact-container {
                grid-template-columns: 1fr;
                gap: 2rem;
            }

            .services-grid {
                grid-template-columns: 1fr;
            }

            .about-features {
                grid-template-columns: 1fr;
            }

            .hero-title {
                font-size: 2.5rem;
            }

            .newsletter-form {
                flex-direction: column;
                align-items: center;
            }

            .newsletter-form input[type="email"] {
                max-width: 100%;
                width: 100%;
            }

            .section-title {
                font-size: 2.5rem;
            }

            .about-visual {
                width: 100%;
                height: 250px;
            }
        }

        .fade-in-up {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }

        .fade-in-up.visible {
            opacity: 1;
            transform: translateY(0);
        }

        ::-webkit-scrollbar {
            width: 8px;
        }

        ::-webkit-scrollbar-track {
            background: var(--darker-bg);
        }

        ::-webkit-scrollbar-thumb {
            background: var(--gradient-primary);
            border-radius: 10px;
        }
      `}</style>
      <div className="animated-bg">
        <div className="bg-grid"></div>
      </div>

      <header>
        <nav>
          <a href="#home" className="logo">
            <div>
              <h1 className="logo">SL TECH SOLUTIONS</h1>
            </div>
          </a>
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#why-choose">Why Choose Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="nav-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-container">
          <h1 className="hero-title">SL Tech Solutions</h1>
          <p className="hero-subtitle">Discover SL Tech Solutions - Our Journey and Vision</p>
          <p className="hero-description">
            At SL Tech Solutions, we transcend the ordinary. As a flourishing technology company, we aim to deliver exemplary solutions that reconceptualize industry standards. Powered by a team of certified experts, it is not just services we offer — we create profound experiences. Our expertise spans various areas, from cloud navigation to specialized application development and DevOps excellence.
          </p>
          <div className="cta-container">
            <a href="#services" className="cta-primary">Explore Our Services</a>
            <a href="#contact" className="cta-secondary">Get Started Today</a>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-container">
          <div className="about-content">
            <h2 className="section-title">Get To Know Us</h2>
            <p className="about-text">
              We're not just a service provider; we're a strategic partner, guiding you toward new frontiers of success. In a world where technology fuels progress, SL Tech Solutions takes the lead. Our commitment is about more than just meeting expectations — it's about elevating your entire journey with meaningful, innovative solutions.
            </p>
            <p className="about-text">
              Every challenge is an opportunity, and every solution reflects our unwavering dedication to your success. We believe in delivering not just technology, but transformation.
            </p>
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">🚀</div>
                <span>Innovation Excellence</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🛡️</div>
                <span>Security First</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <span>Rapid Delivery</span>
              </div>
              <div className="feature-item">
                <div className="feature-icon">🎯</div>
                <span>Results Focused</span>
              </div>
            </div>
          </div>
          <div className="about-visual"></div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="services-header">
          <h2 className="section-title">Tap into Technology's Potential with Our Specialized Expertise</h2>
          <p className="services-subtitle">
            Elevate your business with our expert technology services. Our customized solutions improve efficiency, boost scalability, and fuel innovation, ensuring you stay ahead in the ever-evolving digital landscape.
          </p>
        </div>
        
        <div className="services-grid">
          <div className="service-card fade-in-up">
            <span className="service-icon">☁️</span>
            <h3 className="service-title">AWS Consulting Services</h3>
            <p className="service-description">
              We specialize in AWS cloud services designed to help businesses at every stage. Whether you're looking to migrate to the cloud, optimize existing infrastructure, or build scalable applications, our certified experts provide comprehensive AWS solutions tailored to your needs.
            </p>
          </div>

          <div className="service-card fade-in-up">
            <span className="service-icon">🤖</span>
            <h3 className="service-title">GenAI as a Service</h3>
            <p className="service-description">
              We offer GenAI as a Service, bringing the power of generative artificial intelligence to your business with customizable solutions. Whether you're looking to enhance customer experiences, automate content creation, or improve decision-making processes.
            </p>
          </div>

          <div className="service-card fade-in-up">
            <span className="service-icon">⚙️</span>
            <h3 className="service-title">AWS Managed Services</h3>
            <p className="service-description">
              We provide AWS Managed Services to help businesses optimize and maintain their cloud environments. Our expert team handles the complexities of AWS management, allowing you to focus on your core business while we ensure your infrastructure runs smoothly.
            </p>
          </div>

          <div className="service-card fade-in-up">
            <span className="service-icon">💻</span>
            <h3 className="service-title">Custom Application Development</h3>
            <p className="service-description">
              We specialize in Custom Cloud Application Development, creating customized software solutions that align with your requirements. Our team of developers works closely with you to design, build, and deploy applications that drive business growth.
            </p>
          </div>

          <div className="service-card fade-in-up">
            <span className="service-icon">🔒</span>
            <h3 className="service-title">DevOps & Security</h3>
            <p className="service-description">
              Our DevOps excellence ensures seamless integration and deployment while maintaining the highest security standards. We implement robust CI/CD pipelines and comprehensive security measures to protect your digital assets.
            </p>
          </div>

          <div className="service-card fade-in-up">
            <span className="service-icon">📊</span>
            <h3 className="service-title">Data Analytics & Insights</h3>
            <p className="service-description">
              Transform your data into actionable insights with our advanced analytics solutions. We help you harness the power of your data to make informed decisions and drive strategic business outcomes.
            </p>
          </div>
        </div>
      </section>

      <section id="why-choose" className="why-choose">
        <div className="why-choose-container">
          <h2 className="section-title">Why Choose SL Tech Solutions as Your Technology Partner?</h2>
          <p className="services-subtitle">
            SL Tech Solutions is your trusted technology partner committed to progress, innovation, and safety. With emphasis on versatility, rigorous security measures, and full compliance with industry standards, we empower your business to stay ahead in the digital age.
          </p>
          
          <div className="why-choose-grid">
            <div className="why-card">
              <div className="why-icon">🎯</div>
              <h3 className="why-title">Tailored Solutions</h3>
              <p className="why-description">
                Our customized technology services offer unmatched flexibility, cost-efficiency, and performance optimization, ensuring your systems run smoothly and securely.
              </p>
            </div>
            
            <div className="why-card">
              <div className="why-icon">🔧</div>
              <h3 className="why-title">Expert Guidance</h3>
              <p className="why-description">
                Choose SL Tech Solutions for expert guidance, continuous support, and long-term adaptable technology infrastructure that grows with your business.
              </p>
            </div>
            
            <div className="why-card">
              <div className="why-icon">🛡️</div>
              <h3 className="why-title">Security & Compliance</h3>
              <p className="why-description">
                We maintain rigorous security measures and full compliance with industry standards to protect your business and ensure regulatory adherence.
              </p>
            </div>
            
            <div className="why-card">
              <div className="why-icon">📈</div>
              <h3 className="why-title">Scalable Growth</h3>
              <p className="why-description">
                Our solutions are designed to scale with your business, providing the flexibility and performance you need as you grow and evolve.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-container">
          <div className="contact-info fade-in-up">
            <h2>Let's Build Something Amazing Together</h2>
            <p style={{color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8'}}>
              Ready to transform your business with cutting-edge technology solutions? Our team of experts is here to help you navigate the digital landscape and achieve your goals.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <strong>Email:</strong><br />
                  <span>info@sltechsolutions.com</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <strong>Phone:</strong><br />
                  <span>+91 (555) 123-4567</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <strong>Location:</strong><br />
                  <span>India</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form fade-in-up">
            <div className="contact-form-container">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleFormChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="service">Service Interest</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleFormChange}
                >
                  <option value="">Select a service</option>
                  <option value="aws-consulting">AWS Consulting</option>
                  <option value="genai">GenAI Services</option>
                  <option value="managed-services">Managed Services</option>
                  <option value="custom-development">Custom Development</option>
                  <option value="devops">DevOps & Security</option>
                  <option value="analytics">Data Analytics</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Project Details</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleFormChange}
                  placeholder="Tell us about your project requirements and goals..."
                />
              </div>
              <button onClick={handleFormSubmit} className="cta-primary" style={{width: '100%', border: 'none', cursor: 'pointer'}}>
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="newsletter" className="newsletter">
        <div className="newsletter-container">
          <h2>Stay Updated with SL Tech Solutions</h2>
          <p>Subscribe to our newsletter to receive the latest news, insights, and exclusive offers directly in your inbox.</p>
          <div className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
            />
            <button onClick={handleNewsletterSubmit}>Subscribe</button>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#why-choose">Why Choose Us</a>
            <a href="#contact">Contact</a>
            <a href="#newsletter">Newsletter</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
          <div style={{display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem'}}>
            <a href="#" style={{color: 'var(--secondary-blue)', fontSize: '1.5rem', transition: 'transform 0.3s ease', textDecoration: 'none'}}>LinkedIn</a>
            <a href="#" style={{color: 'var(--secondary-blue)', fontSize: '1.5rem', transition: 'transform 0.3s ease', textDecoration: 'none'}}>Twitter</a>
            <a href="#" style={{color: 'var(--secondary-blue)', fontSize: '1.5rem', transition: 'transform 0.3s ease', textDecoration: 'none'}}>GitHub</a>
            <a href="#" style={{color: 'var(--secondary-blue)', fontSize: '1.5rem', transition: 'transform 0.3s ease', textDecoration: 'none'}}>Email</a>
          </div>
          <p style={{color: 'var(--text-secondary)'}}>© 2025 SL Tech Solutions Pvt Ltd. All rights reserved.</p>
          <p style={{color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.9rem'}}>Transforming businesses through innovative technology solutions</p>
        </div>
      </footer>
    </div>
  );
};

export default SLTechSolutions;