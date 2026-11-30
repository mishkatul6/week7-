import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Modal from '../components/Modal';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@example.com).';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Subject is required.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

/**
 * Contact / Inquiry page with controlled inputs, validation, reset confirmation, and official YSSE channels.
 */
function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedInfo, setSubmittedInfo] = useState(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const hasFormInput = Object.values(formData).some((val) => val.trim() !== '');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedInfo) {
      setSubmittedInfo(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedInfo(null);
      return;
    }

    setSubmittedInfo({
      fullName: formData.fullName.trim(),
      subject: formData.subject.trim(),
    });
    setErrors({});
    setFormData(INITIAL_FORM);
  };

  const handleRequestReset = () => {
    if (!hasFormInput) return;
    setConfirmResetOpen(true);
  };

  const handleConfirmReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setConfirmResetOpen(false);
  };

  return (
    <div className="contact-page">
      <PageHeader
        badge="Contact &amp; Inquiry"
        title="Get in Touch With YSSE"
        subtitle="Have questions about YSSE programs, virtual internships, or partnerships? Send us an inquiry or connect through our official channels."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="section-eyebrow">Reach Us</span>
            <h2 className="section-title">Official Contact Details</h2>
            <p className="section-text">
              Connect with the Youth School for Social Entrepreneurs team in
              Dhaka or reach out via email and phone for general, HR, or
              program inquiries.
            </p>

            <div className="info-list">
              <div className="info-item">
                <h3>Office Address</h3>
                <p>
                  House 6, Road 3, Senpara Parbata, Mirpur 10, Dhaka 1216,
                  Bangladesh
                </p>
              </div>
              <div className="info-item">
                <h3>Email Addresses</h3>
                <p>ysseglobal@gmail.com &bull; ysse.hrd@gmail.com</p>
              </div>
              <div className="info-item">
                <h3>Phone</h3>
                <p>+880 1770-243987 &bull; +880 1716-222537</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h2>Send an Inquiry</h2>

            {submittedInfo && (
              <div className="alert alert-success" role="status">
                <strong>Thank you, {submittedInfo.fullName}!</strong> Your
                inquiry regarding &ldquo;{submittedInfo.subject}&rdquo; has been
                validated in your browser and the form has been cleared. For
                direct follow-up, you may also write to{' '}
                <a href="mailto:ysseglobal@gmail.com">ysseglobal@gmail.com</a>.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="inquiry-form">
              <div className="form-group">
                <label htmlFor="fullName" className="form-label">
                  Full Name <span className="required-mark">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className={`form-input ${errors.fullName ? 'is-invalid' : ''}`}
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                />
                {errors.fullName && (
                  <p id="fullName-error" className="field-error">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address <span className="required-mark">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="field-error">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject <span className="required-mark">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={`form-input ${errors.subject ? 'is-invalid' : ''}`}
                  placeholder="What is your inquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'subject-error' : undefined}
                />
                {errors.subject && (
                  <p id="subject-error" className="field-error">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message <span className="required-mark">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  className={`form-input form-textarea ${
                    errors.message ? 'is-invalid' : ''
                  }`}
                  placeholder="Write your message here (minimum 10 characters)..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="form-actions">
                <Button type="submit" variant="primary" size="lg">
                  Submit Inquiry
                </Button>
                {hasFormInput && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    onClick={handleRequestReset}
                  >
                    Clear Form
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <Modal
        isOpen={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Clear Inquiry Form?"
        badge="Confirmation"
        footer={
          <div className="modal-actions-row">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirmResetOpen(false)}
            >
              Keep Editing
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmReset}>
              Yes, Clear Form
            </Button>
          </div>
        }
      >
        <p>
          Are you sure you want to clear all entered fields in your inquiry form?
        </p>
      </Modal>
    </div>
  );
}

export default Contact;
