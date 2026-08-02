'use client'

import Link from 'next/link'
import { Trophy, Shield, Wallet, ChevronRight, Users, Zap, CheckCircle, ArrowRight, Star, TrendingUp, Globe, Music, Code, Video, Mic, MessageSquare, Bot, Sparkles } from 'lucide-react'

export default function LandingPage() {
  const products = [
    {
      icon: Music,
      title: 'Music 2.5',
      subtitle: 'MiniMax',
      description: 'Bring any melody back to life with Cover, powered by deeper bass and richer instrumentation.',
      bgColor: 'bg-gradient-to-br from-violet-100 to-purple-200',
      iconBg: 'bg-violet-500',
      textColor: 'text-violet-700'
    },
    {
      icon: Code,
      title: 'M2.5',
      subtitle: 'MiniMax',
      description: 'Enable Self-Improvement for Models, with Significant Improvement in Practical Capabilities.',
      bgColor: 'bg-gradient-to-br from-orange-100 to-red-200',
      iconBg: 'bg-orange-500',
      textColor: 'text-orange-700'
    },
    {
      icon: Sparkles,
      title: 'Token Plan',
      subtitle: '',
      description: 'A cost-effective token package tailored for developers building with MiniMax APIs.',
      bgColor: 'bg-gradient-to-br from-amber-100 to-yellow-200',
      iconBg: 'bg-amber-500',
      textColor: 'text-amber-700'
    },
    {
      icon: Video,
      title: 'Hailuo 2.3',
      subtitle: 'MiniMax',
      description: 'Breathtaking Motion, Lifelike Emotion. Generate stunning videos from text prompts.',
      bgColor: 'bg-gradient-to-br from-blue-100 to-cyan-200',
      iconBg: 'bg-blue-500',
      textColor: 'text-blue-700'
    },
    {
      icon: Mic,
      title: 'Speech 2.8',
      subtitle: 'MiniMax',
      description: 'Breathing life into AI voice. Natural, expressive, and multilingual speech synthesis.',
      bgColor: 'bg-gradient-to-br from-emerald-100 to-teal-200',
      iconBg: 'bg-emerald-500',
      textColor: 'text-emerald-700'
    },
    {
      icon: Bot,
      title: 'Agent',
      subtitle: 'MiniMax',
      description: 'Intelligent assistant providing comprehensive support for your work and life.',
      bgColor: 'bg-gradient-to-br from-sky-100 to-blue-200',
      iconBg: 'bg-sky-500',
      textColor: 'text-sky-700'
    },
    {
      icon: MessageSquare,
      title: 'M2-her',
      subtitle: 'MiniMax',
      description: 'Multi-Character Roleplay, Immersive Long-horizon Interaction.',
      bgColor: 'bg-gradient-to-br from-rose-100 to-pink-200',
      iconBg: 'bg-rose-500',
      textColor: 'text-rose-700'
    }
  ]

  const stats = [
    { value: '200+', label: 'Countries & Regions Served', icon: Globe },
    { value: '214M+', label: 'Global Individual Users', icon: Users },
    { value: '130K+', label: 'Enterprise Clients & Developers', icon: TrendingUp }
  ]

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-black tracking-tight">
                Dream League
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/tournaments" className="text-gray-600 hover:text-black transition-colors text-sm font-medium">
                Tournaments
              </Link>
              <Link href="/leaderboard" className="text-gray-600 hover:text-black transition-colors text-sm font-medium">
                Leaderboard
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-black transition-colors text-sm font-medium">
                About
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-4">
              <Link href="/login" className="text-gray-600 hover:text-black transition-colors text-sm font-medium">
                Sign In
              </Link>
              <Link 
                href="/register" 
                className="px-5 py-2.5 rounded-full bg-black hover:bg-gray-800 text-white text-sm font-medium transition-all"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#f5f5f5]">
        {/* Subtle grid background */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Giant Wordmark */}
          <div className="text-center mb-8">
            <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-black tracking-tighter leading-none">
              Dream
              <span className="relative inline-block mx-2">
                <span className="text-black">League</span>
                {/* Decorative dot */}
                <span className="absolute -top-2 -right-4 w-6 h-6 rounded-full bg-red-500" />
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto font-light">
              Towards an AI-powered tournament platform for competitive gaming
            </p>
          </div>

          {/* Hero Visual - Floating Product Icons */}
          <div className="relative h-64 sm:h-80 lg:h-96 max-w-4xl mx-auto mb-12">
            {/* Central character/mascot area */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-2xl shadow-red-500/30 animate-float">
                <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
              </div>
            </div>

            {/* Floating product icons */}
            <div className="absolute top-4 left-8 sm:left-16 animate-float" style={{ animationDelay: '0.5s' }}>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20 rotate-[-12deg]">
                <Music className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <span className="text-[10px] font-bold text-violet-700 mt-1 block text-center">Music</span>
            </div>

            <div className="absolute top-8 right-8 sm:right-20 animate-float" style={{ animationDelay: '1s' }}>
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center shadow-lg shadow-amber-500/20 rotate-[8deg]">
                <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
              </div>
              <span className="text-[10px] font-bold text-amber-700 mt-1 block text-center">Token</span>
            </div>

            <div className="absolute bottom-8 left-12 sm:left-24 animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/20 rotate-[6deg]">
                <Code className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <span className="text-[10px] font-bold text-orange-700 mt-1 block text-center">M2.5</span>
            </div>

            <div className="absolute bottom-4 right-12 sm:right-24 animate-float" style={{ animationDelay: '0.8s' }}>
              <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20 rotate-[-8deg]">
                <Video className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
              </div>
              <span className="text-[10px] font-bold text-blue-700 mt-1 block text-center">Video</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link 
              href="/register"
              className="px-8 py-4 rounded-full bg-black hover:bg-gray-800 text-white font-semibold text-lg transition-all flex items-center gap-2"
            >
              Join Tournament
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/tournaments"
              className="px-8 py-4 rounded-full bg-white hover:bg-gray-50 text-black font-semibold text-lg transition-all border border-gray-200"
            >
              Browse Tournaments
            </Link>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((product, index) => {
              const Icon = product.icon
              return (
                <div 
                  key={index} 
                  className={`${product.bgColor} rounded-3xl p-6 hover:scale-[1.02] transition-transform cursor-pointer group`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl ${product.iconBg} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {product.subtitle && (
                      <span className="text-xs font-medium text-gray-500">{product.subtitle}</span>
                    )}
                  </div>
                  <h3 className={`text-xl font-bold ${product.textColor} mb-2`}>{product.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Full-width Banner - Blue (Agent style) */}
      <section className="relative overflow-hidden bg-[#4A9EFF]">
        <div className="absolute inset-0">
          {/* Abstract circles */}
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-white/10" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-white/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/20" />
          {/* Arrow decorations */}
          <svg className="absolute top-8 left-1/4 w-32 h-8" viewBox="0 0 128 32">
            <line x1="0" y1="16" x2="120" y2="16" stroke="white" strokeWidth="2" />
            <polygon points="120,10 128,16 120,22" fill="white" />
          </svg>
          <svg className="absolute bottom-12 right-1/3 w-24 h-6" viewBox="0 0 96 24">
            <path d="M 0 12 Q 48 0, 96 12" stroke="white" strokeWidth="2" fill="none" />
            <polygon points="88,6 96,12 88,18" fill="white" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Dream League Agent
          </h2>
          <p className="text-lg sm:text-xl text-white/80 max-w-xl mx-auto">
            Minimize Effort, Maximize Intelligence
          </p>
        </div>
      </section>

      {/* Full-width Banner - Red/Coral (M2-her style) */}
      <section className="relative overflow-hidden bg-[#FF6B5B]">
        <div className="absolute inset-0">
          {/* Abstract circles */}
          <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-white/10" />
          <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-white/10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border border-white/20" />
          {/* Curved arrow */}
          <svg className="absolute top-12 right-1/4 w-40 h-10" viewBox="0 0 160 40">
            <path d="M 0 20 Q 80 0, 160 20" stroke="white" strokeWidth="2" fill="none" />
            <polygon points="152,14 160,20 152,26" fill="white" />
          </svg>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Tournament Arena
          </h2>
          <p className="text-lg sm:text-xl text-white/80 max-w-xl mx-auto">
            Multi-Player Competition, Immersive Long-horizon Gaming
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 lg:py-28 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
                  <p className="text-4xl sm:text-5xl font-black text-black mb-2">{stat.value}</p>
                  <p className="text-gray-500 font-medium">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-black">Dream League</span>
              </div>
              <p className="text-gray-500 text-sm max-w-sm">
                The premier tournament platform for competitive gaming. 
                Compete, win, and earn in a fair and secure environment.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-black mb-4">Platform</h4>
              <ul className="space-y-2">
                <li><Link href="/tournaments" className="text-sm text-gray-500 hover:text-black transition-colors">Tournaments</Link></li>
                <li><Link href="/leaderboard" className="text-sm text-gray-500 hover:text-black transition-colors">Leaderboard</Link></li>
                <li><Link href="/rules" className="text-sm text-gray-500 hover:text-black transition-colors">Rules</Link></li>
                <li><Link href="/faq" className="text-sm text-gray-500 hover:text-black transition-colors">FAQ</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-black mb-4">Support</h4>
              <ul className="space-y-2">
                <li><Link href="/help" className="text-sm text-gray-500 hover:text-black transition-colors">Help Center</Link></li>
                <li><Link href="/contact" className="text-sm text-gray-500 hover:text-black transition-colors">Contact Us</Link></li>
                <li><Link href="/terms" className="text-sm text-gray-500 hover:text-black transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="text-sm text-gray-500 hover:text-black transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © 2026 Dream League Tournament Arena. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Made with passion for the game</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
