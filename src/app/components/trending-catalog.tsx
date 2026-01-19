import { TrendingUp, Calendar, Mail, ShoppingCart, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

interface Account {
  id: string;
  platform: string;
  platformType: string;
  createdDate: string;
  ageInMonths: number;
  emailIncluded: boolean;
  orderHistory: string;
  price: number;
  icon?: string;
  gradient?: string;
  badge?: string;
  trending?: boolean;
}

interface TrendingCatalogProps {
  accounts: Account[];
}

export function TrendingCatalog({ accounts }: TrendingCatalogProps) {
  return (
    <section className="border-b border-white/5 bg-gradient-to-b from-[#0a0a0a] to-black py-20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <TrendingUp className="h-6 w-6 text-emerald-400" />
            <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Sparkles className="mr-1.5 h-3 w-3" />
              Hot Trending
            </Badge>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Premium Account Catalog
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Handpicked verified accounts available now. All accounts are manually verified and ready
            for immediate transfer.
          </p>
        </div>

        {/* Catalog Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account) => (
            <div
              key={account.id}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur transition-all hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/10"
            >
              {/* Trending Badge */}
              {account.trending && (
                <div className="absolute right-4 top-4 z-10">
                  <div className="flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/20 px-2.5 py-1 backdrop-blur">
                    <TrendingUp className="h-3 w-3 text-amber-400" />
                    <span className="text-xs font-semibold text-amber-400">Trending</span>
                  </div>
                </div>
              )}

              <div className="p-6">
                {/* Header */}
                <div className="mb-5 flex items-start gap-3">
                  <div
                    className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${account.gradient} text-2xl shadow-lg`}
                  >
                    {account.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1 font-semibold text-white">{account.platform}</h3>
                    <Badge
                      className={
                        account.badge === "Premium"
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-400"
                          : account.badge === "Hot"
                            ? "border-red-500/30 bg-red-500/10 text-red-400"
                            : account.badge === "Best Value"
                              ? "border-green-500/30 bg-green-500/10 text-green-400"
                              : "border-blue-500/30 bg-blue-500/10 text-blue-400"
                      }
                    >
                      {account.badge}
                    </Badge>
                  </div>
                </div>

                {/* Account Details */}
                <div className="mb-5 space-y-3">
                  {/* Creation Date */}
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-3">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="h-4 w-4 text-emerald-400" />
                      <span className="text-sm">Created</span>
                    </div>
                    <div className="text-sm font-semibold text-white">{account.createdDate}</div>
                  </div>

                  {/* Email Included */}
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-3">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Mail className="h-4 w-4 text-blue-400" />
                      <span className="text-sm">Email</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Included
                    </div>
                  </div>

                  {/* Order History */}
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-3">
                    <div className="flex items-center gap-2 text-gray-400">
                      <ShoppingCart className="h-4 w-4 text-purple-400" />
                      <span className="text-sm">History</span>
                    </div>
                    <div
                      className={`text-sm font-semibold ${account.orderHistory === "Fresh Account"
                          ? "text-blue-400"
                          : "text-amber-400"
                        }`}
                    >
                      {account.orderHistory}
                    </div>
                  </div>
                </div>

                {/* Account Age Badge */}
                <div className="mb-4 flex items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/5 py-2">
                  <span className="text-sm text-gray-400">Account Age:</span>
                  <span className="ml-2 font-semibold text-emerald-400">
                    {Math.floor(account.ageInMonths / 12)} years {account.ageInMonths % 12} months
                  </span>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <div>
                    <div className="text-2xl font-bold text-white">
                      ${account.price.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">One-time payment</div>
                  </div>
                  <Link to={`/account/${account.id}`}>
                    <Button
                      size="sm"
                      className="bg-emerald-500 text-black hover:bg-emerald-400"
                    >
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Hover Effect Line */}
              <div className="h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <Link to="/marketplace">
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 bg-white/5 text-white hover:bg-white/10"
            >
              View All Accounts
              <TrendingUp className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}