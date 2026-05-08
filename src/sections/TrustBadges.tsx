import { Truck, RefreshCw, Shield, Gem } from 'lucide-react';

const badges = [
  {
    id: 1,
    icon: Truck,
    title: 'DOORSTEP DELIVERIES',
    description: 'Abuja and Lagos Customers',
  },
  {
    id: 2,
    icon: RefreshCw,
    title: 'RETURNS AND EXCHANGE',
    description: 'Within 24-72 hours, T&C Apply',
  },
  {
    id: 3,
    icon: Shield,
    title: 'SECURE SHOPPING',
    description: "You're in safe hands",
  },
  {
    id: 4,
    icon: Gem,
    title: 'OVER 10,000 STYLES',
    description: 'We have everything you need',
  },
];

const TrustBadges = () => {
  return (
    <section className="py-12 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, index) => (
            <div
              key={badge.id}
              className="flex items-start gap-4 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex-shrink-0">
                <badge.icon className="w-8 h-8 text-orange-500 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {badge.title}
                </h3>
                <p className="text-xs text-gray-500">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
