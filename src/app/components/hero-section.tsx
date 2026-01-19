import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface HeroSectionProps {
  onBrowseClick: () => void;
}

export function HeroSection({ onBrowseClick }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-gradient-to-b from-black via-[#0a0a0a] to-[#0a0a0a]">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      <div className="container relative mx-auto grid gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
        {/* Left Side - Content */}
        <div className="flex flex-col justify-center space-y-6">
          <Badge className="w-fit border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
            Verified & Secure Platform
          </Badge>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white lg:text-5xl xl:text-6xl">
            Buy Verified & Aged
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
              Marketplace Accounts
            </span>
            <br />
            <span className="text-3xl lg:text-4xl">— Safely</span>
          </h1>

          <p className="max-w-xl text-lg text-gray-400">
            Amazon • eBay • Seller Central • More
            <br />
            <span className="text-emerald-400">Secure Escrow</span> • Verified Inventory • Instant Transfer
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              onClick={onBrowseClick}
              className="group bg-emerald-500 text-black hover:bg-emerald-400"
            >
              Browse Accounts
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 bg-white/5 text-white hover:bg-white/10"
            >
              How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-4">
            <div>
              <div className="text-2xl font-bold text-white">2,400+</div>
              <div className="text-sm text-gray-500">Accounts Sold</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">98.5%</div>
              <div className="text-sm text-gray-500">Success Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">24/7</div>
              <div className="text-sm text-gray-500">Support</div>
            </div>
          </div>
        </div>

        {/* Right Side - Dashboard Preview */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 shadow-2xl backdrop-blur">
            {/* Mock Account Card */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">Featured Account</div>
                <Badge className="border-amber-500/30 bg-amber-500/10 text-amber-400">
                  Premium
                </Badge>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-600">
                  <svg className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-white">Amazon Seller Central</div>
                  <div className="text-sm text-gray-400">Business Account</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-lg border border-white/5 bg-white/[0.02] p-4">
                <div>
                  <div className="text-xs text-gray-500">Account Age</div>
                  <div className="font-semibold text-white">2 Years 4 Months</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Country</div>
                  <div className="font-semibold text-white">United States</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Health Status</div>
                  <div className="flex items-center gap-1 font-semibold text-emerald-400">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    Excellent
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Risk Level</div>
                  <div className="font-semibold text-blue-400">Low</div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <div className="text-2xl font-bold text-white">$2,499</div>
                  <div className="text-xs text-gray-500">One-time payment</div>
                </div>
                <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  Available
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
