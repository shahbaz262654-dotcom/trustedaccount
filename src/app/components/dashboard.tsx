import { ShoppingBag, Clock, MessageSquare, AlertTriangle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";

export function Dashboard() {
  const purchasedAccounts = [
    {
      id: "1",
      platform: "Amazon Seller Central",
      date: "Jan 5, 2026",
      status: "Completed",
      price: 2499,
    },
    {
      id: "2",
      platform: "eBay Seller",
      date: "Dec 28, 2025",
      status: "In Transfer",
      price: 1799,
    },
  ];

  return (
    <section className="min-h-screen bg-[#0a0a0a] py-12">
      <div className="container mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-400">Manage your purchased accounts and transactions</p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur">
            <div className="mb-2 flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-emerald-400" />
              <span className="text-sm text-gray-400">Purchased</span>
            </div>
            <div className="text-2xl font-bold text-white">2</div>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur">
            <div className="mb-2 flex items-center gap-2">
              <Clock className="h-5 w-5 text-yellow-400" />
              <span className="text-sm text-gray-400">In Progress</span>
            </div>
            <div className="text-2xl font-bold text-white">1</div>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur">
            <div className="mb-2 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-400" />
              <span className="text-sm text-gray-400">Messages</span>
            </div>
            <div className="text-2xl font-bold text-white">0</div>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur">
            <div className="mb-2 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <span className="text-sm text-gray-400">Disputes</span>
            </div>
            <div className="text-2xl font-bold text-white">0</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 backdrop-blur">
          <Tabs defaultValue="accounts" className="w-full">
            <TabsList className="mb-6 bg-white/5">
              <TabsTrigger value="accounts">Purchased Accounts</TabsTrigger>
              <TabsTrigger value="escrow">Escrow Status</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            <TabsContent value="accounts" className="space-y-4">
              {purchasedAccounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-white/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-yellow-600 text-xl">
                      🏪
                    </div>
                    <div>
                      <div className="font-semibold text-white">{account.platform}</div>
                      <div className="text-sm text-gray-400">Purchased on {account.date}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-semibold text-white">
                        ${account.price.toLocaleString()}
                      </div>
                      <Badge
                        className={
                          account.status === "Completed"
                            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                            : "border-yellow-500/30 bg-yellow-500/10 text-yellow-400"
                        }
                      >
                        {account.status}
                      </Badge>
                    </div>
                    <Button variant="outline" size="sm" className="border-white/20 text-white">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}

              {purchasedAccounts.length === 0 && (
                <div className="py-12 text-center">
                  <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-gray-600" />
                  <p className="text-gray-400">No purchased accounts yet</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="escrow">
              <div className="rounded-lg border border-white/5 bg-white/[0.02] p-6">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white">eBay Seller Account</h3>
                    <p className="text-sm text-gray-400">Transaction ID: ESC-2025-00142</p>
                  </div>
                  <Badge className="border-yellow-500/30 bg-yellow-500/10 text-yellow-400">
                    In Escrow
                  </Badge>
                </div>

                <Separator className="my-4 bg-white/10" />

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Amount</span>
                    <span className="font-semibold text-white">$1,799.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Escrow Status</span>
                    <span className="text-yellow-400">Awaiting Transfer Confirmation</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Time Remaining</span>
                    <span className="text-white">5 days 14 hours</span>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button className="flex-1 bg-emerald-500 text-black hover:bg-emerald-400">
                    Confirm Receipt
                  </Button>
                  <Button variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10">
                    Dispute
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="messages">
              <div className="py-12 text-center">
                <MessageSquare className="mx-auto mb-4 h-12 w-12 text-gray-600" />
                <p className="text-gray-400">No messages</p>
              </div>
            </TabsContent>

            <TabsContent value="security">
              <div className="space-y-4">
                <div className="rounded-lg border border-white/5 bg-white/[0.02] p-6">
                  <h3 className="mb-4 font-semibold text-white">Security Instructions</h3>
                  <ul className="space-y-3">
                    {[
                      "Change all passwords immediately after receiving account credentials",
                      "Enable two-factor authentication on all accounts",
                      "Update recovery email and phone number to your own",
                      "Review account activity and settings thoroughly",
                      "Keep all transfer documentation for your records",
                    ].map((instruction, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-gray-300">
                        <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                        <span>{instruction}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
