import { Shield, Bitcoin, Wallet } from "lucide-react";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";

export function Footer() {
  const footerLinks = {
    Company: ["About Us", "How It Works", "Contact"],
    Legal: ["Terms of Service", "Privacy Policy", "Risk Disclosure"],
    Support: ["Help Center", "Security Guide", "FAQ"],
  };

  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="container mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <Shield className="h-6 w-6 text-emerald-400" />
              <span className="text-lg tracking-tight">
                <span className="font-semibold text-white">Trusted</span>
                <span className="text-emerald-400">Accounts</span>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              A premium, secure marketplace for verified and aged online platform accounts. Operating
              with full transparency and professional standards.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 font-semibold text-white">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button className="text-sm text-gray-400 transition-colors hover:text-white">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-white/10" />

        {/* Payment Methods */}
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">
            <Wallet className="h-4 w-4 text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-300">Accepted Payment Methods</h3>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            {/* Bitcoin */}
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur transition-colors hover:border-orange-500/30 hover:bg-white/10">
              <Bitcoin className="h-5 w-5 text-orange-400" />
              <span className="text-sm font-medium text-white">Bitcoin</span>
            </div>

            {/* Ethereum */}
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur transition-colors hover:border-blue-500/30 hover:bg-white/10">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" fill="#627EEA"/>
              </svg>
              <span className="text-sm font-medium text-white">Ethereum</span>
            </div>

            {/* USDT */}
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur transition-colors hover:border-emerald-500/30 hover:bg-white/10">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" fill="#26A17B"/>
                <path d="M13.5 10.5V8.7h3.3V6.3H7.2v2.4h3.3v1.8C8.4 10.8 7 11.4 7 12.3c0 .9 1.4 1.5 3.5 1.8v3.6h3v-3.6c2.1-.3 3.5-.9 3.5-1.8 0-.9-1.4-1.5-3.5-1.8zm-3 2.1c-1.2-.2-2.1-.6-2.1-1.2s.9-1 2.1-1.2v2.4zm3 0v-2.4c1.2.2 2.1.6 2.1 1.2s-.9 1-2.1 1.2z" fill="white"/>
              </svg>
              <span className="text-sm font-medium text-white">USDT</span>
            </div>

            {/* Binance Pay */}
            <div className="flex items-center gap-2 rounded-lg border border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 px-4 py-2.5 backdrop-blur transition-colors hover:border-amber-500/40">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <path d="M16.624 13.9202l2.7175 2.7154-7.353 7.353-7.353-7.353 2.7175-2.7164 4.6355 4.6595 4.6356-4.6595zm4.6366-4.6366L24 12l-2.7154 2.7164L18.5682 12l2.6924-2.7164zm-9.272.001l2.7163 2.6914-2.7164 2.7174-2.7174-2.7144 2.7175-2.6914zm-9.273-.001L5.4088 12l-2.6914 2.6924L0 12l2.7164-2.7164zM11.9885.0115l7.353 7.329-2.7174 2.7154-4.6356-4.6356-4.6355 4.6595-2.7174-2.7154 7.353-7.353z" fill="#F3BA2F"/>
              </svg>
              <span className="text-sm font-medium text-amber-400">Binance Pay</span>
              <Badge className="ml-1 border-amber-500/30 bg-amber-500/20 px-1.5 py-0 text-[10px] text-amber-300">
                Recommended
              </Badge>
            </div>

            {/* USDC */}
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur transition-colors hover:border-blue-400/30 hover:bg-white/10">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" fill="#2775CA"/>
                <path d="M14.5 12c0-1.38-1.12-2.5-2.5-2.5S9.5 10.62 9.5 12s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5zm3 0c0 3.04-2.46 5.5-5.5 5.5S6.5 15.04 6.5 12 8.96 6.5 12 6.5s5.5 2.46 5.5 5.5z" fill="white"/>
              </svg>
              <span className="text-sm font-medium text-white">USDC</span>
            </div>

            {/* Litecoin */}
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur transition-colors hover:border-gray-400/30 hover:bg-white/10">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="11" fill="#345D9D"/>
                <path d="M10.5 15.5l1-3.5-1.5.5.5-2 1.5-.5 1.5-5h3l-1.5 4.5 1.5-.5-.5 2-1.5.5-1 3h5l-.5 2h-8z" fill="white"/>
              </svg>
              <span className="text-sm font-medium text-white">Litecoin</span>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-gray-500 md:text-left">
            All crypto payments are processed through secure escrow with instant confirmation
          </p>
        </div>

        <Separator className="my-8 bg-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>© 2026 TrustedAccounts. All rights reserved.</p>
          <p className="text-center md:text-right">
            Designed for professional use. Exercise due diligence.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 rounded-lg border border-white/5 bg-white/[0.02] p-4">
          <p className="text-xs leading-relaxed text-gray-500">
            <strong className="text-gray-400">Important Disclaimer:</strong> All accounts are sold as-is
            following verification. Buyers are responsible for compliance with platform terms of service.
            This marketplace operates as a private B2B service. Transactions are final upon confirmed
            transfer. Not intended for collection of personally identifiable information or sensitive data.
          </p>
        </div>
      </div>
    </footer>
  );
}