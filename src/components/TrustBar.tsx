import { Star, Award, Heart, Clock } from "lucide-react";

export default function TrustBar() {
  const stats = [
    {
      icon: <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />,
      title: "5.0 Stars",
      subtitle: "24 Google Reviews",
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Trusted Care",
      subtitle: "Expert Specialists",
    },
    {
      icon: <Heart className="w-6 h-6 text-accent" />,
      title: "Compassionate",
      subtitle: "Family First",
    },
    {
      icon: <Clock className="w-6 h-6 text-blue-500" />,
      title: "Convenient",
      subtitle: "Easy Appointments",
    },
  ];

  return (
    <div className="bg-white border-y border-gray-100 py-8 shadow-sm">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-x-0 md:divide-x divide-gray-100">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center px-4">
              <div className="bg-blue-50 p-3 rounded-full mb-3">
                {stat.icon}
              </div>
              <h4 className="font-bold text-lg text-foreground">{stat.title}</h4>
              <p className="text-sm text-muted-foreground">{stat.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}