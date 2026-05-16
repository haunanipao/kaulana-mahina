import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';

export const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const FORMSPREE_URL = 'https://formspree.io/f/mykoaony';
    
    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' });
      } else {
        alert('There was an issue sending your message. Please try again.');
      }
    } catch (error) {
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 px-5 md:py-40 md:px-10 z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-8xl font-brand tracking-[0.2em] text-white uppercase mb-10">
            Get in Touch
          </h2>
          <p className="text-white/70 font-body text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            Have questions about the lunar cycles or want to collaborate? Reach out below.
          </p>
        </div>

        <div className="ui-glass-base p-10 md:p-15 rounded-[3rem] border-white/10 bg-white/5 shadow-[0_0_60px_rgba(212,80,150,0.15)]">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-15 text-center animate-in fade-in zoom-in duration-500">
              <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-8 border border-green-500/50 shadow-[0_0_40px_rgba(34,197,94,0.4)]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-12 h-12">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h3 className="text-4xl font-brand tracking-widest text-white mb-6 uppercase">Message Sent!</h3>
              <p className="text-white/70 font-body text-xl md:text-2xl mb-10">Thank you for reaching out. We'll get back to you as soon as possible.</p>
              <Button 
                label="Mahalo"
                variant="ghost" 
                size="lg"
                onClick={() => setIsSubmitted(false)}
              />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <Label htmlFor="firstName" className="text-white/90 font-body text-lg md:text-xl tracking-wider ml-2">First Name</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    placeholder="First"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-white/10 text-white focus:border-[var(--color-accent-soft)] transition-all rounded-2xl h-16 px-6 text-lg md:text-xl font-body placeholder:text-white/50"
                  />
                </div>
                <div className="space-y-4">
                  <Label htmlFor="lastName" className="text-white/90 font-body text-lg md:text-xl tracking-wider ml-2">Last Name</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    placeholder="Last"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="bg-white/5 border-white/10 text-white focus:border-[var(--color-accent-soft)] transition-all rounded-2xl h-16 px-6 text-lg md:text-xl font-body placeholder:text-white/50"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label htmlFor="email" className="text-white/90 font-body text-lg md:text-xl tracking-wider ml-2">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="hello@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border-white/10 text-white focus:border-[var(--color-accent-soft)] transition-all rounded-2xl h-16 px-6 text-lg md:text-xl font-body placeholder:text-white/50"
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="subject" className="text-white/90 font-body text-lg md:text-xl tracking-wider ml-2">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="What is this about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border-white/10 text-white focus:border-[var(--color-accent-soft)] transition-all rounded-2xl h-16 px-6 text-lg md:text-xl font-body placeholder:text-white/50"
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="message" className="text-white/90 font-body text-lg md:text-xl tracking-wider ml-2">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="What do you want to say?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="min-h-[200px] bg-white/5 border-white/10 text-white focus:border-[var(--color-accent-soft)] transition-all rounded-2xl px-6 py-5 text-lg md:text-xl font-body resize-none placeholder:text-white/50"
                />
              </div>

              <div className="pt-5">
                <Button 
                  type="submit" 
                  label={isSubmitting ? 'Sending...' : 'Send'}
                  variant="ghost"
                  size="lg"
                  className="w-full !text-white !border-[var(--color-accent-soft)]/50 !bg-[var(--color-accent-soft)]/10 hover:!bg-[var(--color-accent-soft)]/20 shadow-[0_0_40px_rgba(212,80,150,0.2)] hover:shadow-[0_0_60px_rgba(212,80,150,0.5)] h-20 rounded-2xl text-xl md:text-2xl tracking-[0.2em] transition-all duration-500 uppercase font-brand"
                />
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
