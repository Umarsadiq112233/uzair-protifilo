'use client';
import { useState } from 'react';
import { Send, MapPin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import Reveal from './Reveal';
import Magnetic from './Magnetic';
import { LinkedinIcon } from './Icons';
import { site } from '@/lib/data';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field = 'w-full rounded-xl border border-line bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-brand-orange/70 focus:bg-white/[0.06]';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [msg, setMsg] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // honeypot
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');

    if (site.formspreeId) {
      setStatus('sending');
      try {
        const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error();
        form.reset();
        setStatus('sent');
        setMsg('Thanks! Your message was sent. I will reply soon.');
      } catch {
        setStatus('error');
        setMsg('Something went wrong. Please try again or reach out on LinkedIn.');
      }
    } else if (site.email) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      setMsg('Opening your email app to send the message…');
    } else {
      setStatus('error');
      setMsg('The contact form is not configured yet. Please message me on LinkedIn.');
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="h2">Let&apos;s grow your Amazon business</h2>
          <p className="mt-4 text-slate-400">Ready to launch or scale your Amazon business? Send me a message and I&apos;ll get back to you.</p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="glass h-full space-y-5 p-6">
              <p className="flex items-center gap-3 text-sm text-slate-300"><MapPin size={18} className="text-brand-amber" />{site.location}</p>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-slate-300 transition-colors hover:text-white"><LinkedinIcon className="h-[18px] w-[18px] text-brand-amber" />LinkedIn: Muhammad Uzair</a>
              <p className="border-t border-line pt-5 text-xs leading-relaxed text-slate-500">Typical response time: within 24 hours.</p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="glass space-y-4 p-6" noValidate={false}>
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block"><span className="sr-only">Name</span><input name="name" required placeholder="Your name" autoComplete="name" className={field} /></label>
                <label className="block"><span className="sr-only">Email</span><input name="email" type="email" required placeholder="Your email" autoComplete="email" className={field} /></label>
              </div>
              <label className="block"><span className="sr-only">Message</span><textarea name="message" required rows={5} placeholder="Tell me about your Amazon business or product idea…" className={`${field} resize-none`} /></label>
              <div className="flex flex-wrap items-center gap-4">
                <Magnetic type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
                  {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Send message
                </Magnetic>
                <p role="status" aria-live="polite" className={`flex items-center gap-2 text-sm ${status === 'error' ? 'text-red-400' : 'text-emerald-400'}`}>
                  {status === 'sent' && <CheckCircle2 size={16} />}{status === 'error' && <AlertCircle size={16} />}{msg}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
