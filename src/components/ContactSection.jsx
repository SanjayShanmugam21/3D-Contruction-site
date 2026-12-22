import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, X } from 'lucide-react';
import { FRAME_URLS } from '../utils/frameLoader';

const INITIAL_FORM = {
  name: '',
  email: '',
  interest: 'Private Architectural Consultation',
  message: '',
};

/**
 * Closing call-to-action banner featuring the final twilight villa frame
 * behind a dark architectural scrim, paired with an interactive inquiry modal.
 */
function ContactSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const finalFrame = FRAME_URLS[FRAME_URLS.length - 1] || '';

  const handleOpen = () => {
    setSubmitted(false);
    setError('');
    setModalOpen(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setSubmitted(true);
    setFormData(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section contact">
      <div className="section__inner">
        <div className="contact__card" data-reveal="image">
          {finalFrame && (
            <div
              className="contact__bg-image"
              style={{ backgroundImage: `url(${finalFrame})` }}
              aria-hidden="true"
            />
          )}
          <div className="contact__bg-scrim" aria-hidden="true" />

          <div className="contact__content">
            <div className="section__eyebrow" data-reveal="fade-up">
              Private Commission
            </div>
            <h2 className="contact__title" data-reveal="fade-up">
              Ready to Bring Your
              <span className="hero__title-accent"> Residence to Life?</span>
            </h2>
            <p className="contact__text" data-reveal="fade-up">
              Request full architectural floor plans, photorealistic visualization
              packages, or a private studio briefing with our design team.
            </p>

            <div className="contact__actions" data-reveal="fade-up">
              <button type="button" className="btn btn--primary" onClick={handleOpen}>
                <span>Schedule Consultation</span>
                <ArrowUpRight size={17} strokeWidth={1.6} />
              </button>

              <a href="mailto:studio@appratelier.example" className="btn btn--ghost">
                <Mail size={16} strokeWidth={1.5} />
                <span>studio@appratelier.example</span>
              </a>
            </div>

            <div className="contact__channels" data-reveal="fade-up">
              <span>
                <MapPin size={14} /> Bengaluru &middot; Global Commissions
              </span>
              <span>
                <Phone size={14} /> +91 (080) 4000 1200
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Inquiry Modal */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal__close"
              onClick={() => setModalOpen(false)}
              aria-label="Close inquiry modal"
            >
              <X size={18} />
            </button>

            {submitted ? (
              <div className="modal__success">
                <CheckCircle2 size={42} strokeWidth={1.4} className="modal__success-icon" />
                <h3>Inquiry Received</h3>
                <p>
                  Thank you for reaching out regarding Villa Nocturne. This demo form
                  confirmed your details locally &mdash; connect a backend endpoint to
                  route live inquiries.
                </p>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setModalOpen(false)}
                >
                  Close Window
                </button>
              </div>
            ) : (
              <>
                <p className="section__eyebrow">Appra Atelier</p>
                <h3 id="inquiry-modal-title" className="modal__title">
                  Request Private Briefing
                </h3>

                <form className="modal__form" onSubmit={handleSubmit} noValidate>
                  <label className="form-field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Aarav Mehta"
                      autoComplete="name"
                    />
                  </label>

                  <label className="form-field">
                    <span>Email Address</span>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      autoComplete="email"
                    />
                  </label>

                  <label className="form-field">
                    <span>Inquiry Type</span>
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                    >
                      <option>Private Architectural Consultation</option>
                      <option>Floor Plan &amp; CAD Package</option>
                      <option>Custom 3D Scroll Visualization</option>
                      <option>Material &amp; Lighting Dossier</option>
                    </select>
                  </label>

                  <label className="form-field">
                    <span>Project Notes</span>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your plot size, preferred timeline, or design goals..."
                    />
                  </label>

                  {error && <p className="form-error">{error}</p>}

                  <button type="submit" className="btn btn--primary btn--full">
                    <span>Submit Request</span>
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default ContactSection;
