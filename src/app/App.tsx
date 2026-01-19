import { useState, useEffect } from "react";
import { Header } from "./components/header";
import { HeroSection } from "./components/hero-section";
import { TrustBar } from "./components/trust-bar";
import { TrendingCatalog } from "./components/trending-catalog";
import { Marketplace } from "./components/marketplace";
import { HowItWorks } from "./components/how-it-works";
import { Footer } from "./components/footer";
import { AccountDetail } from "./components/account-detail";
import { Dashboard } from "./components/dashboard";
import { LiveChat } from "./components/live-chat";
import { AdminLogin } from "./components/admin-login";
import { AdminPanel } from "./components/admin-panel";
import { auth, db } from "../lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, onSnapshot, query } from "firebase/firestore";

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
  icon?: string;
  gradient?: string;
  badge?: string;
  trending?: boolean;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "marketplace" | "account-detail" | "dashboard" | "admin-login" | "admin-panel">("home");
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Data state
  const [trendingAccounts, setTrendingAccounts] = useState<Account[]>([]);
  const [marketplaceAccounts, setMarketplaceAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsAdminAuthenticated(!!currentUser);
      if (!currentUser && currentPage === "admin-panel") {
        setCurrentPage("admin-login");
      }
    });
    return () => unsubscribe();
  }, [currentPage]);

  // Firestore listeners
  useEffect(() => {
    const q = query(collection(db, "trendingAccounts"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const accounts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Account));
      setTrendingAccounts(accounts);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, "marketplaceAccounts"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const accounts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Account));
      setMarketplaceAccounts(accounts);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleViewAccount = (accountId: string) => {
    if (accountId === "marketplace") {
      setCurrentPage("marketplace");
      return;
    }
    setSelectedAccountId(accountId);
    setCurrentPage("account-detail");
  };

  const handleBackToMarketplace = () => {
    setCurrentPage("marketplace");
    setSelectedAccountId(null);
  };

  const handleAdminLogin = () => {
    // Auth state listener will handle the redirect/state update
    setCurrentPage("admin-panel");
  };

  const handleAdminLogout = async () => {
    await signOut(auth);
    setCurrentPage("home");
    setIsAdminAuthenticated(false);
  };

  if (loading && currentPage === "home") {
    // Optional: Add a loading spinner here if desired
  }

  return (
    <div className="dark min-h-screen bg-[#0a0a0a] text-white">
      {currentPage !== "admin-login" && currentPage !== "admin-panel" && (
        <Header onNavigate={setCurrentPage} currentPage={currentPage} />
      )}

      {currentPage === "home" && (
        <>
          <HeroSection onBrowseClick={() => setCurrentPage("marketplace")} />
          <TrustBar />
          <TrendingCatalog onViewAccount={handleViewAccount} accounts={trendingAccounts} />
          <HowItWorks />
        </>
      )}

      {currentPage === "marketplace" && (
        <Marketplace onViewAccount={handleViewAccount} accounts={marketplaceAccounts} />
      )}

      {currentPage === "account-detail" && selectedAccountId && (
        <AccountDetail accountId={selectedAccountId} onBack={handleBackToMarketplace} />
      )}

      {currentPage === "dashboard" && (
        <Dashboard />
      )}

      {currentPage === "admin-login" && (
        <AdminLogin onLogin={handleAdminLogin} />
      )}

      {currentPage === "admin-panel" && (
        <AdminPanel
          trendingAccounts={trendingAccounts}
          marketplaceAccounts={marketplaceAccounts}
          onUpdateTrending={() => { }} // No longer needed as Firestore handles real-time updates
          onUpdateMarketplace={() => { }} // No longer needed
          onLogout={handleAdminLogout}
        />
      )}

      {currentPage !== "admin-login" && currentPage !== "admin-panel" && (
        <>
          <Footer />
          <LiveChat />
        </>
      )}
    </div>
  );
}