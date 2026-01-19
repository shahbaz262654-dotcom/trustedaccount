import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  Store,
  LogOut,
  Search,
  Star,
  Database,
  ExternalLink,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { AdminAccountForm } from "./admin-account-form";
import { seedDatabase } from "../../lib/seed";
import { db } from "../../lib/firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";

interface Account {
  id: string;
  platform: string;
  platformType: string;
  createdDate: string;
  ageInMonths: number;
  emailIncluded: boolean;
  orderHistory: string;
  price: number;
  rating: number;
  verified: boolean;
  featured?: boolean;
  description?: string;
}

interface AdminPanelProps {
  trendingAccounts: Account[];
  marketplaceAccounts: Account[];
  onUpdateTrending: (accounts: Account[]) => void;
  onUpdateMarketplace: (accounts: Account[]) => void;
  onLogout: () => void;
}

export function AdminPanel({
  trendingAccounts,
  marketplaceAccounts,
  onUpdateTrending,
  onUpdateMarketplace,
  onLogout,
}: AdminPanelProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"trending" | "marketplace">("trending");
  const [showForm, setShowForm] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | undefined>();
  const [searchQuery, setSearchQuery] = useState("");

  const currentAccounts = activeTab === "trending" ? trendingAccounts : marketplaceAccounts;
  const collectionName = activeTab === "trending" ? "trendingAccounts" : "marketplaceAccounts";

  const filteredAccounts = currentAccounts.filter(
    (account) =>
      account.platform.toLowerCase().includes(searchQuery.toLowerCase()) ||
      account.platformType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSaveAccount = async (account: Account) => {
    try {
      if (editingAccount) {
        // Update existing
        const accountRef = doc(db, collectionName, account.id);
        const { id, ...data } = account; // Separate ID from data
        await updateDoc(accountRef, data);
      } else {
        // Add new
        const { id, ...data } = account; // Don't save the temporary ID
        await addDoc(collection(db, collectionName), data);
      }
      setShowForm(false);
      setEditingAccount(undefined);
    } catch (error) {
      console.error("Error saving account:", error);
      alert("Failed to save account. See console for details.");
    }
  };

  const handleDeleteAccount = async (id: string) => {
    if (confirm("Are you sure you want to delete this account?")) {
      try {
        await deleteDoc(doc(db, collectionName, id));
      } catch (error) {
        console.error("Error deleting account:", error);
        alert("Failed to delete account.");
      }
    }
  };

  const handleEditAccount = (account: Account) => {
    setEditingAccount(account);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setEditingAccount(undefined);
    setShowForm(true);
  };

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  // ...

  // Handlers ...

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-black to-[#0a0a0a]">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* ... Logo ... */}
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-blue-600">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Admin Panel</h1>
                <p className="text-sm text-gray-400">Manage your marketplace</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => navigate("/")}
                variant="outline"
                className="border-white/10 bg-white/5 text-white hover:bg-white/10"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View Live Site
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-white/10 bg-white/5 text-white hover:bg-white/10"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="mb-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-blue-600/10 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Trending Accounts</p>
                <p className="text-3xl font-bold text-white">{trendingAccounts.length}</p>
              </div>
              <TrendingUp className="h-12 w-12 text-emerald-400" />
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-600/10 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Marketplace Accounts</p>
                <p className="text-3xl font-bold text-white">{marketplaceAccounts.length}</p>
              </div>
              <Store className="h-12 w-12 text-blue-400" />
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-amber-500/10 to-orange-600/10 p-6 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Revenue</p>
                <p className="text-3xl font-bold text-white">
                  $
                  {(
                    [...trendingAccounts, ...marketplaceAccounts].reduce(
                      (sum, acc) => sum + acc.price,
                      0
                    ) / 1000
                  ).toFixed(1)}
                  k
                </p>
              </div>
              <Star className="h-12 w-12 text-amber-400" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 rounded-xl border border-white/10 bg-white/5 p-1 backdrop-blur">
          <button
            onClick={() => setActiveTab("trending")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 transition-all ${activeTab === "trending"
              ? "bg-emerald-500 text-white"
              : "text-gray-400 hover:text-white"
              }`}
          >
            <TrendingUp className="h-5 w-5" />
            Trending Catalog
          </button>
          <button
            onClick={() => setActiveTab("marketplace")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 transition-all ${activeTab === "marketplace"
              ? "bg-blue-500 text-white"
              : "text-gray-400 hover:text-white"
              }`}
          >
            <Store className="h-5 w-5" />
            Marketplace
          </button>
        </div>

        {/* Actions Bar */}
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search accounts..."
              className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-gray-500"
            />
          </div>
          <div className="flex gap-3">
            <Button
              onClick={async () => {
                if (confirm("This will add sample data to your database. Continue?")) {
                  const success = await seedDatabase();
                  alert(success ? "Database seeded successfully!" : "Failed to seed database.");
                }
              }}
              variant="outline"
              className="border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300"
            >
              <Database className="mr-2 h-4 w-4" />
              Seed Database
            </Button>
            <Button
              onClick={handleAddNew}
              className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add New Account
            </Button>
          </div>
        </div>

        {/* Accounts Table */}
        <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-white/10 bg-white/5">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Platform
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Created
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Order History
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredAccounts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                      No accounts found
                    </td>
                  </tr>
                ) : (
                  filteredAccounts.map((account) => (
                    <tr
                      key={account.id}
                      className="transition-colors hover:bg-white/5"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-white">{account.platform}</p>
                          <p className="text-sm text-gray-400">{account.platformType}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm text-white">{account.createdDate}</p>
                          <p className="text-xs text-gray-500">
                            {Math.floor(account.ageInMonths / 12)}y {account.ageInMonths % 12}m
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-white">{account.orderHistory}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-emerald-400">
                          ${account.price.toLocaleString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {account.verified && (
                            <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                              Verified
                            </Badge>
                          )}
                          {account.featured && (
                            <Badge className="border-amber-500/30 bg-amber-500/10 text-amber-400">
                              Featured
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleEditAccount(account)}
                            className="rounded-lg border border-blue-500/20 bg-blue-500/10 p-2 text-blue-400 transition-colors hover:bg-blue-500/20"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteAccount(account.id)}
                            className="rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-400 transition-colors hover:bg-red-500/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && (
        <AdminAccountForm
          account={editingAccount}
          onSave={handleSaveAccount}
          onClose={() => {
            setShowForm(false);
            setEditingAccount(undefined);
          }}
        />
      )}
    </div>
  );
}
