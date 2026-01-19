import { Shield, User, Menu, Settings } from "lucide-react";
import { Button } from "./ui/button";

interface HeaderProps {
  onNavigate: (page: "home" | "marketplace" | "dashboard" | "admin-login") => void;
  currentPage: string;
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <button 
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <Shield className="h-7 w-7 text-emerald-400" />
          <span className="text-xl tracking-tight">
            <span className="font-semibold text-white">Trusted</span>
            <span className="text-emerald-400">Accounts</span>
          </span>
        </button>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <button
            onClick={() => onNavigate("marketplace")}
            className={`transition-colors ${
              currentPage === "marketplace" ? "text-emerald-400" : "text-gray-400 hover:text-white"
            }`}
          >
            Marketplace
          </button>
          <button className="text-gray-400 transition-colors hover:text-white">
            How It Works
          </button>
          <button className="text-gray-400 transition-colors hover:text-white">
            Support
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("dashboard")}
            className="text-gray-300 hover:text-white"
          >
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Button>
          <Button className="md:hidden" variant="ghost" size="sm">
            <Menu className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate("admin-login")}
            className="text-gray-300 hover:text-white"
          >
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Admin</span>
          </Button>
        </div>
      </div>
    </header>
  );
}