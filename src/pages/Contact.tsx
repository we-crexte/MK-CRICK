import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, ChevronDown, CheckCircle2 } from 'lucide-react';
import React, { useState } from 'react';
import { cn } from '@/src/lib/utils';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    { q: "Is there a free trial?", a: "Yes! We offer a complimentary evaluation session. Please contact us via the form or WhatsApp to book yours." },
    { q: "What age groups do you train?", a: "We believe cricket is for everyone. We train all age groups starting from Under-10 foundation levels up to senior professional players." },
    { q: "Do you offer individual coaching?", a: "Yes, we specialize in 1-to-1 private sessions for intensive skill development in batting, bowling, and wicket-keeping." }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      {/* 1. PAGE HERO */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 faint-pitch-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">Get in Touch</h1>
          <p className="text-xl text-white/70 font-sans italic max-w-2xl mx-auto">
            "We'd love to hear from you. Reach out for a free trial session and start your journey today."
          </p>
        </div>
      </section>

      {/* 2. CONTACT LAYOUT */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* LEFT — Enquiry Form */}
            <motion.div 
               initial={{ x: -20, opacity: 0 }}
               whileInView={{ x: 0, opacity: 1 }}
               viewport={{ once: true }}
               className="bg-white p-10 md:p-14 rounded-[32px] shadow-2xl border border-light-gray relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              
              <h2 className="text-4xl font-heading text-primary mb-10">Enquiry Form</h2>
              
              {submitted ? (
                <div className="py-20 text-center flex flex-col items-center">
                   <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                   </div>
                   <h3 className="text-3xl font-heading text-primary mb-4">Message Received!</h3>
                   <p className="text-dark/60 italic max-w-sm mb-10">
                      Thank you for reaching out. A member of the MK Team will get back to you within 24 hours.
                   </p>
                   <button onClick={() => setSubmitted(false)} className="btn-primary">Send Another Enquiry</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-extrabold uppercase tracking-widest text-dark/40">Full Name</label>
                       <input required type="text" className="w-full bg-light-gray/50 border border-transparent focus:border-primary-light focus:bg-white rounded-xl px-5 py-3.5 text-sm transition-all outline-none" placeholder="e.g. Rahul Sharma" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-extrabold uppercase tracking-widest text-dark/40">Age</label>
                       <input required type="number" className="w-full bg-light-gray/50 border border-transparent focus:border-primary-light focus:bg-white rounded-xl px-5 py-3.5 text-sm transition-all outline-none" placeholder="e.g. 14" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-extrabold uppercase tracking-widest text-dark/40">Phone Number</label>
                       <input required type="tel" className="w-full bg-light-gray/50 border border-transparent focus:border-primary-light focus:bg-white rounded-xl px-5 py-3.5 text-sm transition-all outline-none" placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-extrabold uppercase tracking-widest text-dark/40">Email Address</label>
                       <input required type="email" className="w-full bg-light-gray/50 border border-transparent focus:border-primary-light focus:bg-white rounded-xl px-5 py-3.5 text-sm transition-all outline-none" placeholder="rahul@example.com" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-dark/40">Program Interested In</label>
                    <select className="w-full bg-light-gray/50 border border-transparent focus:border-primary-light focus:bg-white rounded-xl px-5 py-3.5 text-sm transition-all outline-none appearance-none">
                      <option>Indoor Cricket</option>
                      <option>Outdoor Cricket</option>
                      <option>Batting Specialized</option>
                      <option>Bowling Specialized</option>
                      <option>Fielding Specialized</option>
                      <option>Fitness Training</option>
                      <option>Body Transformation</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-extrabold uppercase tracking-widest text-dark/40">Message</label>
                    <textarea className="w-full bg-light-gray/50 border border-transparent focus:border-primary-light focus:bg-white rounded-xl px-5 py-3.5 text-sm transition-all outline-none min-h-[120px]" placeholder="Ask about admissions, batch timings, or trial sessions..."></textarea>
                  </div>

                  <button type="submit" className="btn-accent w-full group py-4 text-lg font-heading shadow-xl">
                    Send Enquiry <Send className="inline-block w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  
                  <p className="text-center text-[10px] font-bold text-dark/30 uppercase tracking-[0.2em] mt-8">
                     * We'll get back to you within 24 hours
                  </p>
                </form>
              )}
            </motion.div>

            {/* RIGHT — Contact Info */}
            <div className="space-y-8">
              <h2 className="text-4xl font-heading text-primary">Academy Info</h2>
              
              <div className="grid gap-6">
                {[
                  { icon: MapPin, title: 'Ground Location', text: 'Central Ground, Near Central Jail, Court Naka, Thane (West) — 400601' },
                  { icon: Mail, title: 'Email Address', text: 'mkcricketacademy20@gmail.com' },
                  { icon: Phone, title: 'Call/WhatsApp', text: '+91 70210 50443' },
                  { icon: Clock, title: 'Academy Timings', text: 'Morning: 7 AM – 10 AM | Evening: 4 PM – 7 PM (Batches vary)' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ x: 20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 items-start p-8 bg-white rounded-v-large border border-light-gray shadow-sm group hover:border-primary-light transition-all"
                  >
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                       <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <h3 className="font-heading text-sm text-primary mb-1 uppercase tracking-widest">{item.title}</h3>
                       <p className="text-dark/60 text-sm leading-relaxed italic">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* 3. GOOGLE MAP */}
              <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="rounded-[32px] overflow-hidden h-[300px] shadow-2xl border-4 border-white grayscale hover:grayscale-0 transition-all duration-700"
              >
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.1755716174154!2d72.97341937584144!3d19.187514148151475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b9206b12a865%3A0x6b4020aeb29be08a!2sCentral%20Ground!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                 ></iframe>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUICK CONTACT BUTTONS */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 faint-pitch-pattern opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/917021050443" 
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-6 bg-[#25D366] text-white px-12 py-6 rounded-[24px] shadow-2xl text-xl font-bold transition-all hover:bg-[#128C7E]"
            >
               <MessageCircle className="w-8 h-8 fill-current" />
               <span>Chat on WhatsApp</span>
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+917021050443" 
              className="flex items-center gap-6 bg-white text-primary px-12 py-6 rounded-[24px] shadow-2xl text-xl font-bold transition-all hover:bg-light-gray"
            >
               <Phone className="w-8 h-8" />
               <span>Call Now</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* 5. FAQ STRIP */}
      <section className="py-32">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading text-primary leading-tight">Frequently Asked <span className="text-primary-light">Questions</span></h2>
            <div className="w-24 h-1 bg-accent mx-auto mt-6" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className="bg-white border border-light-gray rounded-2xl overflow-hidden shadow-sm"
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 text-left flex items-center justify-between group"
                >
                  <span className="font-heading text-lg text-primary group-hover:text-primary-light transition-colors">{faq.q}</span>
                  <ChevronDown className={cn("w-6 h-6 text-accent transition-transform", openFaq === i ? "rotate-180" : "")} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-dark/70 text-sm leading-relaxed italic">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
