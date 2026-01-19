import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Account {
  id: string;
  platform: string;
  platformType: string;
  accountAge?: string;
  country?: string;
  accountType?: string;
  healthStatus?: string;
  previousActivity?: boolean;
  price: number;
  badge?: string;
  riskLevel?: string;
}

interface AccountCardProps {
  account: Account;
}

const platformIcons: Record<string, string> = {
  "amazon-seller": "🏪",
  "amazon-buyer": "📦",
  "ebay": "🔨",
  "shopify": "🛍️",
  "etsy": "🎨",
};

const platformColors: Record<string, string> = {
  "amazon-seller": "from-orange-500 to-yellow-600",
  "amazon-buyer": "from-blue-500 to-cyan-600",
  "ebay": "from-red-500 to-pink-600",
  "shopify": "from-green-500 to-emerald-600",
  "etsy": "from-orange-400 to-red-500",
};

export function AccountCard({ account }: AccountCardProps) {
  const healthStatus = account.healthStatus || "Excellent";
  const healthColor =
    healthStatus === "Excellent"
      ? "text-emerald-400 bg-emerald-400"
      : "text-yellow-400 bg-yellow-400";

  const badge = account.badge || "Verified";
  const badgeVariant =
    badge === "Premium"
      ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
      : badge === "High Trust"
        ? "border-blue-500/30 bg-blue-500/10 text-blue-400"
        : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";

  const accountAge = account.accountAge || "N/A";
  const country = account.country || "Global";
  const accountType = account.accountType || "Personal";
  const riskLevel = account.riskLevel || "Low";

  return (
    <div className="group overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] transition-all hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/5">
      <div className="p-6">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${platformColors[account.platformType] || "from-gray-500 to-gray-600"
                } text-2xl`}
            >
              {platformIcons[account.platformType] || "💼"}
            </div>
            <div>
              <h3 className="font-semibold text-white">{account.platform}</h3>
              <p className="text-sm text-gray-400">{accountType}</p>
            </div>
          </div>
          <Badge className={badgeVariant}>{badge}</Badge>
        </div>

        {/* Info Grid */}
        <div className="mb-4 grid grid-cols-2 gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-4">
          <div>
            <div className="mb-1 text-xs text-gray-500">Account Age</div>
            <div className="text-sm font-semibold text-white">{accountAge}</div>
          </div>
          <div>
            <div className="mb-1 text-xs text-gray-500">Country</div>
            <div className="text-sm font-semibold text-white">{country}</div>
          </div>
          <div>
            <div className="mb-1 text-xs text-gray-500">Health Status</div>
            <div className={`flex items-center gap-1.5 text-sm font-semibold ${healthColor.split(" ")[0]}`}>
              <div className={`h-1.5 w-1.5 rounded-full ${healthColor.split(" ")[1]}`} />
              {healthStatus}
            </div>
          </div>
          <div>
            <div className="mb-1 text-xs text-gray-500">Risk Level</div>
            <div className="text-sm font-semibold text-blue-400">{riskLevel}</div>
          </div>
        </div>

        {/* Previous Activity */}
        <div className="mb-4 flex items-center justify-between text-sm">
          <span className="text-gray-400">Previous Activity:</span>
          <span className={account.previousActivity ? "text-emerald-400" : "text-gray-500"}>
            {account.previousActivity ? "Yes" : "No"}
          </span>
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between border-t border-white/5 pt-4">
          <div>
            <div className="text-2xl font-bold text-white">${account.price.toLocaleString()}</div>
            <div className="text-xs text-gray-500">One-time payment</div>
          </div>
          <Link to={`/account/${account.id}`}>
            <Button
              size="sm"
              className="group/btn bg-emerald-500 text-black hover:bg-emerald-400"
            >
              View Details
              <ArrowRight className="ml-1.5 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Hover Effect */}
      <div className="h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-emerald-500 opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
