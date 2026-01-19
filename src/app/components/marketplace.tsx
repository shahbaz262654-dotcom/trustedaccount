import { useState } from "react";
import { Filter } from "lucide-react";
import { Button } from "./ui/button";
import { MarketplaceFilters } from "./marketplace-filters";
import { AccountCard } from "./account-card";
import { Badge } from "./ui/badge";

interface Account {
  id: string;
  platform: string;
  platformType: string;
  createdDate?: string;
  ageInMonths?: number;
  emailIncluded?: boolean;
  orderHistory?: string;
  price: number;
  rating?: number;
  verified?: boolean;
  featured?: boolean;
  description?: string;
  // AccountCard specific fields (optional)
  accountAge?: string;
  country?: string;
  accountType?: string;
  healthStatus?: string;
  previousActivity?: boolean;
  badge?: string;
  riskLevel?: string;
  icon?: string;
  gradient?: string;
  trending?: boolean;
}

interface MarketplaceProps {
  onViewAccount: (accountId: string) => void;
  accounts: Account[];
}

export function Marketplace({ onViewAccount, accounts }: MarketplaceProps) {
  const [showFilters, setShowFilters] = useState(true);

  // Extract unique platforms and types ensuring string type safely
  const platforms = Array.from(new Set(accounts.map((a) => a.platform))).filter(Boolean).sort();
  const platformTypes = Array.from(new Set(accounts.map((a) => a.platformType))).filter(Boolean).sort();

  // Helper to format platform type for display (e.g., "amazon-buyer" -> "Amazon Buyer")
  const formatPlatformType = (type: string) => {
    return type
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <section className="min-h-screen bg-[#0a0a0a] py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-white">Account Marketplace</h1>
            <p className="text-gray-400">Premium verified accounts ready for immediate transfer</p>
          </div>
          <Button
            variant="outline"
            className="border-white/20 bg-white/5 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-sm text-gray-400">
            Showing <span className="font-semibold text-white">{accounts.length}</span> accounts
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Sort by:</span>
            <select className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white focus:border-emerald-500 focus:outline-none">
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Account Age: Newest</option>
              <option>Account Age: Oldest</option>
            </select>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:sticky lg:top-24 lg:h-fit">
              <MarketplaceFilters
                platforms={platforms}
                platformTypes={platformTypes.map(type => ({ value: type, label: formatPlatformType(type) }))}
              />
            </div>
          )}

          {/* Account Grid */}
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {accounts.map((account) => (
              <AccountCard
                key={account.id}
                account={account}
                onViewDetails={() => onViewAccount(account.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}