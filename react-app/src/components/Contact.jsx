import { useRef, useState } from 'react';
import { CategoryIcon, SendIcon } from './Icons';

const INQUIRY_EMAIL = 'salazar.clarisse.jem.t@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${INQUIRY_EMAIL}`;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOCIAL_LINKS = [
  {
    icon: 'facebook',
    label: 'Facebook',
    display: 'facebook.com/clarissejem.salazar',
    href: 'https://web.facebook.com/clarissejem.salazar/',
  },
  {
    icon: 'instagram',
    label: 'Instagram',
    display: 'instagram.com/clarisse_jem',
    href: 'https://www.instagram.com/clarisse_jem/',
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    display: 'linkedin.com/in/clarisse-jem-salazar',
    href: 'https://www.linkedin.com/in/clarisse-jem-salazar/',
  },
  {
    icon: 'github',
    label: 'GitHub',
    display: 'github.com/jemslzr',
    href: 'https://github.com/jemslzr',
  },
];

export default function Contact({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim() || `Portfolio Inquiry from ${trimmedName}`;
    const trimmedMessage = formData.message.trim();

    const nextErrors = {};
    if (!trimmedName) nextErrors.name = 'Please enter your full name.';
    if (!trimmedEmail) nextErrors.email = 'Please enter your email address.';
    else if (!EMAIL_PATTERN.test(trimmedEmail))
      nextErrors.email = 'Please enter a valid email address.';
    if (!trimmedMessage) nextErrors.message = 'Please write a short message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setErrors({});
    setIsSending(true);
    setStatusMessage('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _subject: trimmedSubject,
          _replyto: trimmedEmail,
          message: trimmedMessage,
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === false || result.success === 'false') {
        throw new Error(result.message || 'Email service returned an error.');
      }

      setStatusMessage(
        `Your inquiry has been sent to ${INQUIRY_EMAIL}! Thank you for reaching out — I'll reply soon.`
      );
      setFormData({ name: '', email: '', subject: '', message: '' });
      onSubmitSuccess(trimmedName);
    } catch (err) {
      const mailtoSubject = encodeURIComponent(trimmedSubject);
      const mailtoBody = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
      );
      window.location.href = `mailto:${INQUIRY_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
      setStatusMessage(
        `Opening your email app to send this inquiry directly to ${INQUIRY_EMAIL}.`
      );
    } finally {
      setIsSending(false);
      setTimeout(() => setStatusMessage(''), 7000);
    }
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-header fade-up">
          <p className="section-eyebrow">08 / Let&apos;s Connect</p>
          <h2 className="section-title">
            Get in <em>Touch</em>
          </h2>
        </div>

        <div className="contact-wrap">
          <div className="contact-info-card fade-up">
            <h3>Let&apos;s Work Together</h3>
            <p>
              Whether you have a project in mind, a collaboration opportunity,
              or just want to connect — I&apos;d love to hear from you!
            </p>
            <div className="contact-detail">
              {SOCIAL_LINKS.map((item) => (
                <div className="contact-item" key={item.label}>
                  <div className="contact-item-icon" aria-hidden="true">
                    <CategoryIcon name={item.icon} size={17} />
                  </div>
                  <div>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.7rem',
                        fontFamily: 'var(--ff-mono)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {item.label}
                    </span>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {item.display}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-form-card fade-up">
            <form
              id="contactForm"
              className="contact-form"
              action={`https://formsubmit.co/${INQUIRY_EMAIL}`}
              method="POST"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="form-row">
                <div className="field-group">
                  <label htmlFor="fname">Full Name *</label>
                  <input
                    ref={nameRef}
                    type="text"
                    id="fname"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby="fnameError"
                    required
                  />
                  <span className="field-error" id="fnameError" role="alert">
                    {errors.name || ''}
                  </span>
                </div>

                <div className="field-group">
                  <label htmlFor="femail">Email Address *</label>
                  <input
                    ref={emailRef}
                    type="email"
                    id="femail"
                    name="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby="femailError"
                    required
                  />
                  <span className="field-error" id="femailError" role="alert">
                    {errors.email || ''}
                  </span>
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="fsubject">Subject</label>
                <input
                  type="text"
                  id="fsubject"
                  name="subject"
                  placeholder="What's this about?"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="field-group">
                <label htmlFor="fmessage">Message *</label>
                <textarea
                  ref={messageRef}
                  id="fmessage"
                  name="message"
                  placeholder="Tell me about your project or say hello..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby="fmessageError"
                  required
                />
                <span className="field-error" id="fmessageError" role="alert">
                  {errors.message || ''}
                </span>
              </div>

              <div className="form-submit">
                <button type="submit" className="btn-primary" disabled={isSending}>
                  {isSending ? 'Sending...' : 'Send Message'} <SendIcon />
                </button>
              </div>

              {statusMessage && (
                <div
                  id="formSuccess"
                  className="form-success"
                  style={{ display: 'block' }}
                  role="status"
                  aria-live="polite"
                >
                  {statusMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
