import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, Mail, Search, Hash } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const categories = [
  'All Posts', 
  'Training Tips', 
  'Fitness', 
  'Success Stories', 
  'Academy News', 
  'Mental Game'
];

const blogPosts = [
  {
    id: 1,
    title: '5 Drills to Improve Your Bowling Accuracy',
    category: 'Coaching Tips',
    excerpt: 'Accuracy is the most potent weapon in a bowler\'s arsenal. These 5 drills will help you hit the postage stamp consistently.',
    date: 'May 01, 2024',
    img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800'
  },
  {
    id: 2,
    title: 'Why Fitness Is the Foundation of Good Cricket',
    category: 'Fitness',
    excerpt: 'Skill is nothing without the stamina to sustain it. Discover why our body transformation program is a game-changer.',
    date: 'April 28, 2024',
    img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800'
  },
  {
    id: 3,
    title: 'Indoor vs Outdoor Cricket Training — What\'s Better?',
    category: 'Training',
    excerpt: 'We weigh the pros and cons of both environments and how MK Academy handles year-round training.',
    date: 'April 22, 2024',
    img: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=800'
  },
  {
    id: 4,
    title: 'How Aman Bharti Went from Zero to MCA Player',
    category: 'Success Story',
    excerpt: 'From a boy who couldn\'t afford coaching to an MCA registered player. This is the ultimate story of grit.',
    date: 'April 15, 2024',
    img: 'https://images.unsplash.com/photo-1531415074968-036ba1b575db?q=80&w=800'
  },
  {
    id: 5,
    title: 'Mental Strength in Cricket — How to Handle Pressure',
    category: 'Mental Game',
    excerpt: 'Cricket is played between the ears. Learn the visualization techniques our elite players use in the final over.',
    date: 'April 08, 2024',
    img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97f?q=80&w=800'
  },
  {
    id: 6,
    title: 'What Parents Should Know Before Enrolling Their Child',
    category: 'Academy Life',
    excerpt: 'A guide for parents on equipment, schedule, and how to support your child\'s cricketing journey.',
    date: 'March 25, 2024',
    img: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cc?q=80&w=800'
  }
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All Posts');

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
          <h1 className="text-5xl md:text-6xl font-heading text-white mb-6 tracking-tight">Cricket Insights & Tips</h1>
          <p className="text-xl text-white/70 font-sans italic max-w-2xl mx-auto">
            "Stay updated with training tips, cricket news, and academy updates."
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-16">
            
            {/* 2. FEATURED BLOG POST */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-[32px] overflow-hidden shadow-2xl border border-light-gray flex flex-col md:flex-row h-full md:h-[450px]"
            >
              <div className="md:w-1/2 relative overflow-hidden h-[300px] md:h-auto">
                <img 
                  src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200" 
                  alt="Featured Post" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-accent text-dark px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-widest shadow-xl">
                    Featured
                  </span>
                </div>
              </div>
              <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
                <div className="text-primary-light font-bold text-xs uppercase tracking-widest mb-4">Training Tips</div>
                <h2 className="text-4xl font-heading text-primary mb-6 leading-tight group-hover:text-primary-light transition-colors">
                  How to Improve Your Batting Technique at Home
                </h2>
                <div className="flex items-center gap-6 text-dark/40 text-xs font-bold mb-8 mb-auto">
                   <div className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5" /> May 05, 2024</div>
                   <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" /> 8 min read</div>
                </div>
                <Link to="/blog" className="btn-primary inline-flex items-center justify-center gap-3 w-fit">
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* 3. BLOG GRID */}
            <div>
              <div className="flex items-center justify-between mb-10 pb-4 border-b border-light-gray">
                 <h3 className="text-3xl font-heading text-primary">Recent Posts</h3>
                 <div className="hidden md:flex relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark/30" />
                    <input 
                      type="text" 
                      placeholder="Search posts..." 
                      className="bg-light-gray/50 border-none rounded-full pl-12 pr-6 py-2 text-sm focus:ring-2 focus:ring-primary-light w-64"
                    />
                 </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {blogPosts.map((post, i) => (
                  <motion.article
                    key={post.id}
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group bg-white rounded-v-large overflow-hidden border border-light-gray hover:shadow-xl transition-all h-full flex flex-col"
                  >
                    <div className="h-56 overflow-hidden relative">
                      <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 right-4">
                        <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase shadow-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-8 flex flex-col flex-1">
                      <div className="text-dark/40 font-bold text-[10px] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> {post.date}
                      </div>
                      <h4 className="text-xl font-heading text-primary mb-4 group-hover:text-primary-light transition-colors leading-tight">
                        {post.title}
                      </h4>
                      <p className="text-dark/60 text-sm leading-relaxed mb-8 line-clamp-2 italic">
                        "{post.excerpt}"
                      </p>
                      <Link to="/blog" className="mt-auto flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest hover:text-primary-light transition-colors group/link">
                        Read Full Post <ArrowRight className="w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>

          {/* 4. CATEGORIES SIDEBAR */}
          <aside className="space-y-12 h-fit md:sticky md:top-24">
            <div className="bg-white p-8 rounded-v-large shadow-lg border border-light-gray">
              <h3 className="font-heading text-lg text-primary mb-8 flex items-center gap-3">
                 <Hash className="w-5 h-5 text-accent" /> Categories
              </h3>
              <ul className="space-y-4">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={cn(
                        "w-full text-left py-2 px-4 rounded-lg text-sm transition-all flex items-center justify-between group",
                        activeCategory === cat 
                          ? "bg-primary text-white font-bold" 
                          : "text-dark/60 hover:bg-light-gray hover:text-primary"
                      )}
                    >
                      {cat}
                      <span className={cn(
                        "text-[10px] w-5 h-5 rounded-full flex items-center justify-center border",
                        activeCategory === cat ? "border-white/30 text-white" : "border-dark/10 text-dark/20"
                      )}>
                        {cat === 'All Posts' ? blogPosts.length : Math.floor(Math.random() * 5) + 1}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary p-8 rounded-v-large text-white relative overflow-hidden shadow-xl">
               <div className="absolute inset-0 faint-pitch-pattern opacity-10" />
               <div className="relative z-10 text-center">
                  <h4 className="font-heading text-xl mb-4 italic">Free Trial Session</h4>
                  <p className="text-xs text-white/70 mb-8">Visit us at Thane and get expert evaluation for your game.</p>
                  <Link to="/contact" className="btn-accent py-2 text-xs w-full text-center">Book Now</Link>
               </div>
            </div>
          </aside>
        </div>
      </div>

      {/* 5. NEWSLETTER CTA */}
      <section className="py-24 bg-light-gray/50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-[32px] p-12 md:p-20 shadow-2xl border border-light-gray relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
            
            <div className="max-w-3xl mx-auto text-center relative z-10">
              <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-primary mx-auto mb-8 shadow-sm">
                 <Mail className="w-8 h-8" />
              </div>
              <h2 className="text-4xl md:text-5xl font-heading text-primary mb-6">Get Cricket Tips in Your Inbox</h2>
              <p className="text-lg text-dark/60 mb-10 italic">
                Subscribe to our newsletter and never miss a coaching drill, expert advice, or academy update.
              </p>
              
              <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="flex-1 px-8 py-4 bg-light-gray border-none rounded-full text-sm focus:ring-2 focus:ring-primary-light outline-none"
                />
                <button className="btn-primary whitespace-nowrap px-10 py-4 shadow-xl">
                  Subscribe Now
                </button>
              </div>
              <p className="mt-6 text-[10px] text-dark/30 font-bold uppercase tracking-widest">
                No spam. Only pure cricketing knowledge.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
