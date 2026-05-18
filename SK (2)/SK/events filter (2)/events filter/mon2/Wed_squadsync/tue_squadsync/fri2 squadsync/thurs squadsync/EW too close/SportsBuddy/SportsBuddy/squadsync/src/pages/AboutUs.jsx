import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles.css";
import logo from "../assets/squadsync.png";

function AboutUs() {
  return (
    <div className="about-container">
      <Header />

      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <h1 className="about-hero-title">About SquadSync</h1>
          <p className="about-hero-subtitle">
            Revolutionizing how athletes connect, compete, and create communities
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="about-main">
        {/* Mission Section */}
        <section className="about-section about-mission">
          <div className="about-section-content">
            <img src={logo} alt="SquadSync" className="about-section-icon" />
            <div className="about-text">
              <h2>Our Mission</h2>
              <p>
                At SquadSync, our mission is to break down barriers in sports
                communities and create meaningful connections between athletes of
                all levels. We believe that every player deserves access to a
                vibrant ecosystem where they can find teammates, discover venues,
                and grow their game together.
              </p>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="about-section about-vision">
          <div className="about-section-content">
            <div className="about-text">
              <h2>Our Vision</h2>
              <p>
                We envision a world where geographical boundaries don't limit
                athletic opportunities. SquadSync is building the infrastructure
                for a global sports community—where coaches find their perfect
                teams, players discover their ideal venues, and communities thrive
                through authentic connections and shared passion for sports.
              </p>
            </div>
            <div className="about-vision-stats">
              <div className="stat-card">
                <h3>10K+</h3>
                <p>Active Players</p>
              </div>
              <div className="stat-card">
                <h3>500+</h3>
                <p>Venues</p>
              </div>
              <div className="stat-card">
                <h3>1000+</h3>
                <p>Events</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="about-section about-values">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Community</h3>
              <p>
                We foster inclusive communities where every athlete feels welcomed
                and supported in their journey.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-fire"></i>
              </div>
              <h3>Passion</h3>
              <p>
                We're driven by our love for sports and the incredible energy that
                athletes bring to the field.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-lightbulb"></i>
              </div>
              <h3>Innovation</h3>
              <p>
                We continuously evolve our platform to provide cutting-edge tools
                that enhance athletic experiences.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Trust</h3>
              <p>
                We build lasting relationships through transparency, reliability,
                and genuine commitment to our community.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-trophy"></i>
              </div>
              <h3>Excellence</h3>
              <p>
                We strive for excellence in every detail, from user experience to
                community support.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <i className="fas fa-globe"></i>
              </div>
              <h3>Accessibility</h3>
              <p>
                We ensure sports opportunities are accessible to everyone,
                regardless of background or level.
              </p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="about-section about-features">
          <h2>What Makes Us Special</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-number">01</div>
              <h3>Smart Matching</h3>
              <p>
                Our intelligent algorithm matches you with teammates and venues
                perfectly suited to your skill level and preferences.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-number">02</div>
              <h3>Real-Time Communication</h3>
              <p>
                Connect instantly with other athletes through our integrated chat
                system and never miss an opportunity.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-number">03</div>
              <h3>Venue Management</h3>
              <p>
                Discover, book, and manage venues with our comprehensive platform
                that puts control in your hands.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-number">04</div>
              <h3>Event Organization</h3>
              <p>
                Create and manage sports events effortlessly with our intuitive
                tools and real-time collaboration features.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-number">05</div>
              <h3>Community Profiles</h3>
              <p>
                Build your athletic profile, showcase your skills, and connect
                with like-minded sports enthusiasts.
              </p>
            </div>

            <div className="feature-item">
              <div className="feature-number">06</div>
              <h3>Ratings & Reviews</h3>
              <p>
                Make informed decisions with transparent ratings and reviews from
                the sports community.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta">
          <h2>Ready to Join the Game?</h2>
          <p>
            Become part of the fastest-growing sports networking platform and
            connect with your perfect team today.
          </p>
          <div className="about-buttons">
            <Link to="/register" className="btn-primary">
              Get Started
            </Link>
            <Link to="/" className="btn-secondary">
              Explore
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default AboutUs;
