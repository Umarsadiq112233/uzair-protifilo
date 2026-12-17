'use client';
import { useState } from 'react';
import { Send, MapPin, Mail, User, Linkedin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal, { Stagger, StaggerItem } from './Reveal';
import Magnetic from './Magnetic';
import { LinkedinIcon } from './Icons';
import { site } from '@/lib/data';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field = 'w-full rounded-xl border border-line bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white outline-none transition-all placeholder:text-slate-500 focus:border-brand-amber/70 focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(245,158,11,0.12)]';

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

  const items = [
    { Icon: Mail, text: site.email, href: site.email ? `mailto:${site.email}` : undefined },
    { Icon: Linkedin, text: 'LinkedIn: Muhammad Uzair', href: site.linkedin },
    { Icon: MapPin, text: site.location },
  ].filter((i) => i.text);

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="mx-auto grid max-w-5xl items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading align="left" label="Contact" title="Get In Touch" sub="Want to launch or scale your Amazon business? Let's talk!" />
            <Stagger className="mt-8 space-y-5" delay={0.2}>
              {items.map(({ Icon, text, href }) => (
                <StaggerItem key={text} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-gold/20 to-brand-amber/20 text-brand-gold"><Icon size={18} /></span>
                  {href ? <a href={href} className="text-sm text-slate-200 transition-colors hover:text-brand-gold">{text}</a> : <span className="text-sm text-slate-200">{text}</span>}
                </StaggerItem>
              ))}
              <StaggerItem className="flex items-center gap-3 pt-2">
                {[{ I: LinkedinIcon, href: site.linkedin, l: 'LinkedIn' }].map(({ I, href, l }) => (
                  <a key={l} href={href} target="_blank" rel="noopener noreferrer" aria-label={l} className="glass flex h-11 w-11 items-center justify-center !rounded-xl text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-brand-amber/60 hover:text-white"><I className="h-[18px] w-[18px]" /></a>
                ))}
              </StaggerItem>
            </Stagger>
          </div>

          <Reveal delay={0.15} x={40} y={0}>
            <form onSubmit={onSubmit} className="space-y-4">
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <label className="relative block"><span className="sr-only">Your name</span><User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" /><input name="name" required placeholder="Your Name" autoComplete="name" className={field} /></label>
              <label className="relative block"><span className="sr-only">Your email</span><Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" /><input name="email" type="email" required placeholder="Your Email" autoComplete="email" className={field} /></label>
              <label className="block"><span className="sr-only">Your message</span><textarea name="message" required rows={5} placeholder="Your Message..." className={`${field} resize-none !pl-4`} /></label>
              <Magnetic type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
                {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Send Message
              </Magnetic>
              <p role="status" aria-live="polite" className={`flex min-h-[1.25rem] items-center gap-2 text-sm ${status === 'error' ? 'text-red-400' : 'text-emerald-400'}`}>
                {status === 'sent' && <CheckCircle2 size={16} />}{status === 'error' && <AlertCircle size={16} />}{msg}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
