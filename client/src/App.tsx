import { useState } from 'react'
import { 
  Play, 
  Zap, 
  BarChart3, 
  Check, 
  Video, 
  Menu, 
  X,
  Wand2,
  Smartphone,
  Globe,
  Users,
  MousePointer2,
  TrendingUp,
  MessageSquare,
  PlayCircle,
  Instagram,
  Twitter,
  Linkedin,
  Star,
  Loader2,
  Sparkles,
  ArrowRight
} from 'lucide-react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden font-sans selection:bg-brand-pink/20 selection:text-brand-pink">
      
      {/* Navbar - Floating & Glassy */}
      <nav className="fixed w-full z-50 top-0 pt-6 px-4">
        <div className="max-w-6xl mx-auto glass-panel rounded-full px-6 py-4 flex items-center justify-between shadow-glass">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-brand-gradient rounded-xl flex items-center justify-center shadow-lg shadow-brand-purple/20 rotate-3 hover:rotate-0 transition-transform duration-300">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">ReelPilot</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'How it Works', 'Pricing'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-slate-600 hover:text-slate-900">Log in</button>
            <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2.5 px-5 rounded-full transition-all hover:-translate-y-0.5 shadow-lg shadow-slate-900/20">
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="absolute top-24 left-4 right-4 bg-white rounded-3xl border border-slate-100 shadow-2xl p-4 z-50 md:hidden">
            <div className="space-y-2">
              {['Features', 'How it Works', 'Pricing'].map((item) => (
                <a key={item} href="#" className="block px-4 py-3 rounded-xl text-base font-medium text-slate-600 hover:bg-slate-50">
                  {item}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <button className="w-full py-3 font-medium text-slate-600 bg-slate-50 rounded-xl">Log in</button>
                <button className="w-full bg-brand-gradient text-white font-bold py-3 rounded-xl shadow-lg">Get Started</button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Asymmetric & Bold */}
      <section className="relative pt-48 pb-20 lg:pt-64 lg:pb-40 overflow-hidden">
        {/* Ambient Background Noise & Blobs */}
        <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none mix-blend-soft-light z-0" />
        <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-brand-purple/10 rounded-full blur-[120px] animate-blob mix-blend-multiply" />
        <div className="absolute bottom-[10%] left-[-10%] w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-purple/10 shadow-sm mb-8 hover:scale-105 transition-transform cursor-default">
              <div className="w-2 h-2 rounded-full bg-brand-pink animate-pulse" />
              <span className="text-sm font-medium text-slate-600">
                New: AI Avatar 2.0 is live
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 text-slate-900 leading-[1.05]">
              Make video ads <br />
              <span className="text-gradient relative inline-block">
                that actually sell.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-orange opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-normal">
              Turn any product URL into high-performing video creatives. 
              No studio. No actors. Just winning ads in minutes.
            </p>
            
            <div className="w-full max-w-xl relative group z-20">
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              <div className="relative flex items-center bg-white p-2 rounded-2xl border border-slate-200 shadow-premium">
                <div className="flex-1 flex items-center px-4">
                  <Globe className="w-5 h-5 text-slate-400 mr-3" />
                  <input 
                    type="text" 
                    placeholder="Paste your product URL..." 
                    className="flex-1 bg-transparent border-none focus:ring-0 text-slate-900 placeholder-slate-400 py-3 outline-none text-lg w-full"
                  />
                </div>
                <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                  <Wand2 className="w-4 h-4" />
                  Generate
                </button>
              </div>
              
              {/* Floating UI Elements */}
              
              {/* Top Right - Phone Mockup */}
              <div className="hidden lg:block absolute -right-56 -top-16 bg-white p-4 rounded-2xl shadow-float rotate-6 animate-float-slow pointer-events-none">
                <div className="flex items-center gap-3 mb-2">
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&q=80" alt="User" className="w-8 h-8 rounded-full object-cover" />
                  <div className="h-2 w-20 bg-slate-100 rounded" />
                </div>
                <div className="aspect-[9/16] w-32 bg-slate-900 rounded-lg overflow-hidden relative">
                   <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Reel" className="w-full h-full object-cover opacity-80" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <PlayCircle className="w-8 h-8 text-white opacity-80" />
                   </div>
                </div>
              </div>

              {/* Bottom Left - ROAS Card */}
              <div className="hidden lg:block absolute -left-56 bottom-8 bg-white p-4 rounded-2xl shadow-float -rotate-3 animate-float-slow-reverse pointer-events-none">
                 <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                       <TrendingUp className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-xs font-bold text-green-600">+240% ROAS</span>
                 </div>
                 <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-green-500 rounded-full" />
                 </div>
              </div>

              {/* Top Left - Reviews */}
              <div className="hidden lg:block absolute -left-32 -top-24 bg-white p-3 rounded-2xl shadow-float rotate-12 animate-float pointer-events-none">
                 <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                       {[
                          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&q=80",
                          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&q=80",
                          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&q=80"
                       ].map((src, i) => (
                          <img key={i} src={src} alt="User" className="w-6 h-6 rounded-full border-2 border-white object-cover" />
                       ))}
                    </div>
                    <div className="flex text-yellow-400">
                       <Star className="w-3 h-3 fill-current" />
                       <Star className="w-3 h-3 fill-current" />
                       <Star className="w-3 h-3 fill-current" />
                       <Star className="w-3 h-3 fill-current" />
                       <Star className="w-3 h-3 fill-current" />
                    </div>
                 </div>
                 <p className="text-xs font-bold text-slate-700 mt-2 pl-1">"Game changer for ads!"</p>
              </div>

              {/* Bottom Right - Processing */}
              <div className="hidden lg:block absolute -right-40 -bottom-12 bg-white p-3 pr-6 rounded-2xl shadow-float -rotate-6 animate-float pointer-events-none">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center">
                       <Loader2 className="w-5 h-5 text-brand-purple animate-spin" />
                    </div>
                    <div>
                       <div className="text-xs font-bold text-slate-900">Generating...</div>
                       <div className="text-[10px] text-slate-500 font-medium mt-0.5">3 variants ready</div>
                    </div>
                 </div>
              </div>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-2"><Check className="w-4 h-4 text-brand-purple" /> No credit card required</span>
              <span className="flex items-center gap-2"><Users className="w-4 h-4 text-brand-purple" /> 15k+ Marketers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Logos */}
      <section className="py-10 border-y border-slate-100 bg-slate-50/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Powering Growth For</p>
        </div>
        <div className="flex gap-16 items-center justify-center opacity-50 grayscale mix-blend-multiply">
            {['Shopify', 'WooCommerce', 'Amazon', 'TikTok', 'Meta', 'Snapchat', 'Shopify', 'WooCommerce'].map((logo, i) => (
              <span key={i} className="text-2xl font-black text-slate-300 tracking-tight">{logo}</span>
            ))}
        </div>
      </section>

      {/* Trending Templates Showcase */}
      <section className="py-24 bg-white overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex items-end justify-between">
            <div>
               <h2 className="text-3xl font-bold text-slate-900 mb-2">Made with ReelPilot</h2>
               <p className="text-slate-500">Explore high-performing ads generated by our users.</p>
            </div>
            <div className="hidden md:flex gap-2">
               <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
               </button>
               <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-slate-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
               </button>
            </div>
         </div>
         
         <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-8">
            <div className="flex w-max">
               {[...Array(2)].map((_, setIndex) => (
                  <div key={setIndex} className="flex shrink-0 gap-6 pr-6 animate-scroll hover:[animation-play-state:paused]">
                     {[
                        { img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Fashion Haul", user: "Sarah K." },
                        { img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Tech Review", user: "Mark D." },
                        { img: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Skincare Routine", user: "Glow Co." },
                        { img: "https://images.unsplash.com/photo-1522335789203-abd6538d8ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Fitness App", user: "FitLife" },
                        { img: "https://images.unsplash.com/photo-1590650046871-92c887180603?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Travel Vlog", user: "Wanderlust" },
                        { img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Coffee Shop", user: "Bean There" },
                        { img: "https://images.unsplash.com/photo-1598550476439-c923097980dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Gaming Setup", user: "ProGamer" },
                        { img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Interior Design", user: "Urban Living" },
                        { img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Street Food", user: "Foodie X" },
                        { img: "https://images.unsplash.com/photo-1487412947132-23298456b0c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", title: "Makeup Tutorial", user: "Glam Squad" },
                     ].map((item, i) => (
                        <div key={i} className="w-64 aspect-[9/16] relative rounded-2xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                           <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                           <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40">
                                 <Play className="w-5 h-5 text-white fill-white" />
                              </div>
                           </div>
                           <div className="absolute bottom-0 left-0 w-full p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                              <p className="font-bold text-lg mb-1">{item.title}</p>
                              <div className="flex items-center gap-2 text-xs opacity-80">
                                 <div className="w-5 h-5 rounded-full bg-white/20" />
                                 <span>{item.user}</span>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Bento Grid Features */}
      <section id="features" className="section-padding bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20 max-w-2xl">
            <h2 className="text-5xl font-bold mb-6 text-slate-900">Everything you need to <br/>scale creatives.</h2>
            <p className="text-xl text-slate-500">Automate the hard parts of video production. Keep the creative control.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
            {/* Large Card - Avatar */}
            <div className="md:col-span-2 card-premium p-10 flex flex-col justify-between group">
               <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-brand-purple/5 to-transparent" />
               <div className="relative z-10 max-w-md">
                  <div className="w-12 h-12 bg-brand-purple/10 rounded-2xl flex items-center justify-center mb-6 text-brand-purple">
                     <Smartphone className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">AI UGC Avatars</h3>
                  <p className="text-slate-500 text-lg leading-relaxed">
                     Create presenter-style ads that feel native to TikTok. 
                     Choose from 100+ diverse avatars that speak 30+ languages with perfect lip-sync.
                  </p>
               </div>
               <div className="absolute right-10 bottom-10 md:bottom-0 md:right-0 w-64 md:w-80 h-64 md:h-80 bg-transparent group-hover:scale-105 transition-transform duration-500">
                  {/* Avatar Collage */}
                  <div className="relative w-full h-full">
                     <div className="absolute right-0 bottom-0 w-48 h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white rotate-6 z-30">
                        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="Avatar 1" />
                     </div>
                     <div className="absolute right-24 bottom-8 w-40 h-56 rounded-2xl overflow-hidden shadow-xl border-4 border-white -rotate-6 z-20">
                        <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="Avatar 2" />
                     </div>
                     <div className="absolute right-12 bottom-24 w-32 h-48 rounded-2xl overflow-hidden shadow-lg border-4 border-white rotate-12 z-10 opacity-80">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="Avatar 3" />
                     </div>
                  </div>
               </div>
            </div>

            {/* Tall Card - Product Video */}
            <div className="md:col-span-1 card-premium p-8 bg-slate-900 text-white relative group">
               <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 z-0" />
               <div className="relative z-10 h-full flex flex-col">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                     <Zap className="w-6 h-6 text-brand-orange" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Cinematic Product Reels</h3>
                  <p className="text-slate-400 mb-8">
                     Turn static images into dynamic video ads with auto-zoom and motion effects.
                  </p>
                  <div className="mt-auto relative w-full aspect-[9/16] bg-slate-800 rounded-2xl border border-white/10 overflow-hidden shadow-2xl group-hover:-translate-y-2 transition-transform duration-500">
                     <img 
                        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                        alt="Product" 
                        className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
                     />
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                           <Video className="w-6 h-6 text-white" />
                        </div>
                     </div>
                     {/* Floating Editor UI */}
                     <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md p-2 rounded-lg border border-white/10">
                        <div className="flex gap-1">
                           <div className="w-1 h-3 bg-brand-orange rounded-full animate-pulse" />
                           <div className="w-1 h-2 bg-white/50 rounded-full" />
                           <div className="w-1 h-4 bg-white/50 rounded-full" />
                        </div>
                     </div>
                     <div className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                           <Wand2 className="w-4 h-4 text-brand-orange" />
                        </div>
                        <div className="flex-1">
                           <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full w-2/3 bg-brand-orange rounded-full" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Wide Card - Analytics */}
            <div className="md:col-span-1 card-premium p-8 flex flex-col">
               <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6 text-green-600">
                  <BarChart3 className="w-6 h-6" />
               </div>
               <h3 className="text-2xl font-bold mb-2">Real-time Analytics</h3>
               <p className="text-slate-500 mb-6">Track performance and optimize creatives instantly.</p>
               <div className="mt-auto bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <div className="flex justify-between items-end h-24 gap-2">
                     {[40, 70, 45, 90, 65, 85].map((h, i) => (
                        <div key={i} className="w-full bg-gradient-to-t from-green-400 to-emerald-300 rounded-t-md opacity-90 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }} />
                     ))}
                  </div>
               </div>
            </div>

            {/* Medium Card - Scripting */}
            <div className="md:col-span-2 card-premium p-10 flex items-center justify-between gap-8">
               <div className="max-w-sm">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                     <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">AI Scriptwriter</h3>
                  <p className="text-slate-500 text-lg">
                     Never write a script again. Our AI analyzes your product page and generates high-converting hooks, bodies, and CTAs.
                  </p>
               </div>
               <div className="hidden md:block flex-1 h-full bg-slate-50 rounded-2xl border border-slate-100 p-6 relative shadow-inner overflow-hidden">
                  <div className="absolute inset-0 bg-grid-slate-200/[0.5] [mask-image:linear-gradient(0deg,white,transparent)]" />
                  <div className="relative z-10 space-y-4">
                     <div className="flex gap-3">
                        <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&q=80" alt="AI" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 text-sm text-slate-600 max-w-[280px]">
                           <p className="font-medium text-slate-900 mb-1">Hook Variation #3</p>
                           "Stop wasting money on ads that don't convert. Try this instead..."
                        </div>
                     </div>
                     <div className="flex gap-3 flex-row-reverse">
                        <div className="w-10 h-10 rounded-full bg-brand-purple flex items-center justify-center text-xs font-bold text-white border-2 border-white shadow-sm">YOU</div>
                        <div className="bg-brand-purple/5 p-4 rounded-2xl rounded-tr-none text-sm text-brand-purple font-medium max-w-[280px]">
                           Make it punchier and add a CTA!
                        </div>
                     </div>
                     <div className="flex gap-3">
                        <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&q=80" alt="AI" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 text-sm text-slate-600 max-w-[280px]">
                           <div className="flex gap-1 mb-2">
                              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100" />
                              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200" />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Vertical Zig-Zag */}
      <section className="py-32 bg-white relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-32">
               <h2 className="text-5xl md:text-6xl font-bold mb-6 text-slate-900">From Link to Launch</h2>
               <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                  Stop manually editing videos. Let our AI handle the heavy lifting while you focus on strategy.
               </p>
            </div>

            <div className="flex flex-col gap-32">
               {/* Step 1: Analyze */}
               <div className="flex flex-col md:flex-row items-center gap-16">
                  <div className="flex-1 space-y-8">
                     <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center text-violet-600">
                        <Globe className="w-8 h-8" />
                     </div>
                     <h3 className="text-4xl font-bold text-slate-900">Instant Product Analysis</h3>
                     <p className="text-xl text-slate-500 leading-relaxed">
                        Paste your product URL and watch as our AI automatically extracts high-res images, pricing, and key selling points to build your asset library instantly.
                     </p>
                     <div className="flex gap-4">
                        <div className="px-4 py-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-600 flex items-center gap-2">
                           <Check className="w-4 h-4 text-green-500" /> Auto-Image Extraction
                        </div>
                        <div className="px-4 py-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-600 flex items-center gap-2">
                           <Check className="w-4 h-4 text-green-500" /> Price Detection
                        </div>
                     </div>
                  </div>
                  <div className="flex-1 relative group">
                     <div className="absolute inset-0 bg-gradient-to-br from-violet-100 to-fuchsia-50 rounded-[2.5rem] transform rotate-3 group-hover:rotate-2 transition-transform duration-500" />
                     <div className="relative bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden p-4 md:p-8 transform group-hover:-translate-y-2 transition-transform duration-500">
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                           <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover opacity-90" alt="Product Analysis" />
                           
                           {/* Glass Overlay UI */}
                           <div className="absolute inset-0 bg-black/5 backdrop-blur-[2px] flex items-center justify-center">
                              <div className="w-full max-w-sm bg-white/90 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-white/50 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                                 <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-3">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Analysis Complete</span>
                                 </div>
                                 <div className="space-y-3">
                                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                                       <div className="flex items-center gap-3">
                                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                                             <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=64&q=80" className="w-8 h-8 object-contain" />
                                          </div>
                                          <span className="font-bold text-slate-900">Nike Air Max</span>
                                       </div>
                                       <span className="font-bold text-slate-900">$129.00</span>
                                    </div>
                                    <div className="flex gap-2">
                                       <div className="flex-1 bg-slate-50 p-2 rounded-lg text-center">
                                          <span className="block text-xs text-slate-400 uppercase font-bold">Images</span>
                                          <span className="font-bold text-slate-900">12 Found</span>
                                       </div>
                                       <div className="flex-1 bg-slate-50 p-2 rounded-lg text-center">
                                          <span className="block text-xs text-slate-400 uppercase font-bold">Rating</span>
                                          <span className="font-bold text-slate-900">4.8/5.0</span>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Step 2: Generate */}
               <div className="flex flex-col md:flex-row-reverse items-center gap-16">
                  <div className="flex-1 space-y-8">
                     <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                        <Wand2 className="w-8 h-8" />
                     </div>
                     <h3 className="text-4xl font-bold text-slate-900">AI Video Generation</h3>
                     <p className="text-xl text-slate-500 leading-relaxed">
                        Turn static assets into scroll-stopping video ads. Our AI writes the script, selects the perfect avatar, and assembles the video in seconds.
                     </p>
                     <div className="flex gap-4">
                        <div className="px-4 py-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-600 flex items-center gap-2">
                           <Check className="w-4 h-4 text-blue-500" /> 100+ AI Avatars
                        </div>
                        <div className="px-4 py-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-600 flex items-center gap-2">
                           <Check className="w-4 h-4 text-blue-500" /> Viral Scripts
                        </div>
                     </div>
                  </div>
                  <div className="flex-1 relative group">
                     <div className="absolute inset-0 bg-gradient-to-bl from-blue-50 to-cyan-50 rounded-[2.5rem] transform -rotate-3 group-hover:-rotate-2 transition-transform duration-500" />
                     <div className="relative bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden p-4 md:p-8 transform group-hover:-translate-y-2 transition-transform duration-500">
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center">
                           <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover opacity-40" alt="AI Generation" />
                           <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 animate-pulse">
                                 <Play className="w-8 h-8 text-white fill-white" />
                              </div>
                           </div>
                           
                           {/* Floating Elements */}
                           <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg max-w-[200px] transform -translate-x-4 group-hover:translate-x-0 transition-transform duration-500">
                              <div className="flex items-center gap-2 mb-2">
                                 <MessageSquare className="w-4 h-4 text-blue-500" />
                                 <span className="text-xs font-bold text-slate-900">Script Generated</span>
                              </div>
                              <div className="space-y-1.5">
                                 <div className="h-1.5 w-full bg-slate-200 rounded-full" />
                                 <div className="h-1.5 w-3/4 bg-slate-200 rounded-full" />
                                 <div className="h-1.5 w-5/6 bg-slate-200 rounded-full" />
                              </div>
                           </div>

                           <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg flex items-center gap-3 transform translate-x-4 group-hover:translate-x-0 transition-transform duration-500">
                              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                                 <Smartphone className="w-5 h-5 text-purple-600" />
                              </div>
                              <div>
                                 <span className="block text-xs font-bold text-slate-500 uppercase">Format</span>
                                 <span className="font-bold text-slate-900">9:16 Vertical</span>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Step 3: Launch & Optimize */}
               <div className="flex flex-col md:flex-row items-center gap-16">
                  <div className="flex-1 space-y-8">
                     <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                        <TrendingUp className="w-8 h-8" />
                     </div>
                     <h3 className="text-4xl font-bold text-slate-900">Launch & Optimize</h3>
                     <p className="text-xl text-slate-500 leading-relaxed">
                        Export high-res videos in one click. Track performance across platforms and let our AI iterate on winning creatives automatically.
                     </p>
                     <div className="flex gap-4">
                        <div className="px-4 py-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-600 flex items-center gap-2">
                           <Check className="w-4 h-4 text-orange-500" /> Real-time Analytics
                        </div>
                        <div className="px-4 py-2 bg-slate-50 rounded-lg text-sm font-medium text-slate-600 flex items-center gap-2">
                           <Check className="w-4 h-4 text-orange-500" /> A/B Testing
                        </div>
                     </div>
                  </div>
                  <div className="flex-1 relative group">
                     <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-50 rounded-[2.5rem] transform rotate-3 group-hover:rotate-2 transition-transform duration-500" />
                     <div className="relative bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden p-4 md:p-8 transform group-hover:-translate-y-2 transition-transform duration-500">
                        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center p-8">
                           {/* Graph UI */}
                           <div className="w-full h-full bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col">
                              <div className="flex justify-between items-center mb-8">
                                 <div>
                                    <span className="text-sm text-slate-400 font-medium">Total Revenue</span>
                                    <div className="text-3xl font-bold text-slate-900">$124,500</div>
                                 </div>
                                 <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-sm font-bold flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" /> +32%
                                 </div>
                              </div>
                              <div className="flex-1 flex items-end gap-3">
                                 {[30, 45, 35, 60, 50, 75, 65, 85, 70, 95].map((h, i) => (
                                    <div key={i} className="flex-1 bg-brand-gradient opacity-90 rounded-t-sm hover:opacity-100 transition-opacity" style={{ height: `${h}%` }} />
                                 ))}
                              </div>
                           </div>

                           {/* Floating Badge */}
                           <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform cursor-default">
                              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                              <span className="font-bold">ROAS Optimized</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Pricing - Creative Light Theme */}
      <section id="pricing" className="section-padding bg-slate-50 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -left-20 top-40 w-96 h-96 bg-brand-purple/5 rounded-full blur-3xl mix-blend-multiply pointer-events-none" />
        <div className="absolute -right-20 bottom-40 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl mix-blend-multiply pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-500 mb-6">
                   <Sparkles className="w-3 h-3 text-brand-orange" /> Simple Pricing
                </div>
                <h2 className="text-5xl font-bold mb-6 text-slate-900">One plan,<br/>unlimited potential.</h2>
                <p className="text-xl text-slate-500 mb-8 leading-relaxed">
                   We keep it simple. No hidden fees, no credit limits. 
                   Just pure creative power for your brand.
                </p>
                <div className="flex flex-col gap-4">
                   {['Unlimited Projects', 'Commercial Rights', 'Priority Support', '4K Export', 'API Access'].map((feat, i) => (
                      <div key={i} className="flex items-center gap-3 text-slate-700 font-medium group">
                         <div className="w-6 h-6 rounded-full bg-white border border-slate-100 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                            <Check className="w-3 h-3 text-green-500" />
                         </div>
                         {feat}
                      </div>
                   ))}
                </div>
             </div>

             <div className="relative">
                <div className="relative bg-white rounded-[2.5rem] p-2 shadow-2xl shadow-slate-200/50">
                   <div className="absolute inset-0 bg-brand-gradient opacity-10 rounded-[2.5rem] blur-xl -z-10" />
                   
                   <div className="bg-white border border-slate-100 rounded-[2rem] p-8 md:p-10 relative overflow-hidden">
                      {/* Ticket Perforation Effect */}
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 rounded-full border-r border-slate-100" />
                      <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-50 rounded-full border-l border-slate-100" />
                      
                      {/* Popular Badge */}
                      <div className="absolute top-0 right-0">
                         <div className="bg-brand-gradient text-white text-[10px] font-bold px-4 py-1.5 rounded-bl-2xl shadow-lg">
                            MOST POPULAR
                         </div>
                      </div>

                      <div className="mb-8 text-center">
                         <h3 className="text-xl font-bold text-slate-900 mb-2">Pro Creator</h3>
                         <div className="flex items-baseline justify-center gap-1">
                            <span className="text-6xl font-bold text-slate-900 tracking-tight">$99</span>
                            <span className="text-slate-400 font-medium">/mo</span>
                         </div>
                         <p className="text-slate-400 text-sm mt-2">Cancel anytime.</p>
                      </div>

                      <button className="w-full group relative overflow-hidden rounded-xl bg-slate-900 text-white font-bold py-4 shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                         <div className="absolute inset-0 bg-brand-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                         <span className="relative flex items-center justify-center gap-2">
                            Get Started Now <ArrowRight className="w-4 h-4" />
                         </span>
                      </button>

                      <div className="pt-8 mt-8 border-t border-slate-100 border-dashed space-y-4">
                         <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 font-medium">Credits</span>
                            <span className="font-bold text-slate-900 bg-slate-50 px-2 py-1 rounded-lg">1,200 / mo</span>
                         </div>
                         <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 font-medium">Video Length</span>
                            <span className="font-bold text-slate-900 bg-slate-50 px-2 py-1 rounded-lg">Up to 3 mins</span>
                         </div>
                         <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-500 font-medium">Storage</span>
                            <span className="font-bold text-slate-900 bg-slate-50 px-2 py-1 rounded-lg">Unlimited</span>
                         </div>
                      </div>
                   </div>
                </div>
                
                {/* Decorative Floating Elements */}
                <div className="absolute -top-6 -right-6 bg-white p-3 rounded-2xl shadow-float rotate-12 animate-float">
                   <div className="w-10 h-10 bg-brand-purple/10 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-brand-purple" />
                   </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-3 rounded-2xl shadow-float -rotate-6 animate-float-slow">
                   <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA - Minimal & Big */}
      <section className="py-32 relative overflow-hidden bg-slate-900 text-white text-center">
         <div className="absolute inset-0 bg-noise opacity-10 mix-blend-overlay" />
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-brand-purple/20 to-transparent opacity-50" />
         
         <div className="max-w-4xl mx-auto px-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">Ready to win?</h2>
            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto">
               Join 15,000+ marketers shipping winning creatives every day.
            </p>
            <button className="bg-white text-slate-900 text-lg font-bold px-12 py-5 rounded-full shadow-xl hover:scale-105 transition-transform">
               Start Creating for Free
            </button>
         </div>
      </section>

      {/* Footer - Clean Grid */}
      <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-gradient rounded-lg flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-white" />
                </div>
                <span className="font-bold text-xl text-slate-900">ReelPilot</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
                The AI video ad generator built for performance. 
                Ship creatives 10x faster.
              </p>
              <div className="flex gap-4 text-slate-400">
                <Twitter className="w-5 h-5 hover:text-brand-purple transition-colors cursor-pointer" />
                <Linkedin className="w-5 h-5 hover:text-brand-purple transition-colors cursor-pointer" />
                <Instagram className="w-5 h-5 hover:text-brand-purple transition-colors cursor-pointer" />
              </div>
            </div>
            
            {[
              { title: "Product", links: ["Features", "Templates", "Pricing"] },
              { title: "Company", links: ["About", "Blog", "Careers"] },
              { title: "Support", links: ["Help Center", "API", "Status"] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold text-slate-900 mb-6">{col.title}</h4>
                <ul className="space-y-4">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-slate-500 hover:text-brand-purple transition-colors text-sm font-medium">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400 font-medium">
            <p>© 2025 ReelPilot Inc.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
