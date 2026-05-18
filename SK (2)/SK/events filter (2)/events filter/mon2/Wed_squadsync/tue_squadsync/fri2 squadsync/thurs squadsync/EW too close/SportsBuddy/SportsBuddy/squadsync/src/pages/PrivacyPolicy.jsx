import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles.css";

function PrivacyPolicy() {
  return (
    <div className="policy-container">
      <Header />

      {/* Hero Section */}
      <div className="policy-hero">
        <h1>Privacy Policy</h1>
        <p>Last updated: March 2026</p>
      </div>

      {/* Main Content */}
      <div className="policy-main">
        <div className="policy-content">
          <section className="policy-section">
            <h2>1. Introduction</h2>
            <p>
              Welcome to SquadSync. We are committed to protecting your privacy and ensuring you have a positive experience on our platform. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
          </section>

          <section className="policy-section">
            <h2>2. Information We Collect</h2>
            <p>We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
            <ul>
              <li><strong>Personal Data:</strong> Name, email address, phone number, postal address, and profile information</li>
              <li><strong>Payment Information:</strong> Credit card details and billing information (processed securely)</li>
              <li><strong>Profile Data:</strong> Sports preferences, skill level, location, and availability</li>
              <li><strong>Usage Information:</strong> Pages visited, time spent, and interactions with features</li>
              <li><strong>Technical Data:</strong> IP address, browser type, device information, and cookies</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect for various purposes, including:</p>
            <ul>
              <li>Providing and maintaining our services</li>
              <li>Creating and managing your account</li>
              <li>Matching you with suitable sports buddies and venues</li>
              <li>Processing transactions and sending related information</li>
              <li>Sending promotional emails and newsletters (with opt-out option)</li>
              <li>Improving our platform and user experience</li>
              <li>Responding to your inquiries and customer support</li>
              <li>Complying with legal obligations</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>4. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure. While we strive to protect your personal information, we cannot guarantee its absolute security.
            </p>
          </section>

          <section className="policy-section">
            <h2>5. Sharing Your Information</h2>
            <p>
              We do not sell, trade, or rent users' personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners and trusted affiliates for the purposes outlined above.
            </p>
          </section>

          <section className="policy-section">
            <h2>6. Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our Site and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Site.
            </p>
          </section>

          <section className="policy-section">
            <h2>7. Third-Party Links</h2>
            <p>
              Our Site may contain links to third-party websites. We are not responsible for the privacy practices of other sites. We encourage you to review the privacy policies of any third-party sites before providing your personal information.
            </p>
          </section>

          <section className="policy-section">
            <h2>8. Your Privacy Rights</h2>
            <p>Depending on your location, you may have certain rights regarding your personal data, including:</p>
            <ul>
              <li>The right to access your personal data</li>
              <li>The right to correct inaccurate data</li>
              <li>The right to request deletion of your data</li>
              <li>The right to opt-out of marketing communications</li>
              <li>The right to data portability</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>9. Children's Privacy</h2>
            <p>
              SquadSync does not knowingly collect personal information from children under the age of 13. If we become aware that a child under 13 has provided us with personal information, we will delete such information and terminate the child's account.
            </p>
          </section>

          <section className="policy-section">
            <h2>10. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <p>
              <strong>Email:</strong> privacy@squadsync.com<br />
              <strong>Phone:</strong> +1 (800) 555-PLAY<br />
              <strong>Address:</strong> 123 Sports Street, Sports City, USA 12345
            </p>
          </section>

          <section className="policy-section">
            <h2>11. Changes to This Privacy Policy</h2>
            <p>
              We reserve the right to modify this Privacy Policy at any time. Changes will be effective immediately upon posting to the Site. Your continued use of the Site following the posting of revised Privacy Policy means that you accept and agree to the changes.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
