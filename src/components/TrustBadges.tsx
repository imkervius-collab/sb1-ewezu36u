import { Shield, Zap, Lock, RefreshCcw } from 'lucide-react';

const badges = [
  {
    icon: Shield,
    title: '100% HMPO Compliant',
    description: 'Meets all UK passport photo requirements',
  },
  {
    icon: Zap,
    title: 'Instant Delivery',
    description: 'Get your photo code in seconds',
  },
  {
    icon: Lock,
    title: 'Secure Payment',
    description: 'Processed safely via Stripe',
  },
  {
    icon: RefreshCcw,
    title: 'Money-Back Guarantee',
    description: 'Full refund if your photo is rejected',
  },
];

export default function TrustBadges() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
          {badges.map((badge, i) => (
            <div key={i} className="text-center group">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-navy-50 text-navy-700 mb-3 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                <badge.icon className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-semibold text-navy-900 mb-1">{badge.title}</h3>
              <p className="text-xs text-navy-500 leading-relaxed">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
