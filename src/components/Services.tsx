import { motion } from "framer-motion";
import { Stethoscope, Activity, Droplet, HeartPulse, Smile } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "General Physician Consultation",
      description: "Comprehensive medical check-ups, diagnosis, and treatment for everyday illnesses and fevers.",
      icon: <Stethoscope className="w-8 h-8" />,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Diabetes Management",
      description: "Expert care for managing blood sugar levels, preventing complications, and lifestyle guidance.",
      icon: <Droplet className="w-8 h-8" />,
      color: "bg-teal-50 text-teal-600",
    },
    {
      title: "Thyroid Treatment",
      description: "Accurate diagnosis and ongoing management of hypothyroidism and hyperthyroidism.",
      icon: <Activity className="w-8 h-8" />,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Blood Pressure Care",
      description: "Regular monitoring and treatment plans for hypertension to ensure long-term heart health.",
      icon: <HeartPulse className="w-8 h-8" />,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Dental Consultation",
      description: "Professional oral health check-ups, preventive care, and guidance for a healthy smile.",
      icon: <Smile className="w-8 h-8" />,
      color: "bg-cyan-50 text-cyan-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="services" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Care Under One Roof
          </h3>
          <p className="text-lg text-muted-foreground">
            We offer a wide range of specialized medical services tailored to meet the needs of every family member.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow ${
                index === 4 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${service.color}`}>
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}