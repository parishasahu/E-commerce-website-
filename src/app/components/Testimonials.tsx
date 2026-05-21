import { motion } from 'motion/react';

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Vogue',
      role: 'Editorial Review',
      text: "A masterful curation of modern silhouettes. AURA brings an unparalleled editorial eye to the digital retail space, presenting garments with the reverence they deserve.",
    },
    {
      id: 2,
      name: 'Eleanor V.',
      role: 'Private Client',
      text: "The AI styling service elevates the experience entirely. It feels less like an algorithm and more like a private consultation in a Parisian atelier.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
    },
    {
      id: 3,
      name: 'Harper\'s Bazaar',
      role: 'Fashion Tech Feature',
      text: "A stark departure from the noise of typical e-commerce. AURA is a sanctuary for those who view dressing as an intentional, artful practice.",
    },
  ];

  return (
    <div className="py-32 bg-[#f4f3f0] border-t border-[#e5e0db]">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#888888] mb-6">
            Perspectives
          </p>
          <h2
            style={{ fontFamily: "'Playfair Display', serif" }}
            className="text-4xl lg:text-5xl font-medium tracking-tight text-[#111111]"
          >
            In the <span className="italic font-light">Press</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-16 lg:gap-24">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <p className="text-xl lg:text-2xl text-[#111111] mb-12 leading-relaxed font-light" style={{ fontFamily: "'Playfair Display', serif" }}>
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto">
                <div className="w-8 h-[1px] bg-[#111111] mb-6" />
                <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-[#111111] mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#888888]">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
