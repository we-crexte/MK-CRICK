import { motion } from 'motion/react';
import { 
  Home, 
  Sun, 
  Target, 
  Zap, 
  Shield, 
  Hand, 
  Activity, 
  Flame,
  CheckCircle2,
  ArrowRight,
  Phone
} from 'lucide-react';
import { Link } from 'react-router-dom';

const programDetails = [
  {
    title: 'Indoor Cricket',
    sub: 'Private & Group Sessions',
    desc: 'Train regardless of the weather! Indoor facility available year-round during rainy and summer seasons.',
    tags: ['Private', 'Group', 'All Weather'],
    icon: Home
  },
  {
    title: 'Outdoor Cricket',
    sub: 'Private & Group Sessions',
    desc: 'Join outdoor sessions during the summer season for real match-feel practice on professional pitches.',
    tags: ['Private', 'Group', 'Summer Season'],
    icon: Sun
  },
  {
    title: 'Batting',
    sub: 'Skill Specific',
    desc: 'Basic batting drills — sharpen technique, footwork, and shot selection with personalized guidance.',
    tags: ['Beginners', 'Advanced', 'All Ages'],
    icon: Target
  },
  {
    title: 'Bowling',
    sub: 'Skill Specific',
    desc: 'Master pace and spin with focus on accuracy, variations, and tactical understanding of the game.',
    tags: ['Pace', 'Spin', 'All Levels'],
    icon: Zap
  },
  {
    title: 'Fielding',
    sub: 'Specialized Training',
    desc: 'Become an all-round fielder with drills on catching, throwing, and agility to dominate the circle.',
    tags: ['Agility', 'Reflexes', 'Team Skill'],
    icon: Shield
  },
  {
    title: 'Wicket-Keeping',
    sub: 'Specialized Training',
    desc: 'Learn specialized wicket-keeper skills — stumping, catching, positioning, and keeping up to spinners.',
    tags: ['Specialist', 'Technique'],
    icon: Hand
  },
  {
    title: 'Fitness Training',
    sub: 'Conditioning',
    desc: 'Build cricket-specific strength, endurance, and agility to maintain peak performance during long matches.',
    tags: ['Strength', 'Endurance', 'Speed'],
    icon: Activity
  },
  {
    title: 'Body Transformation',
    sub: 'Lifestyle & Health',
    desc: 'Complete body transformation — from overweight to match-fit. Our fitness program achieves dramatic results.',
    tags: ['Weight Loss', 'Fitness', 'Lifestyle'],
    icon: Flame
  }
];

const ageGroups = [
  {
    group: 'Under 14',
    desc: 'Foundation skills and fundamentals of the game for young beginners.',
    img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800'
  },
  {
    group: 'Under 16',
    desc: 'Intermediate + competitive training focusing on tactical play and consistency.',
    img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800'
  },
  {
    group: 'Under 19 & Above',
    desc: 'Advanced + MCA-level prep for professional and district level competitions.',
    img: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=800'
  }
];

export default function Programs() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* 1. PAGE HERO */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 faint-pitch-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">Our Training Programs</h1>
          <p className="text-xl text-white/70 font-sans italic max-w-2xl mx-auto">
            "From beginners to competitive players — we have a program for everyone."
          </p>
        </div>
      </section>

      {/* 2. PROGRAMS GRID */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {programDetails.map((prog, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card-premium h-full group flex flex-col hover:border-primary-light transition-all"
              >
                <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  <prog.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading text-primary mb-1">{prog.title}</h3>
                <p className="text-xs font-bold text-primary-light uppercase tracking-widest mb-4">{prog.sub}</p>
                <p className="text-dark/60 text-sm leading-relaxed mb-6 flex-grow">{prog.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {prog.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 bg-light-gray rounded-md text-[10px] font-bold text-dark/40 uppercase tracking-tighter">
                      {tag}
                    </span>
                  ))}
                </div>

                <Link to="/contact" className="btn-primary w-full text-center text-sm py-2 bg-linear-to-r from-primary to-primary-light flex items-center justify-center gap-2 group/btn">
                  Enquire <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. AGE GROUPS SECTION */}
      <section className="py-32 bg-light-gray/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-heading text-primary leading-tight">We Train Every <span className="text-primary-light">Age Group</span></h2>
            <div className="w-24 h-1 bg-accent mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {ageGroups.map((group, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.95, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="relative rounded-v-large overflow-hidden shadow-xl aspect-[4/5] group bg-dark"
              >
                <img src={group.img} alt={group.group} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-linear-to-t from-dark via-dark/20 to-transparent" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <h3 className="text-3xl font-heading mb-4 text-accent">{group.group}</h3>
                  <p className="text-sm text-white/80 leading-relaxed mb-6 italic">{group.desc}</p>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-light">
                     <CheckCircle2 className="w-4 h-4" /> Professional Guidance
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="bg-primary text-white p-16 rounded-[32px] text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 faint-pitch-pattern opacity-5" />
            <div className="relative z-10">
              <h2 className="text-4xl font-heading mb-6 tracking-tight">Not Sure Which Program Fits You?</h2>
              <p className="text-xl text-white/70 mb-12 font-sans max-w-xl mx-auto">
                Come visit us for a complimentary session and let our coaches evaluate your game.
              </p>
              <div className="flex flex-wrap justify-center gap-6 items-center">
                <Link to="/contact" className="btn-accent px-12 py-5 text-lg">
                  Book a Free Trial Session
                </Link>
                <div className="flex items-center gap-4 text-primary-light font-accent text-3xl">
                  <Phone className="w-8 h-8" />
                  +91 70210 50443
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
