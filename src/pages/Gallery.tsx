import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Maximize2, X, Play, Video } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const categories = ['All', 'Training', 'Achievements', 'Celebrity Meets', 'Team Matches'];

const galleryItems = [
  { url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1200', title: 'Coach MK With Sanjay Bangar Sir', category: 'Celebrity Meets' },
  { url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200', title: 'MK Students With Sanjay Bangar Sir', category: 'Celebrity Meets' },
  { url: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=1200', title: 'MK With Gaitonde Sir', category: 'Celebrity Meets' },
  { url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575db?q=80&w=1200', title: 'MK With Karsan Ghavri Sir', category: 'Celebrity Meets' },
  { url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97f?q=80&w=1200', title: 'Best Bowler Trophy by Indian Spinner Nilesh Kulkarni', category: 'Achievements' },
  { url: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cc?q=80&w=1200', title: 'Under 14 Team — Little Master Cup 2019', category: 'Achievements' },
  { url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1201', title: 'Indian cricketer Jemimah Rodrigues with students', category: 'Celebrity Meets' },
  { url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=1201', title: 'Indian cricketers with MK Students', category: 'Celebrity Meets' },
  { url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1200', title: 'MK and Team at Pramod Mhajan Ground', category: 'Team Matches' },
  { url: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=1201', title: 'MK and Team group photos', category: 'Team Matches' },
  { url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575db?q=80&w=1201', title: 'Team ready for match', category: 'Team Matches' },
  { url: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97f?q=80&w=1201', title: 'Net Practice Session', category: 'Training' },
];

const videos = [
  { title: 'U16 MCA Summer Camp — Rushikesh Shirke', thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800' },
  { title: 'Net Practice Session', thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800' },
  { title: 'Indoor Coaching Session', thumbnail: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?q=80&w=800' },
  { title: 'Indoor Coaching For Girls', thumbnail: 'https://images.unsplash.com/photo-1531415074968-036ba1b575db?q=80&w=800' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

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
          <h1 className="text-5xl md:text-6xl font-heading text-white mb-6 tracking-tight">Gallery</h1>
          <p className="text-xl text-white/70 font-sans italic max-w-2xl mx-auto">
            "A collection of MK Cricket Academy moments capturing hard work and success."
          </p>
        </div>
      </section>

      {/* 2. PHOTO GALLERY */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all",
                  filter === cat 
                    ? "bg-primary text-white shadow-lg" 
                    : "bg-white text-dark/40 hover:bg-light-gray"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((img, i) => (
                <motion.div
                  key={img.title}
                  layout
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative group rounded-v-large overflow-hidden break-inside-avoid cursor-pointer border border-light-gray shadow-sm"
                  onClick={() => setSelected(img)}
                >
                  <img 
                    src={img.url} 
                    alt={img.title} 
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-6 text-center">
                    <Maximize2 className="w-10 h-10 mb-4 text-accent" />
                    <span className="font-heading text-sm uppercase mb-2 tracking-tight leading-tight">{img.title}</span>
                    <span className="font-accent text-primary-light text-xs tracking-widest uppercase">{img.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. VIDEO SECTION */}
      <section className="py-32 bg-light-gray relative">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-16 justify-center">
            <div className="w-12 h-1 px-4 bg-primary rounded-full hidden md:block" />
            <h2 className="text-4xl font-heading text-primary text-center flex items-center gap-4">
              <Video className="w-8 h-8 text-primary-light" /> Watch Us in Action
            </h2>
            <div className="w-12 h-1 px-4 bg-primary rounded-full hidden md:block" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {videos.map((vid, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="group relative rounded-v-large overflow-hidden shadow-xl aspect-video cursor-pointer bg-dark"
              >
                <img 
                  src={vid.thumbnail} 
                  alt={vid.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center text-dark shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-current translate-x-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-linear-to-t from-dark to-transparent">
                   <h3 className="text-white font-heading text-xl">{vid.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark/95 flex flex-col items-center justify-center p-8 backdrop-blur-md" 
            onClick={() => setSelected(null)}
          >
             <button className="absolute top-8 right-8 text-white p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-10 h-10" />
             </button>
             
             <motion.img 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.9, opacity: 0 }}
               src={selected.url} 
               className="max-w-full max-h-[70vh] rounded-v-large shadow-2xl border-4 border-white/10"
             />

             <div className="mt-8 text-center max-w-2xl px-4">
                <div className="font-accent text-primary-light text-2xl tracking-[0.2em] mb-2 uppercase">
                   {selected.category}
                </div>
                <h3 className="text-white text-3xl font-heading leading-tight italic">
                   "{selected.title}"
                </h3>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
