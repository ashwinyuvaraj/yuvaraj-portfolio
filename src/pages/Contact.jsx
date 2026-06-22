import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { profile } from '../data/portfolio';

const EMAILJS_SERVICE_ID = 'service_q8zvu2t';
const EMAILJS_TEMPLATE_ID = 'template_k6i4kua';
const EMAILJS_PUBLIC_KEY = '2y0NP6AdiSyA8KDtr';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  return (
    <div className="container-page py-24 lg:py-28">
      <SectionHeading
        eyebrow="Get in touch"
        title="Contact"
        description="Have a project, role, or idea in mind? I'd like to hear about it."
      />

      <div className="grid lg:grid-cols-5 gap-10 mt-12">
        {/* Contact info */}
        <div className="lg:col-span-2 space-y-4">
          <motion.a
            href={`mailto:${profile.email}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="glass-panel p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform"
          >
            <span className="w-11 h-11 rounded-lg bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender shrink-0">
              <Mail size={18} />
            </span>
            <div>
              <p className="text-xs text-violet/60 dark:text-slate/60">Email</p>
              <p className="text-sm font-medium break-all">{profile.email}</p>
            </div>
          </motion.a>

          <motion.a
            href={`tel:${profile.phone.replace(/\s/g, '')}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="glass-panel p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform"
          >
            <span className="w-11 h-11 rounded-lg bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender shrink-0">
              <Phone size={18} />
            </span>
            <div>
              <p className="text-xs text-violet/60 dark:text-slate/60">Phone</p>
              <p className="text-sm font-medium">{profile.phone}</p>
            </div>
          </motion.a>

          <motion.a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="glass-panel p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform border-violet/30"
          >
            <span className="w-11 h-11 rounded-lg bg-violet/10 dark:bg-lavender/10 flex items-center justify-center text-violet dark:text-lavender shrink-0">
              <MessageCircle size={18} />
            </span>
            <div>
              <p className="text-xs text-violet/60 dark:text-slate/60">WhatsApp</p>
              <p className="text-sm font-medium">Message directly</p>
            </div>
          </motion.a>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-3 glass-panel p-7 sm:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="text-xs font-mono text-violet/70 dark:text-slate/70 mb-1.5 block">Name</label>
              <input
                id="name" name="name" type="text" required
                value={form.name} onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-violet/5 dark:bg-lavender/5 border border-violet/20 dark:border-lavender/15 text-sm focus:outline-none focus:border-violet/60 dark:focus:border-lavender/40 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs font-mono text-violet/70 dark:text-slate/70 mb-1.5 block">Email</label>
              <input
                id="email" name="email" type="email" required
                value={form.email} onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-violet/5 dark:bg-lavender/5 border border-violet/20 dark:border-lavender/15 text-sm focus:outline-none focus:border-violet/60 dark:focus:border-lavender/40 transition-colors"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="subject" className="text-xs font-mono text-violet/70 dark:text-slate/70 mb-1.5 block">Subject</label>
            <input
              id="subject" name="subject" type="text" required
              value={form.subject} onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-violet/5 dark:bg-lavender/5 border border-violet/20 dark:border-lavender/15 text-sm focus:outline-none focus:border-violet/60 dark:focus:border-lavender/40 transition-colors"
              placeholder="What's this about?"
            />
          </div>
          <div>
            <label htmlFor="message" className="text-xs font-mono text-violet/70 dark:text-slate/70 mb-1.5 block">Message</label>
            <textarea
              id="message" name="message" rows={5} required
              value={form.message} onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-violet/5 dark:bg-lavender/5 border border-violet/20 dark:border-lavender/15 text-sm focus:outline-none focus:border-violet/60 dark:focus:border-lavender/40 transition-colors resize-none"
              placeholder="Tell me about the project, role, or idea..."
            />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60">
            {status === 'sending' ? 'Sending...' : <>Send Message <Send size={15} /></>}
          </button>

          {status === 'success' && (
            <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={16} /> Message sent — I'll reply soon.
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-sm text-red-500">
              <AlertCircle size={16} /> Something went wrong. Try email or WhatsApp directly.
            </p>
          )}
          <p className="text-[11px] font-mono text-violet/50 dark:text-slate/50">
            
          </p>
        </motion.form>
      </div>
    </div>
  );
}
