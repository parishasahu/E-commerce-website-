import { useState } from 'react';
import { Star, CheckCircle2, ThumbsUp } from 'lucide-react';
import { motion } from 'motion/react';

const REVIEWS = [
  {
    id: 1,
    author: "Elena R.",
    date: "October 12, 2023",
    rating: 5,
    title: "Perfect Luxury Fit",
    content: "The attention to detail and tailoring on this piece is absolutely phenomenal. It drapes beautifully and the fabric feels incredible against the skin. Definitely worth the investment for a timeless wardrobe staple.",
    helpful: 24,
    verified: true,
    fit: "True to size",
    images: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=200", "https://images.unsplash.com/photo-1485230405346-71acb9518d9c?auto=format&fit=crop&q=80&w=200"]
  },
  {
    id: 2,
    author: "Sarah M.",
    date: "September 28, 2023",
    rating: 5,
    title: "Excellent Fabric Quality",
    content: "I've purchased from many luxury houses before, but this exceeds expectations. The craftsmanship is evident in every seam. I appreciate the understated elegance it brings to my evening looks.",
    helpful: 18,
    verified: true,
    fit: "True to size"
  },
  {
    id: 3,
    author: "Jessica T.",
    date: "September 15, 2023",
    rating: 4,
    title: "Beautiful Minimal Design",
    content: "Gorgeous design and very versatile. I subtracted one star only because the delivery took slightly longer than expected, but the garment itself is flawless. Will definitely be purchasing more from this collection.",
    helpful: 12,
    verified: true,
    fit: "Slightly small"
  },
  {
    id: 4,
    author: "Amanda K.",
    date: "August 30, 2023",
    rating: 5,
    title: "Worth the Premium Price",
    content: "An absolute masterclass in minimalist design. The silhouette is striking yet subtle. It has quickly become the most complimented piece in my collection.",
    helpful: 35,
    verified: true
  },
  {
    id: 5,
    author: "Chloe W.",
    date: "August 14, 2023",
    rating: 5,
    title: "Stunning Craftsmanship",
    content: "You can truly feel the luxury in the weight of the material. It moves with such grace. The packaging was also a beautiful unboxing experience.",
    helpful: 9,
    verified: true,
    fit: "True to size"
  },
  {
    id: 6,
    author: "Olivia H.",
    date: "July 22, 2023",
    rating: 4,
    title: "Elegant and Timeless",
    content: "A beautiful addition to my wardrobe. The only minor issue is the delicate nature of the fabric requires very careful maintenance, but that is to be expected with such premium materials.",
    helpful: 7,
    verified: false,
    fit: "True to size"
  }
];

export function ProductReviews() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const averageRating = 4.8;
  const totalReviews = REVIEWS.length;
  
  const ratingBreakdown = [
    { stars: 5, percentage: 80 },
    { stars: 4, percentage: 20 },
    { stars: 3, percentage: 0 },
    { stars: 2, percentage: 0 },
    { stars: 1, percentage: 0 }
  ];

  return (
    <div className="border-t border-border pt-24 mb-24 max-w-[1400px] mx-auto">
      <h2 className="text-2xl font-medium mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>Customer Reviews</h2>
      
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Reviews Summary */}
        <div className="w-full lg:w-1/3">
          <div className="sticky top-24">
            <div className="flex items-end gap-4 mb-6">
              <h3 className="text-6xl font-light" style={{ fontFamily: "'Playfair Display', serif" }}>{averageRating}</h3>
              <div className="pb-2">
                <div className="flex text-foreground mb-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-4 h-4 ${star <= Math.round(averageRating) ? 'fill-current' : 'text-muted'}`} strokeWidth={1} />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">Based on {totalReviews} reviews</p>
              </div>
            </div>

            <div className="space-y-3 mb-10">
              {ratingBreakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-sm">
                  <span className="w-12 text-muted-foreground">{row.stars} Stars</span>
                  <div className="flex-1 h-1 bg-muted relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-foreground" 
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-muted-foreground">{row.percentage}%</span>
                </div>
              ))}
            </div>

            <button className="w-full py-4 border border-foreground text-foreground uppercase tracking-widest text-xs font-bold hover:bg-foreground hover:text-background transition-colors">
              Write a Review
            </button>
          </div>
        </div>

        {/* Reviews List */}
        <div className="w-full lg:w-2/3 space-y-10">
          {REVIEWS.map((review) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-b border-border pb-10 last:border-0"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-medium uppercase text-sm">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{review.author}</span>
                      {review.verified && (
                        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                          <CheckCircle2 className="w-3 h-3 text-green-600" /> Verified
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                </div>
                <div className="flex text-foreground">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-3 h-3 ${star <= review.rating ? 'fill-current' : 'text-muted'}`} strokeWidth={1} />
                  ))}
                </div>
              </div>

              <h4 className="font-medium text-base mb-2">{review.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {review.content}
              </p>

              {review.fit && (
                <p className="text-xs text-muted-foreground mb-4">
                  <strong className="text-foreground font-medium mr-2">Fit:</strong> {review.fit}
                </p>
              )}

              {review.images && (
                <div className="flex gap-3 mb-6">
                  {review.images.map((img, idx) => (
                    <img 
                      key={idx} 
                      src={img} 
                      alt="Review photo" 
                      className="w-20 h-20 object-cover cursor-pointer hover:opacity-80 transition-opacity border border-border"
                      onClick={() => setActiveImage(img)}
                    />
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="mr-2">Was this helpful?</span>
                <button className="flex items-center gap-1 hover:text-foreground transition-colors group">
                  <ThumbsUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" /> {review.helpful}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Image Lightbox */}
      {activeImage && (
        <div 
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setActiveImage(null)}
        >
          <img src={activeImage} alt="Review photo full" className="max-w-full max-h-full object-contain cursor-default" onClick={e => e.stopPropagation()} />
          <button 
            className="absolute top-6 right-6 text-foreground text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
            onClick={() => setActiveImage(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
