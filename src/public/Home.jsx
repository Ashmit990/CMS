import React, { useEffect, useState, useRef } from 'react';
// Assuming your image is in src/assets/Hero.png
import HeroImg from '../assets/Hero.png'; 
import AboutImg from '../assets/About.png'; 

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Enroll', href: '#enroll' },
  { label: 'About Us', href: '#aboutus' },
];

const CATEGORIES = [
  { 
    title: 'Language', 
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    desc: 'There are many variations of passages of Lorem Ipsum.' 
  },
  { 
    title: 'Graphic Design', 
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    desc: 'There are many variations of passages of Lorem Ipsum.'
  },
  { 
    title: 'Content Writing', 
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
    desc: 'There are many variations of passages of Lorem Ipsum.' 
  },
  { 
    title: 'Finance', 
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    desc: 'There are many variations of passages of Lorem Ipsum.' 
  },
];

// --- REUSABLE SCROLL REVEAL WRAPPER ---
const ScrollReveal = ({ children, delay = 0, width = "w-full" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      // ADDED: pointer-events-auto when visible, pointer-events-none when hidden
      className={`${width} transition-all duration-1000 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0 pointer-events-auto' 
          : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}
      style={{ transitionDelay: `${delay}ms`, position: 'relative', zIndex: 50 }}
    >
      {children}
    </div>
  );
};

export const Home = () => {
  return (
    <main className="overflow-x-hidden w-full bg-[#fff5f0]"> 
      {/* Removed 'flex' from this wrapper. 
         This ensures Header and Hero stack naturally.
      */}
      <div className='relative z-10 bg-[linear-gradient(to_right,#fff5f0_62%,#006a62_62%)]'>
        <Header />
        <Hero />
      </div>

      <Categories />
      <Stats />
      <Reviews />
      <AboutUs />
      <Enrollment />
      <Footer />
    </main>
  );
};

const Header = () => {
  return (
    // We remove ScrollReveal here to ensure the buttons are immediately interactive
    <section className='w-full h-[100px] flex items-center relative z-[100] bg-transparent'>
      <div className='flex w-full items-center px-[5%] justify-between'>
        
        {/* Group 1: Logo and Nav Links */}
        <div className='flex items-center gap-12'>
          <a href="/" className='text-[#ff8b5c] font-bold text-[35px] relative z-[110]'>CMS</a>
          
          <nav className='hidden lg:block'>
            <ul className='flex items-center gap-8 ml-[90px]'>
              {NAV_LINKS.map((link) => (
                <li className='list-none' key={link.label}>
                  <a 
                    href={link.href} 
                    className='text-black text-[18px] font-medium transition-colors hover:text-[#006a62] cursor-pointer'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Group 2: Buttons - Using relative z-index to stay on top */}
        <div className='flex items-center gap-4 relative z-[110]'>
          <button 
            onClick={() => console.log("Login clicked")}
            className='w-[110px] h-[60px] border border-yellow-500 rounded-lg text-white font-medium bg-[#FE8B5C] cursor-pointer transition-all hover:brightness-110 active:scale-95 border-none outline-none'
          >
            Login
          </button>
         <button 
  onClick={() => {
    // 1. Log the click (optional)
    console.log("Register clicked");
    
    // 2. Find the element by ID and scroll to it
    const enrollSection = document.getElementById('enroll');
    if (enrollSection) {
      enrollSection.scrollIntoView({ behavior: 'smooth' });
    }
  }}
  className='w-[135px] h-[60px] border border-yellow-500 rounded-lg text-white font-medium bg-[#FE8B5C] cursor-pointer transition-all hover:brightness-110 active:scale-95 border-none outline-none'
>
  Register
</button>
        </div>

      </div>
    </section>
  );
};


const Hero = () => {
  return (
    <div id='home' className="flex flex-1 w-full px-[5%] relative min-h-[800px]">
      <div className="w-[62%] flex flex-col justify-center pr-20 relative">
        <ScrollReveal delay={200}>
            <div className='flex items-center gap-2 mb-6'>
                <span className='text-[#FE8B5C] text-xl'>✷</span>
                <p className='text-gray-500 font-medium'>30 Days free trial</p>
            </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
            <h1 className="text-[75px] leading-[1.1] font-extrabold text-[#006a62] mb-8">
            Build Your Skills <br /> on the 
            <span className="relative inline-block px-6 ml-4">
                <span className="relative z-10 text-white">Best</span>
                <div className="absolute inset-0 bg-[#FE8B5C] rounded-2xl scale-100"></div>
            </span> 
            <br /> Platform
            </h1>
        </ScrollReveal>

        <ScrollReveal delay={600}>
            <p className="text-gray-500 text-[18px] max-w-[480px] leading-relaxed mb-10">
            Find Unlimited Courses That Match Your Niche to Hasten the Process of Developing Your Skills
            </p>
        </ScrollReveal>

        <ScrollReveal delay={800}>
            <div className="flex items-center gap-8 mb-16">
            <button className="bg-[#006a62] text-white px-10 py-5 rounded-xl font-bold text-lg shadow-xl hover:brightness-110 hover:-translate-y-1 transition-all cursor-pointer">
                Get Started
            </button>
            </div>
        </ScrollReveal>

        <ScrollReveal delay={1000}>
            <div className='flex items-center gap-4'>
            <div className='flex -space-x-4'>
                {[1, 2, 3, 4].map((i) => (
                <div key={i} className='w-14 h-14 rounded-full border-4 border-[#fff5f0] bg-gray-200 overflow-hidden shadow-sm'>
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                </div>
                ))}
            </div>
            <div className='ml-2'>
                <p className='text-[20px] font-bold text-[#006a62] leading-none'>10+ Active</p>
                <p className='text-gray-500 font-medium'>Student</p>
            </div>
            </div>
        </ScrollReveal>
      </div>

      <div className="w-[38%] relative flex items-end justify-center">
        {/* Added ScrollReveal to the background box and image as well */}
        <ScrollReveal delay={500} width="w-full">
            <div className="absolute bottom-16 w-full h-[620px] bg-[#ffd6c2] rounded-[48px]">
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#FE8B5C_1.5px,transparent_0)] [background-size:24px_24px] rounded-[48px]"></div>
            </div>
            <div className="relative z-40 w-full top-[-98px] flex justify-center h-full items-end">
                <img 
                    src={HeroImg} 
                    alt="Student Hero" 
                    className="max-h-[1200px] w-auto object-contain drop-shadow-2xl origin-bottom animate-hero-girl transition-transform duration-700 scale-[1.02]"
                />
            </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

const Categories = () => {
  return (
    <section className="w-full py-24 px-[5%] bg-white flex flex-col items-center">
      <ScrollReveal>
        <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-4">
                <span className="text-[#FE8B5C] text-xl">✷</span>
                <span className="text-gray-500 font-semibold tracking-wide uppercase text-[14px]">Course Categories</span>
            </div>
            <h2 className="text-[48px] font-extrabold text-[#004d43] mb-4 text-center">
                Explore our Course Categories
            </h2>
            <p className="text-gray-500 text-[18px] mb-16 text-center">
                For everyone of you, we offer a variety of distinctive benefits.
            </p>
        </div>
      </ScrollReveal>

      <div className="flex items-center justify-center gap-8 w-full relative">
        <button className="absolute left-0 z-10 w-14 h-14 rounded-full bg-[#006a62]/10 flex items-center justify-center text-[#006a62] hover:bg-[#006a62] hover:text-white transition-all cursor-pointer shadow-sm">
          <span className="text-xl">←</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-16">
          {CATEGORIES.map((cat, index) => (
            <ScrollReveal key={cat.title} delay={index * 150}>
                <div className="group p-10 rounded-[32px] bg-[#fff5f0] text-[#004d43] transition-all duration-500 cursor-pointer hover:bg-[#006a62] hover:text-white hover:shadow-2xl hover:-translate-y-2 h-full">
                    <div className="w-16 h-16 rounded-2xl bg-white text-[#006a62] flex items-center justify-center mb-8 shadow-sm transition-colors duration-500 group-hover:bg-white/20 group-hover:text-white">
                        {cat.icon}
                    </div>
                    <h3 className="text-[22px] font-bold mb-4">{cat.title}</h3>
                    <p className="text-[15px] leading-relaxed text-gray-500 transition-colors duration-500 group-hover:text-white/80">
                        {cat.desc}
                    </p>
                </div>
            </ScrollReveal>
          ))}
        </div>

        <button className="absolute right-0 z-10 w-14 h-14 rounded-full bg-[#006a62] flex items-center justify-center text-white shadow-lg hover:brightness-110 transition-all cursor-pointer">
          <span className="text-xl">→</span>
        </button>
      </div>
    </section>
  );
};

const REVIEWS = [
  {
    name: "Alex Johnson",
    role: "UX Designer",
    image: "https://i.pravatar.cc/150?u=11",
    rating: 5,
    comment: "The courses here are top-notch. The mentors are actually industry experts, not just theorists. My portfolio improved drastically in just 30 days!"
  },
  {
    name: "Sarah Miller",
    role: "Content Lead",
    image: "https://i.pravatar.cc/150?u=12",
    rating: 5,
    comment: "I love the flexibility. Being able to learn at my own pace while having access to a supportive community is exactly what I was looking for."
  },
  {
    name: "Michael Chen",
    role: "Full Stack Developer",
    image: "https://i.pravatar.cc/150?u=13",
    rating: 4,
    comment: "Excellent platform! The coding challenges are realistic and the feedback from instructors is very detailed. Highly recommended."
  },
  {
    name: "Emma Davis",
    role: "Marketing Manager",
    image: "https://i.pravatar.cc/150?u=14",
    rating: 5,
    comment: "The ROI on these courses is incredible. I applied the finance strategies I learned directly to my business and saw immediate results."
  },
  {
    name: "David Wilson",
    role: "Graphic Artist",
    image: "https://i.pravatar.cc/150?u=15",
    rating: 5,
    comment: "The visual design course changed how I look at color theory. Truly a premium experience from start to finish."
  }
];

const Reviews = () => {
  return (
    <section id='reviews' className="w-full py-24 px-[5%] bg-[#fff5f0] flex flex-col items-center">
      <ScrollReveal>
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#FE8B5C] text-xl">✷</span>
            <span className="text-gray-500 font-semibold tracking-wide uppercase text-[14px]">Testimonials</span>
          </div>
          <h2 className="text-[48px] font-extrabold text-[#004d43] text-center">
            What Our Students Say
          </h2>
        </div>
      </ScrollReveal>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {REVIEWS.map((review, index) => (
          <ScrollReveal key={index} delay={index * 150}>
            <div className="bg-white p-10 rounded-[40px] shadow-sm hover:shadow-xl transition-all duration-500 group border border-transparent hover:border-[#006a62]/10 h-full flex flex-col">
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i} 
                    width="20" height="20" 
                    viewBox="0 0 24 24" 
                    fill={i < review.rating ? "#FE8B5C" : "#E5E7EB"}
                    className="transition-transform group-hover:scale-110"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              {/* Comment */}
              <p className="text-[#004d43] text-[17px] leading-relaxed italic mb-8 flex-grow">
                "{review.comment}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#FE8B5C]/20">
                  <img src={review.image} alt={review.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-[#004d43] text-lg">{review.name}</h4>
                  <p className="text-gray-500 text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
      
      {/* Visual Accent - Decorative Circle */}
      <div className="mt-20 flex gap-3">
        <div className="w-3 h-3 rounded-full bg-[#006a62]"></div>
        <div className="w-3 h-3 rounded-full bg-[#006a62]/20"></div>
        <div className="w-3 h-3 rounded-full bg-[#006a62]/20"></div>
      </div>
    </section>
  );
};

const STATS_DATA = [
  { label: 'Worldwide Students', value: '260K+', icon: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )},
  { label: 'Years Experience', value: '24+', icon: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
    </svg>
  )},
  { label: 'Professional Courses', value: '550+', icon: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  )},
  { label: 'Amazing Reviews', value: '2M+', icon: (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  )},
];

const Stats = () => {
  return (
    <section className="w-full bg-[#006a62] py-20 px-[5%]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {STATS_DATA.map((stat, index) => (
          <ScrollReveal key={index} delay={index * 100}>
            <div className="flex flex-col items-center text-center text-white group cursor-default">
              {/* Icon Container with subtle hover animation */}
              <div className="mb-6 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                {stat.icon}
              </div>
              
              {/* Value */}
              <h3 className="text-[42px] font-bold mb-2 tracking-tight">
                {stat.value}
              </h3>
              
              {/* Label */}
              <p className="text-white/70 text-[16px] font-medium uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

const Enrollment = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    interest: 'Student',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is where you'll eventually call your API
    console.log("Enrollment Request Data:", formData);
    alert("Request Sent! An admin will review your application and contact you with credentials.");
  };

  const inputStyle = "w-full px-5 py-4 rounded-xl border border-gray-200 outline-none focus:border-[#006a62] focus:ring-2 focus:ring-[#006a62]/10 transition-all bg-gray-50 text-[#004d43]";

  return (
    <section id='enroll' className="w-full py-24 px-[5%] bg-[#fff5f0]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-stretch">
        
        {/* Left Side: Info Box */}
        <div className="w-full lg:w-[45%] bg-[#006a62] rounded-[48px] p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Decorative Background Swirl */}
          <div className="absolute top-[-50px] right-[-50px] opacity-10">
            <svg width="300" height="300" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="white"/></svg>
          </div>

          <ScrollReveal delay={100}>
            <div className="relative z-10">
              <h2 className="text-[42px] font-extrabold leading-tight mb-6">
                Ready to Join <br /> our Community?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-[380px]">
                Submit your request, and our administrative team will review your profile to grant access to the platform.
              </p>
              
              <ul className="space-y-4">
                {['Direct Admin Review', 'Secure Role Assignment', 'Personalized Dashboard'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#FE8B5C] flex items-center justify-center text-xs">✓</div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <div className="mt-12 p-6 bg-white/10 rounded-3xl backdrop-blur-sm">
            <p className="text-sm italic text-white/70">
              "Administrator approval typically takes 24-48 hours. You will receive your credentials via the email provided."
            </p>
          </div>
        </div>

        {/* Right Side: The Form */}
        <div className="w-full lg:w-[55%] flex flex-col justify-center">
          <ScrollReveal delay={300}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-bold mb-2 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    className={inputStyle}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-2 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@example.com"
                    className={inputStyle}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-bold mb-2 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+1 (555) 000-0000"
                    className={inputStyle}
                    onChange={(e) => setFormData({...formData, number: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-2 ml-1">Interested As</label>
                  <select 
                    className={inputStyle}
                    value={formData.interest}
                    onChange={(e) => setFormData({...formData, interest: e.target.value})}
                  >
                    <option value="Student">Student</option>
                    <option value="Teacher">Teacher</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2 ml-1">Why do you want to join?</label>
                <textarea 
                  rows="4"
                  placeholder="Tell us a bit about your goals..."
                  className={`${inputStyle} resize-none`}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#FE8B5C] text-white py-5 rounded-2xl font-bold text-xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all"
              >
                Send Enrollment Request
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};



const AboutUs = () => {
  const features = [
    "Unique Support System",
    "Life Time Support",
    "Get Certificate",
    "Amazing Instructor"
  ];

  return (
    <section className="w-full py-32 px-[5%] bg-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Side: Image Content */}
        <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-start">
          <ScrollReveal>
            {/* 1. Removed 'overflow-hidden' to allow the head to pop out.
                2. Added 'mt-20' to give space for the head above the box.
            */}
            <div className="relative z-10 rounded-[40px] bg-[#29bda4] w-[90%] sm:w-[450px] h-[450px] mt-20">
              
              {/* Decorative Swirl */}
              <div className="absolute top-10 right-10 opacity-20 group-hover:rotate-12 transition-transform duration-700">
                 <svg width="150" height="150" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="2">
                   <path d="M10 50C10 20 40 10 50 40C60 70 30 90 20 60C10 30 50 10 90 40" strokeLinecap="round" strokeDasharray="4 4" />
                 </svg>
              </div>

              {/* The Pop-up Image:
                  - 'absolute bottom-0' keeps feet inside the box.
                  - 'h-[140%]' makes the image significantly taller than the box.
                  - 'left-1/2 -translate-x-1/2' centers him.
              */}
              <img 
                src={AboutImg} 
                alt="Instructor" 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[140%] w-auto object-contain drop-shadow-2xl pointer-events-none"
              />
            </div>
          </ScrollReveal>

          {/* Floating Decoration Circles */}
          <div className="absolute top-10 left-0 w-32 h-32 bg-[#ff8b5c]/10 rounded-full -z-10 animate-pulse"></div>
          <div className="absolute -bottom-10 right-20 w-16 h-16 bg-[#29bda4]/10 rounded-full -z-10"></div>
          
          {/* Hand-drawn accent SVG (Optional, matches your image) */}
          <div className="absolute top-0 left-4 text-[#29bda4] opacity-40">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12c0-5 4-9 9-9s9 4 9 9-4 9-9 9" strokeLinecap="round" />
              <path d="M8 8c2-2 5-2 7 0" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="w-full lg:w-1/2">
          <ScrollReveal delay={200}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[#FE8B5C] text-xl">✷</span>
              <span className="text-gray-500 font-semibold tracking-wide uppercase text-[14px]">About Us</span>
            </div>

            <h2 className="text-[48px] font-extrabold text-[#004d43] leading-tight mb-8">
              Educate The populace to <br /> advance the nation
            </h2>

            <div className="space-y-6 mb-10 text-gray-500 text-lg leading-relaxed">
              <p>
                This can be accomplished by highlighting any awards or recognitions that the company has received, as well as any partnerships or collaborations that it has formed with other industry leaders.
              </p>
              <p>
                This information can help potential customers feel more confident in the LMS and its ability to meet their needs.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-4 group">
                  <div className="w-7 h-7 rounded-lg bg-[#FE8B5C] flex items-center justify-center text-white text-sm group-hover:scale-110 transition-transform shadow-md shadow-[#FE8B5C]/30">
                    ✓
                  </div>
                  <span className="font-bold text-[#004d43] text-[17px]">{feature}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};


const Footer = () => {
  return (
    <footer className="w-full bg-[#004d43] py-12 px-[5%] text-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left: Logo & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <h2 className="text-[#ff8b5c] font-bold text-[30px]">CMS</h2>
          <p className="text-white/50 text-sm">
            © 2026 CMS Platform. All rights reserved.
          </p>
        </div>

        {/* Center: Simple Links */}
        <nav>
          <ul className="flex flex-wrap justify-center gap-8 text-white/80 font-medium">
            <li className="hover:text-[#ff8b5c] cursor-pointer transition-colors">Privacy</li>
            <li className="hover:text-[#ff8b5c] cursor-pointer transition-colors">Terms</li>
            <li className="hover:text-[#ff8b5c] cursor-pointer transition-colors">Contact</li>
            <li className="hover:text-[#ff8b5c] cursor-pointer transition-colors">Help</li>
          </ul>
        </nav>

        {/* Right: Socials */}
        <div className="flex gap-5">
          {['FB', 'IG', 'LN'].map((item) => (
            <span 
              key={item} 
              className="text-white/40 hover:text-[#ff8b5c] font-bold cursor-pointer transition-all text-sm"
            >
              {item}
            </span>
          ))}
        </div>

      </div>
    </footer>
  );
};