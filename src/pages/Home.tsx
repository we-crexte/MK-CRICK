import { motion } from 'motion/react';
import { Trophy, Star, Users, MapPin, ArrowRight, Brain, Dumbbell, ShieldCheck, ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
  { label: 'Founded', value: '2017', icon: CalendarIcon },
  { label: 'Students Trained', value: '100+', icon: Users },
  { label: 'MCA Selections', value: '5+', icon: Trophy },
  { label: 'Years Experience', value: '10+', icon: Star },
];

function CalendarIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  );
}

const achievements = [
  { title: 'U19 MCA Summer Camp', names: 'Kunal & Tushar', icon: Trophy },
  { title: 'U14 MCA Summer Camp 2024–25', names: 'Arnav Vani (9 yrs)', icon: Trophy },
  { title: 'U16 MCA Summer Camp 2024–25', names: 'Rudra Bandhichode', icon: Trophy },
  { title: 'MCA D Division Player', names: 'Aman Bharti', icon: Star },
];

const homePrograms = [
  { title: 'Indoor Cricket', subTitle: 'Private & Group', icon: MapPin },
  { title: 'Outdoor Cricket', subTitle: 'Private & Group', icon: Users },
  { title: 'Batting & Bowling', subTitle: 'Skill Specific', icon: Star },
  { title: 'Fitness & Body', subTitle: 'Transformation', icon: Dumbbell },
];

