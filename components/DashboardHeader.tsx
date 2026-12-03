// 1. CLIENT COMPONENT DIRECTIVE
// Next.js ko batata hai ki ye component browser (client-side) par render hoga,
// taaki isme clicks, hover effects, aur interactive child components kaam kar sakein.
"use client";

// 2. IMPORTS SECTION
// 'lucide-react' library se 3 ready-made SVG icons import kiye gaye hain.
import { Bell, Search, UserCircle } from "lucide-react";
// Custom component import kiya gaya hai jo user ka internet (Online/Offline) status dikhata hai.
import SyncStatusBadge from "@/components/SyncStatusBadge";

// 3. MAIN COMPONENT FUNCTION
export default function DashboardHeader() {
  return (
    // 4. OUTER HEADER CONTAINER (Responsive Layout)
    // Mobile par items upar-niche (flex-col) rahenge, aur small screen (sm:) ya usse badi screen par
    // ek line mein (sm:flex-row) left aur right side mein (justify-between) set ho jayenge.
    <header className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
      
      {/* 5. LEFT SECTION: Greeting & Page Title */}
      <div>
        <p className="text-sm text-muted">Welcome back, Administrator</p>
        <h2 className="mt-1 text-xl font-bold text-foreground">
          School Overview
        </h2>
      </div>

      {/* 6. RIGHT SECTION: Controls, Search, Notifications & Profile */}
      <div className="flex flex-wrap items-center gap-3">
        
        {/* Block A: Online/Offline Status dikhane wala badge */}
        <SyncStatusBadge />

        {/* Block B: Dummy Search Bar Box */}
        {/* 'hidden sm:flex' ka matlab hai mobile par ye chhupa rahega, aur tablet/desktop par dikhega */}
        <div className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">
          <Search size={18} className="text-muted" />
          <span className="text-sm text-muted">Search...</span>
        </div>

        {/* Block C: Notification Bell Button */}
        {/* 'aria-label' screen readers (accessibility) ko batata hai ki ye button notifications ke liye hai */}
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-lg border border-border bg-surface p-2 text-muted hover:bg-light-green hover:text-primary transition-colors cursor-pointer"
        >
          <Bell size={20} />
        </button>

        {/* Block D: User Profile Icon & Name */}
        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-primary" />
          {/* Mobile par sirf icon dikhega, 'Administrator' naam 'sm:' screen ya usse badi screen par dikhega */}
          <span className="hidden text-sm font-medium sm:block">
            Administrator
          </span>
        </div>

      </div>
    </header>
  );
}
