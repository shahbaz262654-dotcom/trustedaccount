import { Search, CreditCard, Shield, CheckCircle } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Choose Account",
      description: "Browse our verified inventory and select the perfect account for your needs",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: CreditCard,
      title: "Pay via Escrow",
      description: "Your payment is held securely in escrow until transfer is complete",
      color: "from-emerald-500 to-green-500",
    },
    {
      icon: Shield,
      title: "Secure Transfer",
      description: "We guide you through the secure transfer process with 24/7 support",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: CheckCircle,
      title: "Confirm & Release Payment",
      description: "Verify the account, confirm receipt, and payment is released to seller",
      color: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section className="border-b border-white/5 bg-[#0a0a0a] py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">How It Works</h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            A simple, secure four-step process to safely acquire your verified account
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-12 hidden h-0.5 w-full bg-gradient-to-r from-white/20 to-white/5 lg:block" />
              )}

              {/* Step Card */}
              <div className="relative rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur transition-all hover:border-emerald-500/30">
                {/* Step Number */}
                <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-black">
                  {index + 1}
                </div>

                {/* Icon */}
                <div
                  className={`mb-4 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br ${step.color}`}
                >
                  <step.icon className="h-8 w-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-xl font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400">
            Ready to get started?{" "}
            <button className="font-semibold text-emerald-400 hover:text-emerald-300">
              Browse Accounts
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
