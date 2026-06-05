import { motion } from "framer-motion";
import { MessageCircle, MapPin, UserCheck } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Book via WhatsApp",
      description: "Send us a quick message to check availability and book your slot instantly. No waiting on hold.",
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Visit the Clinic",
      description: "Arrive at our welcoming clinic in Jagannathpuri Colony. Enjoy a clean, calm waiting environment.",
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Get Expert Care",
      description: "Consult with our experienced doctors who take the time to listen and provide accurate treatment.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-primary text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-white/5 blur-3xl rounded-full" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-blue-200 font-bold tracking-wide uppercase text-sm mb-3">Simple Process</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h3>
          <p className="text-blue-100 text-lg">
            Getting the care you need is straightforward and hassle-free.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-white/20 border-dashed border-t-2 border-white/30" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 bg-white text-primary rounded-full flex items-center justify-center mb-6 shadow-xl relative z-10">
                {step.icon}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold border-4 border-primary">
                  {index + 1}
                </div>
              </div>
              <h4 className="text-xl font-bold mb-3">{step.title}</h4>
              <p className="text-blue-100 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://wa.me/917554700385"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-white text-primary hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg"
          >
            Start on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}