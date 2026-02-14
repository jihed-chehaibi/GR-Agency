'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Mail, MessageCircle, Send, CheckCircle2, Phone, Clock, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export default function ContactPage() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      company: formData.get('company'),
      budget: formData.get('budget'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setIsSuccess(true);
        toast.success(t.contact.form.successMessage);
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      toast.error(t.contact.form.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen">
      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="pt-40 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#C6A85A10_0%,_transparent_70%)]" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#C6A85A] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Get In Touch</span>
            <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-none">
              Let's build your <br/><span className="text-[#C6A85A] italic font-light">Empire.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              {t.contact.hero.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT --- */}
      <section className="pb-40 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 max-w-7xl mx-auto">
            
            {/* Form Side (3/5) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-xl relative overflow-hidden group">
                {/* Décoration subtile */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C6A85A]/5 blur-3xl rounded-full" />
                
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20"
                  >
                    <div className="w-24 h-24 bg-[#C6A85A]/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-[#C6A85A]/50">
                      <CheckCircle2 className="w-12 h-12 text-[#C6A85A]" />
                    </div>
                    <h3 className="text-4xl font-black mb-4 uppercase">{t.contact.form.success}</h3>
                    <p className="text-xl text-gray-400 mb-10 font-light">{t.contact.form.successMessage}</p>
                    <Button
                      onClick={() => setIsSuccess(false)}
                      className="bg-white text-black hover:bg-[#C6A85A] transition-colors px-10 py-6 rounded-xl font-bold"
                    >
                      Send another message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#C6A85A] font-bold ml-1">Full Name</label>
                        <Input
                          name="name"
                          placeholder="John Doe"
                          required
                          className="h-14 bg-white/5 border-white/10 focus:border-[#C6A85A] focus:ring-1 focus:ring-[#C6A85A] rounded-xl transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#C6A85A] font-bold ml-1">Email Address</label>
                        <Input
                          name="email"
                          type="email"
                          placeholder="john@company.com"
                          required
                          className="h-14 bg-white/5 border-white/10 focus:border-[#C6A85A] focus:ring-1 focus:ring-[#C6A85A] rounded-xl transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#C6A85A] font-bold ml-1">Company</label>
                        <Input
                          name="company"
                          placeholder="Your Brand"
                          required
                          className="h-14 bg-white/5 border-white/10 focus:border-[#C6A85A] focus:ring-1 focus:ring-[#C6A85A] rounded-xl transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#C6A85A] font-bold ml-1">Project Budget</label>
                        <Select name="budget" required>
                          <SelectTrigger className="h-14 bg-white/5 border-white/10 focus:border-[#C6A85A] rounded-xl">
                            <SelectValue placeholder="Select range" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#121212] border-white/10 text-white">
                            <SelectItem value="small">{t.contact.form.budgetOptions.small}</SelectItem>
                            <SelectItem value="medium">{t.contact.form.budgetOptions.medium}</SelectItem>
                            <SelectItem value="large">{t.contact.form.budgetOptions.large}</SelectItem>
                            <SelectItem value="xlarge">{t.contact.form.budgetOptions.xlarge}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[#C6A85A] font-bold ml-1">Message</label>
                      <Textarea
                        name="message"
                        placeholder="Tell us about your goals..."
                        required
                        rows={5}
                        className="bg-white/5 border-white/10 focus:border-[#C6A85A] rounded-xl transition-all resize-none p-4"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-16 bg-[#C6A85A] text-black hover:bg-white transition-all duration-500 rounded-xl font-black uppercase tracking-[0.2em] group shadow-[0_10px_30px_rgba(198,168,90,0.2)]"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 border-2 border-black border-t-transparent animate-spin rounded-full" />
                          {t.contact.form.sending}
                        </div>
                      ) : (
                        <>
                          {t.contact.form.submit}
                          <Send className="ml-3 w-5 h-5 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Info Side (2/5) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 space-y-10"
            >
              <div>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-8 italic">Contact <span className="text-[#C6A85A]">Details</span></h3>
                
                <div className="space-y-8">
                  <div className="group flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#C6A85A] group-hover:text-black transition-all duration-500">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Our Location</p>
                      <p className="text-gray-300 font-light leading-relaxed">{t.contact.info.address}</p>
                    </div>
                  </div>

                  <div className="group flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#C6A85A] group-hover:text-black transition-all duration-500">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">Direct Email</p>
                      <a href="mailto:contact@gragency.com" className="text-xl text-white hover:text-[#C6A85A] transition-colors font-medium">
                        {t.contact.info.email}
                      </a>
                    </div>
                  </div>

                  <div className="group flex items-start gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#C6A85A] group-hover:text-black transition-all duration-500">
                      <MessageCircle size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-1">WhatsApp Business</p>
                      <a 
                        href="https://wa.me/" 
                        className="inline-flex items-center gap-2 text-[#C6A85A] hover:text-white transition-colors text-lg font-bold"
                      >
                        Start Conversation <Globe size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours Card */}
              <div className="p-8 rounded-3xl bg-gradient-to-br from-[#C6A85A]/10 to-transparent border border-[#C6A85A]/20">
                <div className="flex items-center gap-3 mb-4 text-[#C6A85A]">
                  <Clock size={20} />
                  <span className="font-bold uppercase tracking-widest text-xs">Availability</span>
                </div>
                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  Our strategic team operates on Dubai Standard Time (GST). We typically respond to new inquiries within <span className="text-white font-bold">4-6 hours</span>.
                </p>
              </div>

            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}