"use client";

import Link from "next/link";
import {
  Trophy,
  Shield,
  Wallet,
  ChevronRight,
  Users,
  Zap,
  CheckCircle,
  Music,
  Code,
  Video,
  Mic,
  MessageSquare,
  ArrowRight,
  Star,
  TrendingUp,
  Globe,
  Sparkles
} from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      icon: Trophy,
      title: "Competitive Tournaments",
      description:
        "Join daily tournaments with players from around the world. From rookie cups to champion showdowns, there's a bracket for every skill level.",
      color: "from-amber-500/20 to-amber-600/20",
      iconColor: "text-amber-400",
    },
    {
      icon: Wallet,
      title: "Secure Wallet System",
      description:
        "Your funds are protected with enterprise-grade security. Instant deposits, fast withdrawals, and full transaction transparency.",
      color: "from-[var(--brand)]/20 to-[var(--brand-600)]/20",
      iconColor: "text-[var(--brand-400)]",
    },
    {
      icon: Shield,
      title: "Fair Play Guaranteed",
      description:
        "Advanced anti-cheat detection, verified match results, and a dedicated dispute resolution system ensure every game is fair.",
      color: "from-blue-500/20 to-blue-600/20",
      iconColor: "text-blue-400",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create Your Account",
      description:
        "Sign up in seconds with your TournaX Player ID. No complicated setup required.",
      icon: Users,
    },
    {
      number: "02",
      title: "Join a Tournament",
      description:
        "Browse active tournaments, pay the entry fee from your wallet, and secure your spot in the bracket.",
      icon: Trophy,
    },
    {
      number: "03",
      title: "Compete & Earn",
      description:
        "Play your matches, submit results, and climb the ranks. Winnings are instantly credited to your wallet.",
      icon: Zap,
    },
  ];

  const stats = [
    { value: "50K+", label: "Active Players", icon: Users },
    { value: "$2.5M", label: "Prizes Awarded", icon: TrendingUp },
    { value: "1,200+", label: "Tournaments", icon: Trophy },
    { value: "99.9%", label: "Uptime", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--brand)] to-emerald-700 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[var(--brand-400)] to-[var(--brand-600)] bg-clip-text text-transparent">
                TournaX
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/login"
                className="text-slate-300 hover:text-white transition-colors text-sm font-medium"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 rounded-lg bg-[var(--brand-600)] hover:bg-[var(--brand)] text-white text-sm font-medium transition-all hover:shadow-lg hover:shadow-[var(--brand)]/25"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--brand)]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--brand)]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--brand)]/10 border border-[var(--brand)]/20 text-[var(--brand-400)] text-sm font-medium mb-8 animate-fade-in">
            <Star className="w-4 h-4" />
            New Season Started — $50,000 Prize Pool
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in">
            Compete.{" "}
            <span className="bg-gradient-to-r from-[var(--brand-400)] to-[var(--brand-600)] bg-clip-text text-transparent">
              Win.
            </span>{" "}
            Earn.
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-in">
            The ultimate tournament platform for TournaX players. Join
            competitive brackets, prove your skills, and earn real prizes.
          </p>

          <div className="relative h-64 sm:h-80 lg:h-96 max-w-4xl mx-auto mb-12">
            {/* Central character/mascot area */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-2xl shadow-red-500/30 animate-float">
                <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
              </div>
            </div>

            {/* Floating product icons */}
            <div
              className="absolute top-4 left-8 sm:left-16 animate-float"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20 rotate-[-12deg]">
                <Music className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <span className="text-[10px] font-bold text-violet-700 mt-1 block text-center">
                Music
              </span>
            </div>

            <div
              className="absolute top-8 right-8 sm:right-20 animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-500/20 rotate-[8deg]">
                <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
              </div>
              <span className="text-[10px] font-bold text-amber-700 mt-1 block text-center">
                Token
              </span>
            </div>

            <div
              className="absolute bottom-8 left-12 sm:left-24 animate-float"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/20 rotate-[6deg]">
                <Code className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <span className="text-[10px] font-bold text-orange-700 mt-1 block text-center">
                M2.5
              </span>
            </div>

            <div
              className="absolute bottom-4 right-12 sm:right-24 animate-float"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20 rotate-[-8deg]">
                <Video className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
              </div>
              <span className="text-[10px] font-bold text-blue-700 mt-1 block text-center">
                Video
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
            <Link
              href="/register"
              className="px-8 py-4 rounded-xl bg-[var(--brand-600)] hover:bg-[var(--brand)] text-white font-semibold text-lg transition-all hover:shadow-xl hover:shadow-[var(--brand)]/25 flex items-center gap-2"
            >
              Join Tournament
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/tournaments"
              className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-lg transition-all border border-white/10"
            >
              Browse Tournaments
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex justify-center mb-2">
                    <Icon className="w-5 h-5 text-[var(--brand-400)]" />
                  </div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-slate-400">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Players Choose Us
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Built by players, for players. Every feature is designed to give
              you the best competitive experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="glass-card rounded-2xl p-8 hover-lift group animate-fade-in"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-7 h-7 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-32 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Get started in minutes. Three simple steps to begin your
              competitive journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-1/3 left-1/3 right-1/3 h-px bg-gradient-to-r from-[var(--brand)]/50 to-[var(--brand)]/50" />

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative text-center animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--brand)]/20 to-[var(--brand-600)]/20 border border-[var(--brand)]/20 mb-6 relative z-10">
                    <Icon className="w-8 h-8 text-[var(--brand-400)]" />
                  </div>
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[var(--brand-600)] flex items-center justify-center text-white text-sm font-bold z-20">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--brand)]/5 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Prove Your Skills?
          </h2>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            Join thousands of players already competing on the TournaX
            Tournament Arena. Your next victory is just one click away.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="px-8 py-4 rounded-xl bg-[var(--brand-600)] hover:bg-[var(--brand)] text-white font-semibold text-lg transition-all hover:shadow-xl hover:shadow-[var(--brand)]/25 flex items-center gap-2"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/tournaments"
              className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-lg transition-all border border-white/10"
            >
              View Tournaments
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--brand)] to-emerald-700 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">
                  TournaX
                </span>
              </div>
              <p className="text-slate-400 text-sm max-w-sm">
                The premier tournament platform for TournaX players.
                Compete, win, and earn in a fair and secure environment.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">
                Platform
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/tournaments"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    Tournaments
                  </Link>
                </li>
                <li>
                  <Link
                    href="/leaderboard"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    Leaderboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/rules"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    Rules
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/help"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-sm text-slate-400 hover:text-[var(--brand-400)] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © 2026 TournaX Tournament Arena. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-500">
                Made with passion for the game
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
