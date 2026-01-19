import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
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
      setLoading(false); // Auth is ready, let the app proceed
    });
    return () => unsubscribe();
  }, []);

  // Firestore listeners
  useEffect(() => {
    const q = query(collection(db, "trendingAccounts"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const accounts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Account));
      setTrendingAccounts(accounts);
    }, (error) => {
      console.error("Error fetching trending accounts:", error);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const q = query(collection(db, "marketplaceAccounts"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const accounts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Account));
      setMarketplaceAccounts(accounts);
    }, (error) => {
      console.error("Error fetching marketplace accounts:", error);
    });
    return () => unsubscribe();
  }, []);

  const handleAdminLogout = async () => {
    await signOut(auth);
    setIsAdminAuthenticated(false);
  };

  if (loading) {
    return <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <Router>
      <ScrollToTop />
      <div className="dark min-h-screen bg-[#0a0a0a] text-white">
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin-login" element={
            isAdminAuthenticated ? <Navigate to="/admin" /> : <AdminLogin onLogin={() => { }} />
          } />
          <Route path="/admin" element={
            isAdminAuthenticated ? (
              <AdminPanel
                trendingAccounts={trendingAccounts}
                marketplaceAccounts={marketplaceAccounts}
                onUpdateTrending={() => { }}
                onUpdateMarketplace={() => { }}
                onLogout={handleAdminLogout}
                onViewSite={() => { }} // Navigation handled inside component via Link/navigate
              />
            ) : (
              <Navigate to="/admin-login" />
            )
          } />

          {/* Public Routes */}
          <Route path="*" element={
            <>
              <Header />
              <Routes>
                <Route path="/" element={
                  <>
                    <HeroSection />
                    <TrustBar />
                    <TrendingCatalog onViewAccount={() => { }} accounts={trendingAccounts} />
                    <HowItWorks />
                  </>
                } />
                <Route path="/marketplace" element={
                  <Marketplace onViewAccount={() => { }} accounts={marketplaceAccounts} />
                } />
                <Route path="/account/:id" element={<AccountDetail />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
              <Footer />
              <LiveChat />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}