import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles.css";

function TermsConditions() {
  return (
    <div className="policy-container">
      <Header />

      {/* Hero Section */}
      <div className="policy-hero">
        <h1>Terms & Conditions</h1>
        <p>Last updated: March 2026</p>
      </div>

      {/* Main Content */}
      <div className="policy-main">
        <div className="policy-content">
          <section className="policy-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the SquadSync platform, you accept and agree to be bound by the terms and conditions of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="policy-section">
            <h2>2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on the SquadSync platform for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul>
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software</li>
              <li>Transmit or distribute any content that is illegal or harmful</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Harass, abuse, or harm other users</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>3. Disclaimer</h2>
            <p>
              The materials on the SquadSync platform are provided on an 'as is' basis. SquadSync makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section className="policy-section">
            <h2>4. Limitations</h2>
            <p>
              In no event shall SquadSync or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the SquadSync platform, even if SquadSync or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section className="policy-section">
            <h2>5. Accuracy of Materials</h2>
            <p>
              The materials appearing on the SquadSync platform could include technical, typographical, or photographic errors. SquadSync does not warrant that any of the materials on its platform are accurate, complete, or current. SquadSync may make changes to the materials contained on its platform at any time without notice.
            </p>
          </section>

          <section className="policy-section">
            <h2>6. Materials and Content</h2>
            <p>
              The materials on SquadSync's platform are protected by copyright law and international treaties. You must not reproduce, distribute, transmit, or display protected content without SquadSync's prior written permission. We retain all rights to our materials and content.
            </p>
          </section>

          <section className="policy-section">
            <h2>7. User Accounts</h2>
            <p>
              When you create an account on SquadSync, you are responsible for maintaining the confidentiality of your password and account information. You agree to accept responsibility for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section className="policy-section">
            <h2>8. User Conduct</h2>
            <p>
              Users agree not to engage in any conduct that restricts or inhibits anyone's use or enjoyment of the SquadSync platform. Specifically:
            </p>
            <ul>
              <li>No harassment, abuse, or threats toward other users</li>
              <li>No posting of obscene, defamatory, or offensive content</li>
              <li>No spam or unsolicited promotion</li>
              <li>No impersonation or false representation</li>
              <li>No violation of intellectual property rights</li>
              <li>No malicious activities including hacking or viruses</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>9. Payment Terms</h2>
            <p>
              All fees and charges are exclusive of applicable federal, state, and local taxes, unless stated otherwise. You are responsible for paying any and all applicable taxes related to your purchase. SquadSync reserves the right to change its fees at any time with 30 days' notice.
            </p>
          </section>

          <section className="policy-section">
            <h2>10. Limitation of Liability</h2>
            <p>
              In no event will SquadSync, its affiliates, or their respective stockholders, members, directors, officers, employees, consultants, agents, or suppliers be liable to you or any third party for any indirect, incidental, special, consequential, punitive, or exemplary damages, regardless of the cause of action.
            </p>
          </section>

          <section className="policy-section">
            <h2>11. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless SquadSync and its officers, directors, employees, and agents from any claims, damages, losses, or expenses, including reasonable attorneys' fees, arising out of your use of the SquadSync platform or violation of these Terms and Conditions.
            </p>
          </section>

          <section className="policy-section">
            <h2>12. Termination</h2>
            <p>
              SquadSync reserves the right to terminate or suspend your account and access to the platform at any time, for any reason, without notice or liability. You may terminate your account at any time by contacting our support team.
            </p>
          </section>

          <section className="policy-section">
            <h2>13. Changes to Terms</h2>
            <p>
              SquadSync reserves the right to modify these Terms and Conditions at any time. Your continued use of the platform following such modifications constitutes your acceptance of the updated terms.
            </p>
          </section>

          <section className="policy-section">
            <h2>14. Governing Law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section className="policy-section">
            <h2>15. Contact Information</h2>
            <p>
              If you have any questions about these Terms and Conditions, please contact us at:
            </p>
            <p>
              <strong>Email:</strong> info@squadsync.com<br />
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default TermsConditions;
