import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Reviews() {
  const reviews = [
    {
      name: "Ramesh Verma",
      location: "Neelbad",
      text: "Excellent experience. The doctor was very patient and explained my diabetes management plan thoroughly. Highly recommend Shanti Clinic for anyone in Neelbad.",
    },
    {
      name: "Priya Sharma",
      location: "Jagannathpuri Colony",
      text: "Very clean clinic and professional staff. I visited for my thyroid check-up and felt completely at ease. It's great to have such a reliable clinic in our neighborhood.",
    },
    {
      name: "Amit Patel",
      location: "Bhadbhada Road",
      text: "I was suffering from high BP and the treatment here helped stabilize it quickly. The doctor genuinely cares about patients. 5 stars without a doubt.",
    },
  ];

  return (
    <section id="reviews" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Patient Stories</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Loved by Local Families
            </h3>
            <p className="text-lg text-muted-foreground">
              Don't just take our word for it. Read what your neighbors have to say about their experience at Shanti Clinic.
            </p>
          </div>
          
          <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-gray-100">
            <div className="flex -space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <div className="h-8 w-px bg-gray-300" />
            <div>
              <p className="font-bold text-foreground">5.0 / 5.0</p>
              <p className="text-sm text-muted-foreground">24 Google Reviews</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 rounded-2xl p-8 border border-gray-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10 rotate-180" />
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6 italic">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{review.name}</h4>
                  <p className="text-sm text-muted-foreground">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}