const featuredStories = [
  { name: 'Arnav Vani', role: 'U-14 MCA Selection', quote: 'The technique and discipline I learned here made the difference in my selection trials.', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600' },
  { name: 'Aman Bharti', role: 'MCA D-Division', quote: 'MK Academy is not just about training; it\'s about building the character of a cricketer.', img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=600' },
];

const galleryPreview = [
  'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=600',
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600',
  'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=600',
  'https://images.unsplash.com/photo-1531415074968-036ba1b575db?q=80&w=600',
  'https://images.unsplash.com/photo-1540747913346-19e32dc3e97f?q=80&w=600',
  'https://images.unsplash.com/photo-1593787406536-3676a152d9cc?q=80&w=600',
];

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="faint-pitch-pattern"
    >
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=2073&auto=format&fit=crop" 
            alt="Cricket Stadium at Night"
            className="w-full h-full object-cover grayscale opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/90 via-primary/60 to-footer-dark" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <motion.span 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="inline-block py-1.5 px-4 bg-accent text-dark font-sans text-xs font-bold rounded-full mb-8 shadow-lg"
            >
              ⭐ Thane's Premier Cricket Academy
            </motion.span>
            <h1 className="text-6xl md:text-8xl text-white font-heading leading-[0.9] mb-6">
              Cricket Coaching — <span className="text-accent underline decoration-8 underline-offset-12 block md:inline">The MK Way</span>
            </h1>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8 text-primary-light font-accent text-2xl tracking-widest uppercase">
              <span>Technique</span>
              <span className="opacity-30">•</span>
              <span>Fitness</span>
              <span className="opacity-30">•</span>
              <span>Discipline</span>
              <span className="opacity-30">•</span>
              <span>Joy</span>
            </div>
            <p className="text-xl text-white/70 font-sans mb-12 max-w-2xl leading-relaxed">
              Shaping aspiring cricketers into skilled players and confident individuals since 2017. Based in Thane, Maharashtra.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link to="/contact" className="btn-accent px-10 py-5 text-lg shadow-2xl">
                Join the Academy
              </Link>
              <Link to="/programs" className="px-10 py-5 text-lg border-2 border-white/40 text-white rounded-full font-semibold hover:bg-white/10 transition-all font-sans">
                Explore Programs
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/40 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll Down</span>
          <ChevronDown className="w-6 h-6 text-accent" />
        </motion.div>
      </section>

      {/* 2. STATS BAR */}
      <section className="py-12 bg-primary-light border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-6 justify-center"
              >
                <div className="text-right">
                  <div className="font-accent text-5xl text-white leading-none">{stat.value}</div>
                  <div className="font-sans text-[10px] text-white/60 tracking-[0.2em] uppercase font-bold">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT SNAPSHOT */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col mb-16">
            <span className="text-primary-light font-bold text-sm uppercase tracking-widest mb-4">Who We Are</span>
            <h2 className="text-5xl font-heading text-primary">Nurturing Excellence</h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
            >
              <p className="text-dark/70 text-lg mb-8 leading-relaxed">
                MK Cricket Academy is Thane's destination for professional cricket development. We provide a structured environment where natural talent meets technical expertise. Our mission is to build the next generation of athletes who represent Thane at state and national levels.
              </p>
              <Link to="/about" className="btn-primary inline-flex items-center gap-3">
                Read Our Full Story <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid gap-6">
               {[
                 { title: 'Strong Fundamentals', icon: ShieldCheck, desc: 'Focus on pure technique and core cricketing basics.' },
                 { title: 'Mental & Physical Fitness', icon: Brain, desc: 'Holistic growth through conditioning and sports psychology.' },
                 { title: 'MCA-Level Exposure', icon: Trophy, desc: 'Curated pathways to MCA selection trials and summer camps.' }
               ].map((feature, i) => (
                 <motion.div 
                   key={i}
                   initial={{ x: 30, opacity: 0 }}
                   whileInView={{ x: 0, opacity: 1 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.2 }}
                   className="flex gap-6 items-start p-6 bg-light-gray/50 rounded-v-large border border-light-gray"
                 >
                   <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                     <feature.icon className="w-6 h-6" />
                   </div>
                   <div>
                     <h3 className="font-heading text-lg text-primary mb-1">{feature.title}</h3>
                     <p className="text-dark/60 text-sm leading-relaxed">{feature.desc}</p>
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROGRAMS PREVIEW */}
      <section className="py-32 bg-light-gray/30 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-heading text-primary mb-4">Our Training Programs</h2>
            <div className="w-24 h-1 bg-accent mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {homePrograms.map((prog, i) => (
              <motion.div
                key={i}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-v-large p-8 border border-light-gray shadow-sm group hover:shadow-xl hover:border-primary-light transition-all text-center"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-primary mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                  <prog.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-heading mb-2 text-primary">{prog.title}</h3>
                <p className="text-dark/40 text-sm uppercase tracking-widest font-bold">{prog.subTitle}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/programs" className="btn-primary px-12">View All Programs</Link>
          </div>
        </div>
      </section>

      {/* 5. ACHIEVEMENTS STRIP */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 faint-pitch-pattern opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl font-heading mb-12 text-center text-accent tracking-widest">Our Achievements</h2>
          
          <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide snap-x no-scrollbar">
            {achievements.map((ach, i) => (
              <motion.div
                key={i}
                className="min-w-[300px] bg-white/10 backdrop-blur-sm p-8 rounded-v-large border border-white/10 snap-center"
              >
                <ach.icon className="w-8 h-8 text-accent mb-6" />
                <div className="font-accent text-sm text-primary-light tracking-widest uppercase mb-2">{ach.title}</div>
                <div className="text-2xl font-heading mb-4">{ach.names}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SUCCESS STORY TEASER */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div className="max-w-xl">
              <span className="text-primary-light font-bold text-sm uppercase tracking-widest block mb-4">Success Stories</span>
              <h2 className="text-5xl font-heading text-primary leading-tight">Stories That <span className="text-primary-light">Inspire</span></h2>
            </div>
            <Link to="/success-stories" className="text-primary font-bold hover:text-primary-light transition-colors flex items-center gap-2 group">
              See All Stories <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {featuredStories.map((story, i) => (
              <motion.div
                key={i}
                initial={{ x: i % 2 === 0 ? -20 : 20, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row bg-white rounded-v-large overflow-hidden border border-light-gray hover:shadow-2xl transition-all"
              >
                <div className="md:w-1/3 aspect-square md:aspect-auto">
                  <img src={story.img} alt={story.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-10 flex-1 relative">
                  <div className="absolute top-10 right-10 text-primary-light opacity-20">
                    <Star className="w-12 h-12 fill-current" />
                  </div>
                  <h3 className="text-2xl font-heading text-primary mb-1">{story.name}</h3>
                  <p className="text-xs font-bold text-primary-light uppercase tracking-[0.2em] mb-6">{story.role}</p>
                  <p className="text-dark/60 text-sm leading-relaxed italic">"{story.quote}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COACH PREVIEW */}
      <section className="py-32 bg-light-gray relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-v-large overflow-hidden shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700 border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1200&fit=crop" 
                  alt="Coach MK" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full -z-0 blur-3xl" />
            </motion.div>

            <div>
              <span className="text-primary-light font-bold text-sm uppercase tracking-widest block mb-4">Meet Your Coach</span>
              <h2 className="text-5xl font-heading text-primary mb-8 leading-tight">Coach M. K. Sharma</h2>
              <div className="mb-10 p-6 bg-white rounded-v-large border-l-4 border-accent shadow-sm">
                <p className="text-dark font-sans text-lg italic leading-relaxed">
                  "Cricket is discipline in motion. Every session at MK Academy is about refining technique while keeping the joy of the game alive."
                </p>
              </div>
              <p className="text-dark/70 mb-10 leading-relaxed">
                Coach MK brings 15+ years of experience from professional leagues to individual mentorship. Specializing in advanced batting mechanics and MCA trial preparation.
              </p>
              <Link to="/coach" className="btn-primary">Know More About Coach MK</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. GALLERY TEASER */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-heading text-primary mb-4">Moments from the Ground</h2>
            <Link to="/gallery" className="text-primary-light font-bold text-sm uppercase tracking-widest hover:underline">View Full Gallery</Link>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {galleryPreview.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-v-large overflow-hidden border-2 border-light-gray group cursor-pointer"
              >
                <img src={src} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT CTA BANNER */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-linear-to-r from-primary to-primary-light rounded-[32px] p-16 text-center text-white relative overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 faint-pitch-pattern opacity-10" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-5xl font-heading mb-6 tracking-tight">Ready to Start Your Cricket Journey?</h2>
              <p className="text-xl mb-12 text-white/80 font-sans italic">
                Contact us today for a free trial session at our Central Ground facility.
              </p>
              <div className="flex flex-wrap justify-center gap-6 items-center">
                <Link to="/contact" className="btn-accent px-12 py-5 text-lg">
                  Enquire Now
                </Link>
                <a 
                  href="https://wa.me/917021050443" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-4 bg-[#25D366] px-12 py-5 rounded-full font-bold shadow-xl hover:bg-[#128C7E] transition-all"
                >
                  <MessageCircle className="w-6 h-6 fill-current" />
                  WhatsApp
                </a>
              </div>
              <div className="mt-12 text-primary-light font-accent text-3xl">
                CALL: +91 70210 50443
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
