
import { useState } from 'react';
import { ArrowUpRight, Send, Sparkles } from 'lucide-react';
import { services } from '../data/siteData';
import PageHero from './shared/PageHero';

const BUSINESS_EMAIL = 'weblance101@gmail.com';
const BUSINESS_PHONE = '+918260760349';
const WHATSAPP_NUMBER = '918260760349';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Weblance! I would like to discuss a project.'
)}`;

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    business: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function submit(e) {
    e.preventDefault();
    setStatus('loading');
    setError('');

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/inquiries`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Could not send inquiry. Please try again.');
      }

      setStatus('success');

      setForm({
        name: '',
        business: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
      });

    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong. Please contact us directly.');
    }
  }

  return (
    <>
      <PageHero
        eyebrow="LET'S TALK"
        title={<>Have a project<br /><em>in mind?</em></>}
        copy="Tell us a little about what you're building. We'll get back to you to understand the details and next steps."
      />

      <section className="section container contact-layout">

        <form className="contact-form" onSubmit={submit}>
          <div className="form-heading">
            <span className="eyebrow">PROJECT INQUIRY</span>
            <h2>Tell us about it<span className="yellow">.</span></h2>
          </div>

          <div className="form-grid">
            <Field label="Your name *" name="name" value={form.name} onChange={update} required />

            <Field label="Business name" name="business" value={form.business} onChange={update} />

            <Field label="Email address *" name="email" type="email" value={form.email} onChange={update} required />

            <Field label="Phone / WhatsApp" name="phone" value={form.phone} onChange={update} />

            <label>
              Service required *
              <select name="service" value={form.service} onChange={update} required>
                <option value="">Choose a service</option>
                {services.map(s => (
                  <option key={s.slug}>{s.title}</option>
                ))}
              </select>
            </label>

            <label>
              Estimated budget
              <select name="budget" value={form.budget} onChange={update}>
                <option value="">Select a range (optional)</option>
                <option>Under ₹10,000</option>
                <option>₹10,000 – ₹25,000</option>
                <option>₹25,000 – ₹50,000</option>
                <option>₹50,000 – ₹1,00,000</option>
                <option>₹1,00,000+</option>
                <option>Let's discuss</option>
              </select>
            </label>

            <label className="full-field">
              Project details *
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={update}
                placeholder="What would you like to create?"
                required
                minLength="10"
              />
            </label>
          </div>

          <button className="button submit-button" disabled={status === 'loading'}>
            {status === 'loading' ? 'Sending...' : 'Send my inquiry'}
            <Send size={17} />
          </button>

          {status === 'success' && (
            <p className="form-success">
              Thanks — your inquiry has been received.
            </p>
          )}

          {status === 'error' && (
            <p className="form-error">{error}</p>
          )}
        </form>

        <aside className="contact-aside">
          <span className="eyebrow">PREFER A DIRECT CHAT?</span>

          <h3>Let's make the first move.</h3>

          <p>Reach out through the channel that works best for you.</p>

          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            <span className="contact-icon">↗</span>
            <div>
              <small>WHATSAPP</small>
              <b>+91 8260760349</b>
            </div>
            <ArrowUpRight />
          </a>

          <a href={`mailto:${BUSINESS_EMAIL}`}>
            <span className="contact-icon">@</span>
            <div>
              <small>EMAIL</small>
              <b>{BUSINESS_EMAIL}</b>
            </div>
            <ArrowUpRight />
          </a>

          <a href={`tel:${BUSINESS_PHONE}`}>
            <span className="contact-icon">＋</span>
            <div>
              <small>PHONE</small>
              <b>+91 8260760349</b>
            </div>
            <ArrowUpRight />
          </a>

          <div className="aside-note">
            <Sparkles size={17} />
            Every good project starts with a conversation.
          </div>
        </aside>

      </section>
    </>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false
}) {
  return (
    <label>
      {label}
      <input
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        required={required}
      />
    </label>
  );
}
