import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function TrendingCollections() {
  const collections = [
    {
      title: 'Outerwear',
      subtitle: 'The New Volume',
      items: 'Discover',
      image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1974&auto=format&fit=crop',
      textColor: 'text-white',
    },
    {
      title: 'Knitwear',
      subtitle: 'Textural Studies',
      items: 'Discover',
      image: 'https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?q=80&w=1972&auto=format&fit=crop',
      textColor: 'text-white',
    },
    {
      title: 'Tailoring',
      subtitle: 'Sharp Lines',
      items: 'Discover',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=2080&auto=format&fit=crop',
      textColor: 'text-white',
    },
  ];

  return (
    <div className="py-24 bg-[#faf9f6]">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col mb-12 gap-4"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#888888]">
            Curated Contexts
          </p>
          <div className="flex items-end justify-between">
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl lg:text-5xl font-medium tracking-tight text-[#111111]"
            >
              Essential <span className="italic font-light">Categories</span>
            </h2>
            <button className="hidden md:flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#111111] hover:text-[#555555] transition-colors border-b border-[#111111] pb-1 w-max">
              View All Series
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((collection, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0 bg-[#e5e0db]">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[2s] ease-out brightness-[0.7] group-hover:brightness-[0.6]"
                />
              </div>

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col justify-end">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.2 }}
                  className={collection.textColor}
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.3em] mb-3 opacity-90">
                    {collection.subtitle}
                  </p>
                  <h3
                    className="text-3xl font-medium mb-6 tracking-wide"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {collection.title}
                  </h3>
                  
                  <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] border-b border-white pb-1 w-max opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                    {collection.items}
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
