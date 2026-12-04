'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Laptop, LayoutDashboard, Package, PlusCircle, Settings, ExternalLink, LogOut, Menu, X } from 'lucide-react';

export default function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  };

  const navs = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Inventory', href: '/admin/inventory', icon: Package },
    { name: 'Add Laptop', href: '/admin/inventory/new', icon: PlusCircle },
    { name: 'Business Settings', href: '/admin/settings', icon: Settings }
  ];

  const isNavActive = (href: string) => {
    if (pathname === href) return true;
    if (href === '/admin/inventory') {
      return pathname.startsWith('/admin/inventory/') && !pathname.startsWith('/admin/inventory/new');
    }
    return href !== '/admin/dashboard' && pathname.startsWith(href);
  };

  return (
    <header className="w-full bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-6">
            <Link href="/admin/dashboard" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center font-bold">
                <Laptop className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight">SRI SAI ADMIN</span>
                <span className="text-[10px] text-blue-400 block -mt-1 font-mono">INVENTORY PORTAL</span>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1 ml-4">
              {navs.map(nav => {
                const Icon = nav.icon;
                const active = isNavActive(nav.href);
                return (
                  <Link
                    key={nav.href}
                    href={nav.href}
                    className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                      active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{nav.name}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white font-medium bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
            >
              <span>Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 font-bold bg-slate-800 hover:bg-slate-750 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700 transition-colors"
              aria-label="Toggle Admin Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-4 py-3 space-y-1.5">
          {navs.map(nav => {
            const Icon = nav.icon;
            const active = isNavActive(nav.href);
            return (
              <Link
                key={nav.href}
                href={nav.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors ${
                  active ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{nav.name}</span>
              </Link>
            );
          })}
          <div className="pt-2 mt-2 border-t border-slate-800 flex items-center gap-2 sm:hidden">
            <Link
              href="/"
              target="_blank"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs text-slate-300 hover:text-white font-medium bg-slate-800 px-3 py-2 rounded-lg border border-slate-700"
            >
              <span>Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              onClick={handleLogout}
              className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 font-bold bg-slate-800 px-3 py-2 rounded-lg border border-slate-700"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
