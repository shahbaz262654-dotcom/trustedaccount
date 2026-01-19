import { ShieldCheck, Lock, Clock, Globe, ShieldAlert } from "lucide-react";

export function TrustBar() {
  const trustItems = [
    {
      icon: ShieldCheck,
      text: "Manual Verification",
    },
    {
      icon: Lock,
      text: "Escrow Protection",
    },
    {
      icon: Clock,
      text: "Aged Accounts Only",
    },
    {
      icon: Globe,
      text: "Global Availability",
    },
    {
      icon: ShieldAlert,
      text: "Secure Transfer Process",
    },
  ];

  return (
    <section className="border-b border-white/5 bg-gradient-to-r from-black via-[#0a0a0a] to-black py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {trustItems.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-300">
              <item.icon className="h-5 w-5 text-emerald-400" />
              <span className="text-sm">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
