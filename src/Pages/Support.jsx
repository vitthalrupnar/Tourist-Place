import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Support = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center fw-bold mb-4">Support</h2>
      <p className="text-center text-muted mb-5">
        Need help? Find answers to common issues below or contact our support team.
      </p>

      {/* FAQ Style Accordion */}
      <div className="accordion mb-5" id="supportAccordion">
        {/* Question 1 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              How can I report a problem with the website?
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            aria-labelledby="headingOne"
            data-bs-parent="#supportAccordion"
          >
            <div className="accordion-body">
              If you find any issue, go to the <b>Contact Us</b> page and submit the form. Our team will respond within 24 hours.
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              Who can access the admin dashboard?
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            aria-labelledby="headingTwo"
            data-bs-parent="#supportAccordion"
          >
            <div className="accordion-body">
              Only authorized administrators with valid credentials can log in and manage data on the dashboard.
            </div>
          </div>
        </div>

        {/* Question 3 */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              How do I suggest a new place to be added?
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            aria-labelledby="headingThree"
            data-bs-parent="#supportAccordion"
          >
            <div className="accordion-body">
              You can suggest new places by reaching out through the <b>Contact Us</b> page. We welcome contributions!
            </div>
          </div>
        </div>
      </div>

      {/* Contact Support Section */}
      <div className="card shadow p-4">
        <h4 className="fw-bold mb-3">Contact Support</h4>
        <p className="mb-2">If your issue is not listed above, reach out to us:</p>
        <ul className="list-unstyled">
          <li><b>Email:</b> support@example.com</li>
          <li><b>Phone:</b> +91 98765 43210</li>
          <li><b>Working Hours:</b> Mon - Fri (9:00 AM - 6:00 PM)</li>
        </ul>
        <a href="/contact" className="btn btn-primary mt-3">Go to Contact Page</a>
      </div>
    </div>
  );
};

export default Support;
