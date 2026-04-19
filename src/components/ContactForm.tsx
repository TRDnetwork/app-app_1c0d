// PERF: Split from monolithic index.html
// PERF: Add form validation with Zod in real implementation
// PERF: Add explicit error states
// MOBILE: Enhanced touch targets, improved focus states, and responsive layout
import { useState } from 'react';
import { motion } from 'framer-motion';
import DOMPurify from 'isomorphic-dompurify';

type FormData = {
  name: string;
  email: string;
  message: string;
};

type Errors = {
  name?: string;
  email?: string;
  message?: string;
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState('');
  const [isRateLimited, setIsRateLimited] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = (): Errors => {
    const newErrors: Errors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.message) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus('Sending...');
    setErrors({});
    try {
      const cleanData = {
        ...formData,
        message: DOMPurify.sanitize(formData.message),
      };
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanData),
      });
      const result = await res.json();
      if (res.status === 429) {
        setIsRateLimited(true);
        setStatus('');
      } else if (res.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus(`Error: ${result.error || 'Unknown error'}`);
      }
    } catch (err: any) {
      setStatus(`Network error: ${err.message}`);
    }
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Get In <span className="text-accent">Touch</span>
        </motion.h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <input type="text" name="bot-field" className="hidden" aria-hidden="true" />
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-4 bg-surface border border-[#2d2d3a] rounded-lg text-white placeholder-text_dim focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface min-h-12"
              autoComplete="name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-4 bg-surface border border-[#2d2d3a] rounded-lg text-white placeholder-text_dim focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface min-h-12"
              autoComplete="email"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="w-full p-4 bg-surface border border-[#2d2d3a] rounded-lg text-white placeholder-text_dim focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface min-h-32"
              autoComplete="off"
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-4 btn-primary min-h-12"
          >
            Send Message
          </button>
          {isRateLimited && <p className="text-yellow-500 text-sm">Too many attempts. Please try again later.</p>}
          {status && <p className={`text-sm ${status.includes('success') ? 'text-green-500' : 'text-red-500'}`}>{status}</p>}
        </form>
      </div>
    </section>
  );
}