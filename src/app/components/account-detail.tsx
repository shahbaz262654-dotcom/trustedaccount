import { ArrowLeft, ShieldCheck, Mail, Phone, AlertCircle, Lock, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Link, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { db, functions } from "../../lib/firebase";
import { useEffect, useState } from "react";

export function AccountDetail() {
  const { id } = useParams<{ id: string }>();
  const [account, setAccount] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(false);

  const handlePurchase = async () => {
    if (!account) return;
    setProcessingPayment(true);
    try {
      const createPayment = httpsCallable(functions, 'createPayment');
      const response = await createPayment({ accountId: account.id });
      const { mockUrl, message } = response.data as any;

      // In production, this would redirect to the real payment URL
      console.log("Payment initiated:", message);
      if (mockUrl) {
        window.open(mockUrl, "_blank");
      }
      alert(`Demo: Payment link generated for ${account.platform}. \nRedirecting to provider...`);

    } catch (error) {
      console.error("Payment failed:", error);
      alert("Failed to initiate payment. Please try again.");
    } finally {
      setProcessingPayment(false);
    }
  };

  useEffect(() => {
    const fetchAccount = async () => {
      if (!id) return;
      try {
        // Try to find in both collections
        let docRef = doc(db, "trendingAccounts", id);
        let docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          docRef = doc(db, "marketplaceAccounts", id);
          docSnap = await getDoc(docRef);
        }

        if (docSnap.exists()) {
          setAccount({ id: docSnap.id, ...docSnap.data() });
        }
      } catch (error) {
        console.error("Error fetching account:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAccount();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen py-12 px-6 text-white">Loading...</div>;
  }

  if (!account) {
    return <div className="min-h-screen py-12 px-6 text-white bg-[#0a0a0a]">Account not found.</div>;
  }

  return (
    <section className="min-h-screen bg-[#0a0a0a] py-12">
      <div className="container mx-auto max-w-5xl px-6">
        {/* Back Button */}
        <Link to="/marketplace">
          <Button
            variant="ghost"
            className="mb-6 text-gray-400 hover:text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Marketplace
          </Button>
        </Link>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          {/* Left Column - Details */}
          <div className="space-y-6">
            {/* Account Overview */}
            <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 backdrop-blur">
              <div className="mb-6 flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-yellow-600 text-3xl">
                    🏪
                  </div>
                  <div>
                    <h1 className="mb-1 text-2xl font-bold text-white">{account.platform}</h1>
                    <p className="text-gray-400">{account.accountType} Account</p>
                  </div>
                </div>
                <Badge className="border-amber-500/30 bg-amber-500/10 text-amber-400">
                  {account.badge}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-lg border border-white/5 bg-white/[0.02] p-6 md:grid-cols-3">
                <div>
                  <div className="mb-1 text-sm text-gray-500">Account Age</div>
                  <div className="text-lg font-semibold text-white">{account.accountAge}</div>
                </div>
                <div>
                  <div className="mb-1 text-sm text-gray-500">Country</div>
                  <div className="text-lg font-semibold text-white">{account.country}</div>
                </div>
                <div>
                  <div className="mb-1 text-sm text-gray-500">Created</div>
                  <div className="text-lg font-semibold text-white">{account.createdDate}</div>
                </div>
                <div>
                  <div className="mb-1 text-sm text-gray-500">Email Included</div>
                  <div className="flex items-center gap-2 text-lg font-semibold text-emerald-400">
                    <Mail className="h-4 w-4" />
                    Yes
                  </div>
                </div>
                <div>
                  <div className="mb-1 text-sm text-gray-500">Phone Included</div>
                  <div className="flex items-center gap-2 text-lg font-semibold text-emerald-400">
                    <Phone className="h-4 w-4" />
                    Yes
                  </div>
                </div>
                <div>
                  <div className="mb-1 text-sm text-gray-500">Previous Suspensions</div>
                  <div className="text-lg font-semibold text-emerald-400">None</div>
                </div>
              </div>

              <Separator className="my-6 bg-white/10" />

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
                  <div className="mb-1 text-sm text-gray-400">Health Status</div>
                  <div className="flex items-center gap-2 font-semibold text-emerald-400">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    {account.healthStatus}
                  </div>
                </div>
                <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-4">
                  <div className="mb-1 text-sm text-gray-400">Risk Level</div>
                  <div className="font-semibold text-blue-400">{account.riskLevel}</div>
                </div>
              </div>
            </div>

            {/* What's Included */}
            <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-8 backdrop-blur">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-white">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                What's Included
              </h2>
              <ul className="space-y-3">
                {[
                  "Full login credentials (username & password)",
                  "Recovery email access",
                  "Phone number (if applicable)",
                  "Complete account history",
                  "Security setup guide",
                  "24/7 transfer support",
                  "Post-transfer verification assistance",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-300">
                    <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Risk Disclosure */}
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-8 backdrop-blur">
              <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-white">
                <AlertCircle className="h-5 w-5 text-blue-400" />
                Important Information
              </h2>
              <p className="leading-relaxed text-gray-300">
                All accounts are delivered following a controlled transfer process designed to ensure
                security and authenticity. Upon successful transfer and verification, buyer responsibility
                applies. We provide comprehensive support during and after the transfer to ensure a smooth
                transition. Each account is manually verified by our team before listing.
              </p>
            </div>
          </div>

          {/* Right Column - Purchase */}
          <div className="lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur">
              <div className="mb-6">
                <div className="mb-2 text-3xl font-bold text-white">
                  ${account.price.toLocaleString()}
                </div>
                <div className="text-sm text-gray-400">One-time payment via secure escrow</div>
              </div>

              <Button
                size="lg"
                onClick={handlePurchase}
                disabled={processingPayment}
                className="mb-4 w-full bg-emerald-500 text-black hover:bg-emerald-400 disabled:opacity-50"
              >
                {processingPayment ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Lock className="mr-2 h-4 w-4" />
                )}
                {processingPayment ? "Processing..." : "Buy with Escrow"}
              </Button>

              <Separator className="my-6 bg-white/10" />

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                  <div>
                    <div className="mb-1 font-semibold text-white">Escrow Protection</div>
                    <div className="text-sm text-gray-400">
                      Payment held securely until transfer is confirmed
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                  <div>
                    <div className="mb-1 font-semibold text-white">Secure Transfer</div>
                    <div className="text-sm text-gray-400">
                      Guided process with support at every step
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-400" />
                  <div>
                    <div className="mb-1 font-semibold text-white">Verified Account</div>
                    <div className="text-sm text-gray-400">
                      Manually checked and authenticated
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-6 bg-white/10" />

              <div className="rounded-lg border border-white/5 bg-white/[0.02] p-4">
                <div className="mb-2 text-sm font-semibold text-white">Need Help?</div>
                <div className="mb-3 text-sm text-gray-400">
                  Our support team is available 24/7 to answer questions
                </div>
                <Button variant="outline" size="sm" className="w-full border-white/20 text-white">
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
