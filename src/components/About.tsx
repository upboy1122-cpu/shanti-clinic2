import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Expert Medical Care",
    "Modern Equipment",
    "Welcoming Environment",
    "Dedicated Family Specialists",
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Minimalist Medical Composition instead of an image */}
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute top-0 left-0 w-4/5 h-4/5 bg-blue-50 rounded-3xl -rotate-6 transition-transform hover:rotate-0 duration-500" />
              <div className="absolute bottom-0 right-0 w-4/5 h-4/5 bg-primary/5 rounded-3xl rotate-3 transition-transform hover:rotate-0 duration-500" />
              <div className="absolute inset-4 bg-white rounded-2xl shadow-xl p-8 flex flex-col justify-center border border-gray-100">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                   <div className="text-white font-bold text-2xl">SC</div>
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-4">Shanti Clinic</h3>
                <p className="text-muted-foreground italic mb-6">"Shanti means peace. We bring peace of mind to your family's health."</p>
                <div className="space-y-3 mt-auto">
                  <div className="h-2 bg-gray-100 rounded-full w-3/4" />
                  <div className="h-2 bg-gray-100 rounded-full w-full" />
                  <div className="h-2 bg-gray-100 rounded-full w-5/6" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">About The Clinic</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              A Neighborhood Healthcare Anchor You Can Trust
            </h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Located in the heart of Jagannathpuri Colony, Shanti Clinic is more than just a medical facility. We are your neighbors, dedicated to providing expert, compassionate care to the families of Neelbad and Bhadbhada Road.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              When you walk into our clean, well-lit clinic, you're not just a patient. You're part of our community. Our experienced doctors take the time to know you, understand your health history, and provide personalized treatments that ensure your peace of mind.
            </p>

            <ul className="grid sm:grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="font-medium text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}