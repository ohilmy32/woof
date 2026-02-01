import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const customStyles = {
  textBalance: {
    textWrap: 'balance',
  },
  archMask: {
    maskImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 300' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 0C44.7715 0 0 44.7715 0 100V300H200V100C200 44.7715 155.228 0 100 0Z' fill='black'/%3E%3C/svg%3E\")",
    maskSize: 'cover',
    maskPosition: 'center',
    WebkitMaskImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 300' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M100 0C44.7715 0 0 44.7715 0 100V300H200V100C200 44.7715 155.228 0 100 0Z' fill='black'/%3E%3C/svg%3E\")",
    WebkitMaskSize: '100% 100%',
    WebkitMaskRepeat: 'no-repeat',
  },
};

const Navigation = () => {
  return (
    <nav className="w-full px-6 py-6 md:px-12 flex justify-between items-center sticky top-0 z-50 bg-[#F5F0EB]/95 backdrop-blur-md border-b border-[#1A1A1A]/5">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 bg-[#E07B4C] rounded-full"></div>
        <div className="text-2xl font-serif font-bold text-[#1A1A1A] tracking-tight">Naseeb.</div>
      </div>

      <div className="hidden md:flex gap-10 items-center text-sm font-medium text-[#1A1A1A]/70">
        <Link to="/" className="hover:text-[#E07B4C] transition-colors">Our Mission</Link>
        <Link to="/" className="hover:text-[#E07B4C] transition-colors">The Process</Link>
        <Link to="/" className="hover:text-[#E07B4C] transition-colors">Success Stories</Link>
      </div>

      <button className="group relative px-6 py-2.5 rounded-full overflow-hidden border border-[#1A1A1A]/10 bg-white text-[#1A1A1A] font-medium transition-all hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white">
        <span className="relative z-10">Get Early Access</span>
      </button>
    </nav>
  );
};

const Hero = () => {
  return (
    <header className="w-full px-6 pt-12 pb-24 md:px-12 md:pt-20 lg:pt-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E6C8B4] rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#7FBFB5] animate-pulse"></span>
            <span className="text-xs font-semibold tracking-wide uppercase text-[#1A1A1A]/60">Waitlist Open</span>
          </div>

          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl text-[#1A1A1A] leading-[0.95]">
            Find your <br />
            <span className="text-[#E07B4C] italic pr-2">person,</span> not <br />
            a pen pal.
          </h1>

          <p className="text-xl text-[#2D2D2D]/70 max-w-lg leading-relaxed" style={customStyles.textBalance}>
            Dignified matchmaking for Muslims who are tired of the swipe fatigue. Serious intentions, private profiles, real connections.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full font-medium hover:bg-[#E07B4C] transition-colors shadow-lg shadow-[#1A1A1A]/10 flex items-center justify-center gap-3">
              Start Your Journey
              <i className="ph ph-arrow-right"></i>
            </button>
            <button className="px-8 py-4 rounded-full font-medium border border-[#1A1A1A]/20 hover:border-[#1A1A1A] transition-colors flex items-center justify-center gap-2">
              <i className="ph ph-play-circle text-xl"></i>
              How it works
            </button>
          </div>

          <div className="pt-8 flex items-center gap-4 text-sm text-[#2D2D2D]/50">
            <div className="flex -space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-[#F5F0EB] bg-[#E6C8B4] flex items-center justify-center text-xs font-serif font-bold text-[#1A1A1A]">A</div>
              <div className="w-10 h-10 rounded-full border-2 border-[#F5F0EB] bg-[#7FBFB5] flex items-center justify-center text-xs font-serif font-bold text-white">M</div>
              <div className="w-10 h-10 rounded-full border-2 border-[#F5F0EB] bg-[#C8B4DC] flex items-center justify-center text-xs font-serif font-bold text-[#1A1A1A]">S</div>
            </div>
            <p>Join 2,000+ others on the waitlist</p>
          </div>
        </div>

        <div className="relative h-[600px] hidden lg:block">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#E6C8B4]/20 via-[#C8B4DC]/20 to-[#7FBFB5]/20 rounded-full blur-3xl -z-10"></div>

          <div className="absolute right-0 top-0 w-64 h-[500px] rounded-t-full overflow-hidden shadow-2xl border-4 border-white transform translate-y-12">
            <img src="https://images.unsplash.com/photo-1541250848049-b4f7141dca3f?q=80&w=800&auto=format&fit=crop" alt="Happy couple" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </div>

          <div className="absolute right-56 top-0 w-64 h-[500px] rounded-t-full overflow-hidden shadow-2xl border-4 border-white z-20 transform -translate-y-12 bg-[#1A1A1A]">
            <img src="https://images.unsplash.com/photo-1623326169004-94e432c7b508?q=80&w=800&auto=format&fit=crop" alt="Muslim woman smiling" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white font-serif text-xl italic">"Finally, peace."</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const MarqueeSection = () => {
  return (
    <section className="w-full py-12 bg-[#E6C8B4]/20 border-y border-[#E6C8B4]/30 overflow-hidden">
      <div className="flex gap-12 animate-scroll whitespace-nowrap">
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Shaadi kab hai?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Are you seeing anyone?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"3obalek"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Goorma ayaad guursanaysaa?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Kala wada kawey?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"When will you settle down?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Shaadi kab hai?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Are you seeing anyone?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"3obalek"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Goorma ayaad guursanaysaa?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"Kala wada kawey?"</span>
        <span className="text-4xl font-serif italic text-[#1A1A1A]/20">"When will you settle down?"</span>
      </div>
    </section>
  );
};

const TestimonialSection = () => {
  return (
    <section className="w-full py-24 px-6 relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532330384785-f94c84352e91?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[#F5F0EB]/90 backdrop-blur-sm"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <i className="ph-fill ph-quotes text-6xl text-[#E07B4C]/30"></i>
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#1A1A1A] leading-tight mt-6 mb-10">
          "I was about to delete every app on my phone. Naseeb felt less like a market and more like a living room."
        </h2>
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-serif text-xl">Z</div>
          <div className="text-left">
            <p className="font-bold text-[#1A1A1A]">Zainab K.</p>
            <p className="text-sm text-[#2D2D2D]/60">London, UK</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    {
      number: "1",
      title: "Talk to Naseeb",
      description: "Tell Naseeb who you are and what you are looking for.",
      icon: "ph-chat-circle-text"
    },
    {
      number: "2",
      title: "Receive Match",
      description: "Naseeb sends you thoughtful matches and explains why you were introduced.",
      icon: "ph-users"
    },
    {
      number: "3",
      title: "Mutual Agreement",
      description: "If both sides agree connection is established. No endless messaging.",
      icon: "ph-handshake"
    },
    {
      number: "4",
      title: "Direct Contact",
      description: "Naseeb connects you directly through a private video chat or phone call.",
      icon: "ph-video-camera"
    }
  ];

  return (
    <section className="w-full px-6 py-24 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-serif text-3xl md:text-5xl text-[#1A1A1A] mb-4">Just real conversation, when it feels right.</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step, index) => (
          <div key={index} className="bg-white rounded-[2rem] p-8 text-center hover:shadow-xl transition-all duration-300 border border-[#E6C8B4]/20 group">
            <div className="w-20 h-20 bg-[#F5F0EB] rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:bg-[#E07B4C] transition-colors duration-300">
              <i className={`ph ${step.icon} text-3xl text-[#1A1A1A] group-hover:text-white transition-colors duration-300`}></i>
            </div>
            <div className="font-serif text-xl font-bold text-[#E07B4C] mb-2">{step.number}. {step.title}</div>
            <p className="text-[#2D2D2D]/70 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="w-full px-6 py-12 md:px-12 pb-24">
      <div className="max-w-7xl mx-auto bg-[#1A1A1A] rounded-[3rem] p-8 md:p-20 text-center relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#E07B4C]/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7FBFB5]/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 space-y-8">
          <h2 className="font-serif text-4xl md:text-6xl text-white">Ready to complete half your deen?</h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Join the community of Muslims reclaiming the search for a spouse with dignity and intention.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8">
            <button className="bg-white text-[#1A1A1A] text-lg px-8 py-4 rounded-full font-bold hover:bg-[#F5F0EB] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 min-w-[200px]">
              <i className="ph-fill ph-apple-logo text-xl"></i>
              App Store
            </button>
            <button className="bg-transparent border border-white/30 text-white text-lg px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 min-w-[200px]">
              <i className="ph-fill ph-google-play-logo text-xl"></i>
              Google Play
            </button>
          </div>

          <p className="text-white/40 text-sm mt-8">Launching Summer 2024 in UK, US & Canada</p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-[#2D2D2D]/5 pt-16 pb-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-12 gap-12 mb-16">
        <div className="col-span-2 md:col-span-4 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#E07B4C] rounded-full"></div>
            <div className="text-2xl font-serif font-bold text-[#1A1A1A] tracking-tight">Naseeb.</div>
          </div>
          <p className="text-[#2D2D2D]/60 max-w-xs">
            Reimagining how Muslims meet. <br />
            Private. Dignified. Halal.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E07B4C] hover:text-white transition-all">
              <i className="ph-fill ph-instagram-logo text-lg"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E07B4C] hover:text-white transition-all">
              <i className="ph-fill ph-tiktok-logo text-lg"></i>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#F5F0EB] flex items-center justify-center text-[#1A1A1A] hover:bg-[#E07B4C] hover:text-white transition-all">
              <i className="ph-fill ph-twitter-logo text-lg"></i>
            </a>
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 md:col-start-7">
          <h4 className="font-bold text-[#1A1A1A] mb-6">Explore</h4>
          <ul className="space-y-3 text-[#2D2D2D]/70 text-sm">
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Manifesto</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">How it Works</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Safety</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Blog</Link></li>
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2">
          <h4 className="font-bold text-[#1A1A1A] mb-6">Company</h4>
          <ul className="space-y-3 text-[#2D2D2D]/70 text-sm">
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">About Us</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Careers</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Press Kit</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="col-span-1 md:col-span-2">
          <h4 className="font-bold text-[#1A1A1A] mb-6">Legal</h4>
          <ul className="space-y-3 text-[#2D2D2D]/70 text-sm">
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Privacy</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Terms</Link></li>
            <li><Link to="/" className="hover:text-[#E07B4C] transition-colors">Guidelines</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-[#2D2D2D]/5 text-sm text-[#2D2D2D]/40">
        <p>© 2024 Naseeb Inc. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>All systems operational</span>
        </div>
      </div>
    </footer>
  );
};

const HomePage = () => {
  return (
    <>
      <Hero />
      <MarqueeSection />
      {/* ComparisonSection Removed */}
      {/* FeaturesSection Removed */}
      <TestimonialSection />
      <ProcessSection />
      <CTASection />
    </>
  );
};

const App = () => {
  return (
    <Router basename="/">
      <div className="bg-[#F5F0EB] text-[#2D2D2D] font-sans w-full min-h-screen flex flex-col">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
