import { motion } from 'motion/react';
import { Target, Brain, Activity, ArrowRight, MapPin, Calendar, Star, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const philosophy = [
  {
    title: 'Technical Excellence',
    desc: 'Strong fundamentals and proper technique are the foundation of every great player.',
    icon: Target,
    color: 'text-blue-500'
  },
  {
    title: 'Mental Conditioning',
    desc: 'Developing focus, pressure handling, and sharp game awareness for match situations.',
    icon: Brain,
    color: 'text-purple-500'
  },
  {
    title: 'Physical Fitness',
    desc: 'Cricket-specific strength, agility, and endurance to maintain peak performance.',
    icon: Activity,
    color: 'text-green-500'
  }
];

const interactions = [
  { name: 'Sanjay Bangar Sir', role: 'Legendary Indian Coach', img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800' },
  { name: 'Gaitonde Sir', role: 'Renowned Coach', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800' },
  { name: 'Karsan Ghavri Sir', role: 'Former Indian Cricketer', img: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=800' },
  { name: 'Nilesh Kulkarni', role: 'Former Indian Spinner', img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575db?q=80&w=800' },
  { name: 'Jemimah Rodrigues', role: 'Indian Woman Cricketer', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97f?q=80&w=800' }
];

export default function Coach() {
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
          <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">Meet Your Head Coach</h1>
          <p className="text-xl text-white/70 font-sans italic max-w-2xl mx-auto">
            "The man behind every champion at MK Cricket Academy."
          </p>
        </div>
      </section>

      {/* 2. COACH PROFILE */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-4 bg-accent/20 rounded-[40px] blur-2xl group-hover:bg-accent/30 transition-all" />
              <img 
                src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1200" 
                alt="Milind Tanaji Kajrolkar" 
                className="relative rounded-[32px] shadow-2xl w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-v-large shadow-2xl border border-light-gray hidden md:block">
                <div className="flex items-center gap-4 text-primary font-accent text-4xl">
                   <Star className="fill-accent text-accent w-8 h-8" /> 2017
                </div>
                <div className="text-xs uppercase font-bold text-dark/40 tracking-[0.2em] mt-2">Established Academy</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-5xl font-heading text-primary mb-2">Milind Tanaji Kajrolkar</h2>
                <p className="text-xl font-accent text-primary-light uppercase tracking-widest">Founder & Head Coach</p>
              </div>

              <div className="flex flex-wrap gap-6 border-y border-light-gray py-6">
                <div className="flex items-center gap-3">
                  <MapPin className="text-accent w-5 h-5" />
                  <span className="text-dark font-bold">Thane, Maharashtra</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="text-accent w-5 h-5" />
                  <span className="text-dark font-bold">Coaching Since 2017</span>
                </div>
              </div>

              <div className="space-y-6 text-dark/70 text-lg leading-relaxed">
                <p>
                  Mr. Milind Tanaji Kajrolkar is the dedicated Founder and Head Coach of MK Cricket Academy. A firm believer in the potential of every aspiring cricketer, his coaching philosophy extends far beyond technical aspects of the game.
                </p>
                <p>
                  His commitment to quality training and personalized attention has helped students achieve significant milestones — including selections in MCA Summer Camps and district-level tournaments.
                </p>
                <p>
                  Under his guidance, MK Cricket Academy remains focused on shaping not just skilled cricketers, but confident and disciplined individuals prepared for success on and off the field.
                </p>
              </div>

              <div className="p-8 bg-light-gray rounded-2xl relative italic text-dark/60 border-l-4 border-accent">
                <Quote className="absolute top-4 right-4 w-12 h-12 text-accent/10 -scale-x-100" />
                "Technical skill is for today, but character and discipline are for a lifetime."
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. COACHING PHILOSOPHY */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 faint-pitch-pattern opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 text-white">
            <h2 className="text-5xl font-heading mb-4">Coaching Philosophy</h2>
            <p className="text-white/60">The three pillars of our training method</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {philosophy.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-md p-12 rounded-[32px] border border-white/10 hover:bg-white/10 transition-all group"
              >
                <div className={`w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  <pillar.icon className={`w-10 h-10 ${pillar.color}`} />
                </div>
                <h3 className="text-2xl font-heading text-white mb-4">{pillar.title}</h3>
                <p className="text-white/60 leading-relaxed italic">"{pillar.desc}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NOTABLE INTERACTIONS */}
      <section className="py-32">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-heading text-primary mb-16">Notable Interactions</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {interactions.map((legend, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] bg-dark shadow-xl"
              >
                <img 
                  src={legend.img} 
                  alt={legend.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-linear-to-t from-dark to-transparent opacity-80" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-left">
                   <h4 className="text-white font-heading text-sm mb-1 leading-tight">{legend.name}</h4>
                   <p className="text-[10px] text-accent font-bold uppercase tracking-widest">{legend.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-accent rounded-v-large p-16 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 faint-pitch-pattern opacity-10" />
            <div className="relative z-10">
              <h2 className="text-5xl font-heading text-dark mb-6">Train Under Coach MK</h2>
              <p className="text-xl text-dark/70 mb-10 max-w-xl mx-auto italic">
                Experience world-class technical coaching and mental conditioning.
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
