import { motion } from 'motion/react';
import { Target, Eye, Heart, Trophy, Star, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const timeline = [
  {
    year: '2017',
    title: 'The Inception',
    desc: 'While practicing cricket, Mr. Kajrolkar was approached by a young boy, Aman Bharti, who was passionate about cricket but couldn\'t afford coaching.',
    icon: MapPin
  },
  {
    year: 'The Spark',
    title: 'Pure Dedication',
    desc: 'Inspired by Aman\'s determination, Mr. Kajrolkar trained him free of cost — even personally renting practice nets for him.',
    icon: Heart
  },
  {
    year: 'The Growth',
    title: 'Building a Legacy',
    desc: 'This single act of dedication transformed one boy\'s game and inspired many others — growing from a single student to a full institution.',
    icon: Star
  }
];

const achievements = [
  {
    title: 'U19 MCA Summer Camp',
    names: 'Kunal Bot & Tushar',
    desc: 'Selected as pace bowlers representing the academy\'s technical standard.',
    icon: Trophy
  },
  {
    title: 'U14 MCA Summer Camp 2024–25',
    names: 'Arnav Vani',
    desc: '9-year-old Left Arm Spinner who showed exceptional maturity at a young age.',
    icon: Star
  },
  {
    title: 'U16 MCA Summer Camp 2024–25',
    names: 'Rudra Bandhichode',
    desc: 'Selected for elite training based on consistent performance in district leagues.',
    icon: Trophy
  },
  {
    title: 'Aman Bharti — MCA Player',
    names: 'The First Student',
    desc: 'Left-Handed Spinner & Allrounder, currently playing in the D Division.',
    icon: Heart
  }
];

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20 flex flex-col"
    >
      {/* 1. PAGE HERO */}
      <section className="py-24 bg-linear-to-r from-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 faint-pitch-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <nav className="flex justify-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest mb-6">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <span>&gt;</span>
            <span className="text-white">About</span>
          </nav>
          <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">About MK Cricket Academy</h1>
          <p className="text-xl text-white/80 font-sans italic max-w-2xl mx-auto">
            "Passion for cricket. Commitment to excellence."
          </p>
        </div>
      </section>

      {/* 2. ACADEMY OVERVIEW */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-16 items-start">
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-4xl font-heading text-primary">Shaping the Future of Cricket</h2>
              <div className="space-y-6 text-dark/70 text-lg leading-relaxed">
                <p>
                  MK Cricket Academy, located at Central Ground, Court Naka, Thane (West), was founded in 2017 by <span className="text-primary font-bold">Mr. Milind Tanaji Kajrolkar</span>. The academy is committed to shaping the future of cricketers by providing professional training, discipline, and a supportive environment for players.
                </p>
                <p>
                  From beginners to aspiring professionals, we offer structured programs, quality facilities, and guidance tailored to individual needs. At MK Cricket Academy, we don't just build skilled cricketers — we nurture sportsmanship, teamwork, and a winning mindset.
                </p>
              </div>
            </div>
            <div className="grid gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-v-large shadow-xl border border-light-gray flex items-center gap-6"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-accent text-3xl text-primary">2017</div>
                  <div className="text-xs uppercase font-bold text-dark/40 tracking-widest">Founded</div>
                </div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-v-large shadow-xl border border-light-gray flex items-center gap-6"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-accent text-3xl text-primary">Thane</div>
                  <div className="text-xs uppercase font-bold text-dark/40 tracking-widest">Maharashtra</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDING STORY (Timeline) */}
      <section className="py-32 bg-light-gray/50 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-heading text-primary mb-4">Our Founding Story</h2>
            <div className="w-24 h-1 bg-accent mx-auto" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-primary/10 hidden md:block" />
            
            <div className="space-y-12 md:space-y-24">
              {timeline.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1 md:text-right text-center order-2 md:order-1">
                    <div className="font-accent text-2xl text-primary-light mb-2">{item.year}</div>
                    <h3 className="text-2xl font-heading text-primary mb-4">{item.title}</h3>
                    <p className="text-dark/60 leading-relaxed italic">"{item.desc}"</p>
                  </div>
                  
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white z-10 shrink-0 border-4 border-white shadow-xl order-1 md:order-2">
                    <item.icon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1 order-3" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. MISSION & VALUES */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Our Mission', icon: Target, text: 'Shape aspiring cricketers into skilled, confident individuals who excel on and off the field.' },
              { title: 'Our Vision', icon: Eye, text: 'Become the top cricket academy in Maharashtra, recognized for nurturing elite talent.' },
              { title: 'Our Values', icon: Heart, text: 'Discipline, Dedication, Teamwork, and above all, the Joy of the Game.' }
            ].map((box, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-premium p-10 text-center flex flex-col items-center"
              >
                <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center text-primary mb-8">
                  <box.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-heading text-primary mb-6">{box.title}</h3>
                <p className="text-dark/60 leading-relaxed">{box.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACHIEVEMENTS */}
      <section className="py-32 bg-primary text-white relative">
        <div className="absolute inset-0 faint-pitch-pattern opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-heading text-accent mb-4">Our Achievements</h2>
            <p className="text-white/60">Success stories that define our coaching standard</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((ach, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 bg-white/5 backdrop-blur-sm border border-white/10 rounded-v-large hover:bg-white/10 transition-all group"
              >
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center text-accent shrink-0 group-hover:scale-110 transition-transform">
                    <ach.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading mb-2">{ach.title}</h3>
                    <div className="font-accent text-primary-light text-lg tracking-widest uppercase mb-4">{ach.names}</div>
                    <p className="text-white/60 text-sm leading-relaxed">{ach.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="bg-accent rounded-v-large p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 faint-pitch-pattern opacity-10" />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-5xl font-heading text-dark mb-6">Be Part of Our Story</h2>
              <p className="text-xl text-dark/70 mb-10 max-w-xl mx-auto">
                Join MK Cricket Academy today and start your journey towards excellence.
              </p>
              <Link to="/contact" className="btn-primary px-16 py-5 text-lg group">
                Enquire Now <ArrowRight className="inline-block w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
