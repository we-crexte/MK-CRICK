import { motion } from 'motion/react';
import { Trophy, Star, Medal, ArrowRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const otherStories = [
  {
    title: 'U19 MCA Summer Camp',
    names: 'Kunal Bot & Tushar',
    desc: 'Selected as Pace Bowlers for U19 MCA Summer Camp, proving their mettle at the state selection level.',
    img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575db?q=80&w=800'
  },
  {
    title: 'Youngest MCA Selection',
    names: 'Arnav Vani (9 Years)',
    desc: '9-year-old Left Arm Spinner selected for U14 MCA Summer Camp 2024–25 — one of the youngest selections in the academy history.',
    img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800'
  },
  {
    title: 'U16 MCA Milestone',
    names: 'Rudra Bandhichode',
    desc: 'Consistently performed in district leagues to earn a selection for the U16 MCA Summer Camp 2024–25.',
    img: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=800'
  }
];

export default function SuccessStories() {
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
          <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">Success Stories</h1>
          <p className="text-xl text-white/70 font-sans italic max-w-2xl mx-auto">
            "Real students. Real results. Real inspiration."
          </p>
        </div>
      </section>

      {/* 2. FEATURED STORY — AMAN BHARTI */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-[32px] overflow-hidden shadow-2xl border border-light-gray grid lg:grid-cols-2"
          >
            <div className="relative h-[400px] lg:h-full">
              <img 
                src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200" 
                alt="Aman Bharti" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-dark/60 to-transparent" />
              <div className="absolute bottom-10 left-10">
                <div className="bg-accent text-dark px-6 py-2 rounded-full font-accent text-xl shadow-xl flex items-center gap-3">
                  <Medal className="w-5 h-5" /> MCA Player — D Division
                </div>
              </div>
            </div>
            <div className="p-12 lg:p-20 flex flex-col justify-center">
              <span className="text-primary-light font-bold text-sm uppercase tracking-[0.3em] mb-4">The Pioneer Success</span>
              <h2 className="text-5xl font-heading text-primary mb-8 leading-tight">Aman Bharti: From Zero to MCA Level</h2>
              <div className="space-y-6 text-dark/70 text-lg leading-relaxed">
                <p>
                  Aman Bharti was the very first student of MK Cricket Academy — a boy who couldn't afford coaching but had an unmatched passion for cricket. Coach MK trained him free of cost, even renting nets personally for his practice.
                </p>
                <p>
                  Today, Aman Bharti is an MCA-registered player — a <span className="text-primary font-bold">Left-Handed Spinner and Allrounder</span>, currently playing in D Division. 
                </p>
                <p className="italic font-medium text-primary-light">
                  "Aman's journey is the heartbeat of our academy. It proves that with discipline and guidance, talent always finds its stage."
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. STORY CARDS */}
      <section className="py-20 bg-light-gray/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherStories.map((story, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-premium group overflow-hidden"
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-8 relative">
                  <img src={story.img} alt={story.names} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                    <Trophy className="text-white w-12 h-12" />
                  </div>
                </div>
                <h3 className="text-2xl font-heading text-primary mb-2 leading-tight">{story.title}</h3>
                <div className="font-accent text-primary-light text-lg tracking-widest uppercase mb-4">{story.names}</div>
                <p className="text-dark/60 text-sm leading-relaxed">{story.desc}</p>
              </motion.div>
            ))}

            {/* Special Card: Legend Interaction */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="card-premium group overflow-hidden bg-primary text-white"
            >
              <div className="aspect-video rounded-xl overflow-hidden mb-8 relative border-2 border-white/10">
                <img src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800" alt="Sanjay Bangar Interaction" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-heading mb-2 leading-tight">Elite Mentorship</h3>
              <div className="font-accent text-accent text-lg tracking-widest uppercase mb-4">MK Students with Sanjay Bangar Sir</div>
              <p className="text-white/60 text-sm leading-relaxed italic">
                "Our students gained invaluable experience from an interaction with legendary coach Sanjay Bangar, learning the nuances of international-grade play."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. INSPIRATION QUOTE BANNER */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 faint-pitch-pattern opacity-5" />
        <div className="container mx-auto px-4 text-center relative z-10">
           <Quote className="w-16 h-16 text-primary-light/20 mx-auto mb-8" />
           <motion.h2 
             initial={{ y: 20, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             className="text-3xl md:text-5xl font-heading text-white italic max-w-4xl mx-auto leading-tight"
           >
              "We don't just build skilled cricketers — we nurture sportsmanship, teamwork, and a winning mindset."
           </motion.h2>
           <div className="mt-10 font-accent text-2xl text-accent tracking-[0.3em] uppercase">
              — Coach Milind Kajrolkar
           </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="bg-light-gray rounded-v-large p-16 text-center border border-primary/10 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-5xl font-heading text-primary mb-6">Start Your Success Story Today</h2>
              <p className="text-xl text-dark/70 mb-10 max-w-xl mx-auto italic">
                Your journey towards the district and state level begins with a single session.
              </p>
              <Link to="/contact" className="btn-primary px-16 py-5 text-lg group">
                Enquire Now <ArrowRight className="inline-block w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
