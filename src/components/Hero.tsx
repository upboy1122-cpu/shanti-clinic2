import { motion } from "framer-motion";
import { Phone, ArrowRight, ShieldCheck, Star, Clock, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex overflow-hidden pt-16">

      {/* Full split background */}
      <div className="absolute inset-0 flex -z-0 pointer-events-none">
        <div
          className="w-full lg:w-1/2 h-full"
          style={{ background: "linear-gradient(135deg, #0a2d6e 0%, #1047a9 60%, #1565c0 100%)" }}
        >
          {/* Medical cross pattern */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='20' y='8' width='8' height='32' rx='2' fill='%23ffffff'/%3E%3Crect x='8' y='20' width='32' height='8' rx='2' fill='%23ffffff'/%3E%3C/svg%3E")`,
            }}
          />
        </div>
        <div className="hidden lg:block w-1/2 h-full bg-white" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 w-full min-h-[calc(100vh-4rem)] items-center py-16">

          {/* LEFT — text on blue */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-white lg:pr-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full bg-white/15 text-white/90 text-sm font-medium border border-white/20">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Jagannathpuri Colony, Neelbad, Bhopal</span>
            </div>

            <h1 className="text-4xl md:text-5xl xl:text-[3.5rem] font-extrabold leading-[1.1] mb-5 tracking-tight">
              Trusted Healthcare<br />
              <span className="text-blue-200">For Your Family</span>
            </h1>

            <p className="text-blue-100/90 text-base font-semibold mb-4 tracking-wide">
              General Physician · Diabetes · Thyroid · BP · Dental Care
            </p>

            <p className="text-white/70 text-base md:text-lg mb-10 leading-relaxed max-w-md">
              Serving families in Jagannathpuri, Neelbad &amp; Bhadbhada Road with compassionate, expert care — from routine check-ups to chronic condition management.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="https://wa.me/917554700385"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-book-appointment"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0a2d6e] hover:bg-blue-50 px-7 py-4 rounded-xl font-bold text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:7554700385"
                data-testid="button-call-now"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 px-7 py-4 rounded-xl font-bold text-base transition-all"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 border-t border-white/20 pt-8">
              {[
                { value: "5.0★", label: "Google Rating" },
                { value: "24+", label: "Patient Reviews" },
                { value: "1000+", label: "Families Served" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-white">{s.value}</p>
                  <p className="text-xs text-blue-200/80 font-medium mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — doctor image with floating badges */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px]">

              {/* Doctor image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=740&fit=crop&crop=faces,center&q=85"
                  alt="Doctor at Shanti Clinic"
                  className="w-full h-[460px] object-cover object-top"
                  data-testid="img-doctor"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2d6e]/25 via-transparent to-transparent" />

                {/* Medical cross badge */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
                    <rect x="9" y="3" width="6" height="18" rx="1.5" fill="#dc2626" />
                    <rect x="3" y="9" width="18" height="6" rx="1.5" fill="#dc2626" />
                  </svg>
                </div>
              </div>

              {/* Clinic Open badge */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="absolute -left-8 top-8 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100/80 flex items-center gap-3"
              >
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                </span>
                <div>
                  <p className="text-xs font-bold text-gray-800 whitespace-nowrap">Clinic Open Today</p>
                  <p className="text-[11px] text-gray-500">Walk-ins Welcome</p>
                </div>
              </motion.div>

              {/* Google Rating badge */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.75, duration: 0.5 }}
                className="absolute -right-6 bottom-20 bg-white rounded-2xl px-4 py-3 shadow-xl border border-gray-100/80"
              >
                <div className="flex items-center gap-0.5 mb-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm font-bold text-gray-800">5.0 / 5.0</p>
                <p className="text-[11px] text-gray-500">24 Google Reviews</p>
              </motion.div>

              {/* Timing badge */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.95, duration: 0.5 }}
                className="absolute -left-6 bottom-10 bg-[#0a2d6e] text-white rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3"
              >
                <Clock className="w-4 h-4 text-blue-200 shrink-0" />
                <div>
                  <p className="text-[10px] text-blue-200 font-medium uppercase tracking-wide">Timings</p>
                  <p className="text-xs font-bold whitespace-nowrap">9AM – 9PM · Mon–Sat</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Bottom trust bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="absolute bottom-6 left-0 right-0 z-20 flex justify-center"
      >
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-full px-6 py-2.5 shadow-lg text-sm font-semibold text-gray-700">
          <ShieldCheck className="w-4 h-4 text-[#1047a9] shrink-0" />
          Trusted by families across Neelbad &amp; Bhadbhada Road
        </div>
      </motion.div>

    </section>
  );
}
