import { Stethoscope } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="bg-primary p-1.5 rounded-lg">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold">Shanti Clinic</span>
            </div>
            <p className="text-slate-400 mb-4 max-w-sm">
              General Physician | Diabetes | Thyroid | BP Care | Dental Care
            </p>
            <p className="text-sm text-slate-500">
              Trusted healthcare for your family in Neelbad and Bhadbhada Road.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#reviews" className="hover:text-white transition-colors">Patient Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Phone: 755 470 0385</li>
              <li>Address: Jagannathpuri Colony, Neelbad</li>
              <li>Bhopal, MP 462044</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
          <p>&copy; {currentYear} Shanti Clinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}