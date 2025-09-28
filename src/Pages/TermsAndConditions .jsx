import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const TermsAndConditions = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Terms & Conditions</h2>
      <p className="text-muted text-center mb-5">
        Please read these terms and conditions carefully before using our website and services.
      </p>

      {/* Section 1 */}
      <div className="mb-4">
        <h5 className="fw-bold">1. Acceptance of Terms</h5>
        <p>
          By accessing and using our website, you agree to comply with and be bound by these terms and conditions. 
          If you do not agree, please do not use our services.
        </p>
      </div>

      {/* Section 2 */}
      <div className="mb-4">
        <h5 className="fw-bold">2. Use of Services</h5>
        <p>
          You agree to use our services only for lawful purposes and in a way that does not infringe the rights of others 
          or restrict their use of the website.
        </p>
      </div>

      {/* Section 3 */}
      <div className="mb-4">
        <h5 className="fw-bold">3. User Accounts</h5>
        <p>
          If you create an account, you are responsible for maintaining the confidentiality of your login information 
          and all activities under your account.
        </p>
      </div>

      {/* Section 4 */}
      <div className="mb-4">
        <h5 className="fw-bold">4. Intellectual Property</h5>
        <p>
          All content on this website, including text, images, and logos, is the property of our company and protected by copyright laws. 
          You may not reproduce or distribute without permission.
        </p>
      </div>

      {/* Section 5 */}
      <div className="mb-4">
        <h5 className="fw-bold">5. Limitation of Liability</h5>
        <p>
          We are not liable for any damages or losses resulting from the use of our website or services. 
          Use at your own risk.
        </p>
      </div>

      {/* Section 6 */}
      <div className="mb-4">
        <h5 className="fw-bold">6. Termination</h5>
        <p>
          We reserve the right to suspend or terminate your access if you violate these terms and conditions.
        </p>
      </div>

      {/* Section 7 */}
      <div className="mb-4">
        <h5 className="fw-bold">7. Changes to Terms</h5>
        <p>
          We may update these Terms & Conditions at any time. Continued use of our services after changes 
          indicates your acceptance of the updated terms.
        </p>
      </div>

      {/* Contact Info */}
      <div className="card shadow p-4 mt-4">
        <h5 className="fw-bold">Contact Us</h5>
        <p>If you have questions about these Terms & Conditions, please contact us:</p>
        <ul className="list-unstyled">
          <li><b>Email:</b> support@example.com</li>
          <li><b>Phone:</b> +91 98765 43210</li>
          <li><b>Address:</b> 123 Street, City, India</li>
        </ul>
      </div>
    </div>
  );
};

export default TermsAndConditions;
