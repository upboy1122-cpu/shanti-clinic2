import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Visit Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              We're Here When You Need Us
            </h3>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground mb-1">Clinic Address</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    In front of Government School, <br />
                    Jagannathpuri Colony, Neelbad, <br />
                    Bhadbhada Road, Bhopal, MP 462044
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground mb-1">Phone</h4>
                  <a href="tel:7554700385" className="text-muted-foreground hover:text-primary transition-colors text-lg">
                    755 470 0385
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-foreground mb-1">Timing</h4>
                  <p className="text-muted-foreground">
                    Monday - Saturday: 9:00 AM - 8:00 PM <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://wa.me/917554700385"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=Shanti+Clinic+Jagannathpuri+Colony+Neelbad+Bhadbhada+Road+Bhopal+MP"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-foreground border border-gray-200 px-6 py-3 rounded-xl font-bold transition-all shadow-sm"
              >
                <MapPin className="w-5 h-5" />
                Get Directions
              </a>
            </div>
          </div>

          <div className="h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-xl border border-gray-200 bg-gray-200">
            <iframe
              title="Shanti Clinic Location"
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU3Rzo&q=Shanti+Clinic+Jagannathpuri+Colony+Neelbad+Bhopal"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}