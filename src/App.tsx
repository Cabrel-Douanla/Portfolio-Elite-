import { motion, useScroll, useTransform } from "motion/react";
import { Instagram, Linkedin, Dribbble, ArrowRight, Menu, X, ArrowUpRight } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-brand-accent pointer-events-none z-[100] hidden md:block"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2.5 : 1,
        backgroundColor: isHovering ? "rgba(241, 185, 68, 0.2)" : "transparent",
      }}
      transition={{ type: "spring", damping: 25, stiffness: 250, mass: 0.5 }}
    />
  );
};

const Reveal = ({ children, width = "fit-content" }: { children: React.ReactNode, width?: "fit-content" | "100%" }) => {
  return (
    <div style={{ position: "relative", width, overflow: "hidden" }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-brand-dark/80 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-8"}`}>
      <div className="container-custom flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-brand-accent rounded-tr-2xl rounded-bl-2xl flex items-center justify-center">
            <span className="text-brand-dark text-xl font-black">C</span>
          </div>
        </motion.div>

        <div className="hidden md:flex items-center gap-12">
          {["Services", "Works", "Blog"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-bold tracking-widest hover:text-brand-accent transition-colors relative group uppercase"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-brand-accent transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-brand-dark border-t border-white/10 p-8 flex flex-col gap-8 md:hidden h-screen"
        >
          {["Services", "Works", "Blog"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-5xl font-bold" onClick={() => setIsMenuOpen(false)}>
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      <div className="container-custom grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-20"
        >
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-[2px] bg-brand-accent"></div>
            <span className="text-sm uppercase tracking-[0.4em] font-black text-gray-500">Introduction</span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-[8.5rem] font-bold leading-[0.9] mb-12 tracking-tighter">
            Carlos <br />
            <span className="text-brand-accent">Mendoza.</span>
          </h1>
          
          <div className="flex flex-col xl:flex-row xl:items-center gap-10 xl:gap-16">
            <p className="text-lg md:text-xl text-gray-400 max-w-sm leading-relaxed font-medium">
              Product Designer and Developer, based in California.
            </p>
            
            <motion.button
              whileHover={{ x: 15 }}
              className="flex items-center gap-6 text-xl md:text-2xl font-bold group w-fit whitespace-nowrap"
            >
              My story 
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:bg-brand-accent group-hover:border-brand-accent group-hover:text-brand-dark transition-all duration-500 flex-shrink-0">
                <ArrowRight className="w-7 h-7 md:w-8 md:h-8" />
              </div>
            </motion.button>
          </div>

          <div className="flex gap-10 mt-32">
            {[Instagram, Dribbble, Linkedin].map((Icon, i) => (
              <motion.a
                key={i}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ y: -10, color: "#f1b944" }}
                className="text-gray-500 transition-colors"
              >
                <Icon size={28} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ y, opacity }}
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="aspect-[4/5] relative rounded-[60px] overflow-hidden group shadow-2xl shadow-black/50">
            <div className="absolute inset-0 bg-brand-dark/30 group-hover:bg-transparent transition-colors duration-1000 z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
              alt="Carlos Mendoza"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2000ms] ease-out"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-accent/20 rounded-full blur-[120px] -z-10"></div>
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-brand-accent/10 rounded-full blur-[120px] -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

const IntroSection = () => {
  return (
    <section className="py-40 bg-brand-muted/5">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-32 items-start">
          <Reveal>
            <span className="text-sm font-black text-gray-500 mb-8 block uppercase tracking-[0.3em]">— Contact</span>
            <h2 className="text-5xl md:text-7xl font-bold mb-12 leading-tight tracking-tight">Any Type Of Query <br /> & Discussion.</h2>
            <a href="mailto:hi@carlos.com" className="text-4xl font-bold text-brand-accent flex items-center gap-8 group w-fit">
              hi@carlos.com 
              <div className="w-16 h-16 rounded-full border-2 border-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:text-brand-dark transition-all duration-500">
                <ArrowRight size={32} />
              </div>
            </a>
          </Reveal>

          <Reveal>
            <p className="text-5xl font-medium leading-tight mb-20 text-balance tracking-tight">
              You can't use up creativity, the more you use, more you have in your significant mind.
            </p>
            <div className="flex gap-24">
              <div>
                <div className="text-8xl font-bold text-brand-accent mb-6 tracking-tighter">14</div>
                <div className="text-sm font-black text-gray-500 uppercase tracking-[0.2em] leading-relaxed">Years of <br /> Experience.</div>
              </div>
              <div>
                <div className="text-8xl font-bold text-brand-accent mb-6 tracking-tighter">187</div>
                <div className="text-sm font-black text-gray-500 uppercase tracking-[0.2em] leading-relaxed">Satisfied <br /> Clients.</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Product Designer.",
      projects: "124 Projects",
      color: "bg-brand-accent",
      textColor: "text-brand-dark",
      icon: "🎨"
    },
    {
      title: "Branding Designer.",
      projects: "37 Projects",
      color: "bg-brand-card",
      textColor: "text-white",
      icon: "✨"
    },
    {
      title: "Full Stack Developer.",
      projects: "62 Projects",
      color: "bg-brand-card",
      textColor: "text-white",
      icon: "💻"
    }
  ];

  return (
    <section id="services" className="py-40">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -20, scale: 1.02 }}
              className={`${service.color} ${service.textColor} p-20 rounded-[50px] flex flex-col justify-between min-h-[500px] cursor-pointer transition-all duration-700 shadow-3xl shadow-black/40`}
            >
              <div className="text-6xl">{service.icon}</div>
              <div>
                <h3 className="text-5xl font-bold mb-8 leading-tight tracking-tight">{service.title}</h3>
                <p className="text-xl font-bold opacity-50 uppercase tracking-widest">{service.projects}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Logos = () => {
  const logos = ["BBC AMERICA", "Medium", "AMERICAN PUBLIC MEDIA GROUP", "tumblr."];
  return (
    <section className="py-24 border-y border-white/5 bg-brand-muted/5">
      <div className="container-custom">
        <div className="flex flex-wrap justify-between items-center gap-20 opacity-10 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
          {logos.map((logo) => (
            <span key={logo} className="text-3xl font-black tracking-tighter cursor-default uppercase">{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "BeServer.",
      category: "Branding, Product",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Seone.",
      category: "Product, Development",
      image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Energetic Tumbler.",
      category: "Product, Development",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="works" className="py-40">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-12">
          <Reveal>
            <span className="text-sm font-black text-gray-500 mb-8 block uppercase tracking-[0.3em]">— Portfolio</span>
            <h2 className="text-6xl md:text-8xl font-bold leading-tight tracking-tighter">All Creative Works, <br /> Selected projects.</h2>
          </Reveal>
          <Reveal>
            <motion.button
              whileHover={{ x: 15 }}
              className="flex items-center gap-6 text-2xl font-bold group border-b-4 border-brand-accent pb-6"
            >
              Explore more <ArrowRight className="text-brand-accent group-hover:translate-x-3 transition-transform duration-500" />
            </motion.button>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-24">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 150 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group cursor-pointer ${i === 1 ? "md:mt-48" : ""}`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-[60px] mb-12 bg-brand-card relative shadow-2xl">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms] ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-dark/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center backdrop-blur-sm">
                  <motion.div 
                    initial={{ scale: 0, rotate: -45 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    className="w-24 h-24 bg-brand-accent rounded-full flex items-center justify-center text-brand-dark"
                  >
                    <ArrowUpRight size={40} />
                  </motion.div>
                </div>
              </div>
              <div className="flex justify-between items-start px-6">
                <div>
                  <h3 className="text-5xl font-bold mb-4 tracking-tight">{project.title}</h3>
                  <p className="text-2xl text-gray-500 font-bold uppercase tracking-widest">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    { date: "Feb 26 - Blog", title: "Let this be a lesson to you" },
    { date: "Feb 14 - Blog", title: "How do you use time tracking for projects?" },
    { date: "Feb 9 - Blog", title: "Ego and empathy in design" }
  ];

  return (
    <section id="blog" className="py-40 bg-brand-muted/5">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-32">
          <div>
            <Reveal>
              <span className="text-sm font-black text-gray-500 mb-8 block uppercase tracking-[0.3em]">— Blog</span>
              <h2 className="text-6xl md:text-7xl font-bold mb-20 leading-tight tracking-tight">What's new? <br /> My blog and news.</h2>
            </Reveal>
            
            <div className="space-y-6">
              {posts.map((post, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.8 }}
                  whileHover={{ x: 20 }}
                  className="flex justify-between items-center py-12 border-b border-white/5 cursor-pointer group"
                >
                  <div>
                    <span className="text-sm font-black text-gray-500 mb-4 block uppercase tracking-[0.2em]">{post.date}</span>
                    <h4 className="text-3xl font-bold group-hover:text-brand-accent transition-colors duration-500 tracking-tight">{post.title}</h4>
                  </div>
                  <div className="w-16 h-16 rounded-full border-2 border-white/10 flex items-center justify-center group-hover:bg-brand-accent group-hover:border-brand-accent group-hover:text-brand-dark transition-all duration-500">
                    <ArrowRight size={28} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <Reveal width="100%">
            <div className="bg-brand-card p-20 rounded-[60px] flex flex-col justify-between h-full shadow-3xl shadow-black/50 border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-[100px] -z-10"></div>
              <div className="text-[12rem] text-brand-accent/10 absolute -top-10 -left-10 font-serif pointer-events-none">“</div>
              <div className="relative z-10">
                <div className="text-8xl text-brand-accent mb-16 font-serif">“</div>
                <p className="text-4xl font-medium leading-relaxed mb-20 italic text-gray-100 tracking-tight">
                  Amazing! At vero eos et accu samus et iusto odio dignissimosim ducimus qui blan ditiis praesen tium volup capaten nise no kamani kuc kuc hotahe!
                </p>
              </div>
              <div className="flex items-center gap-10 relative z-10">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-brand-accent/20 p-1 group-hover:border-brand-accent transition-colors duration-700">
                  <img 
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" 
                    alt="Testimonial"
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h5 className="font-bold text-3xl mb-2 tracking-tight">Jared Warner</h5>
                  <p className="text-gray-500 font-black uppercase tracking-[0.2em] text-sm">CEO at BeServer</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-40">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-32">
          <Reveal>
            <h2 className="text-6xl md:text-8xl font-bold mb-12 leading-tight tracking-tighter">Got a project? <br /> Let's talk.</h2>
            <p className="text-2xl text-gray-400 mb-20 max-w-md leading-relaxed font-medium">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.
            </p>
            <a href="mailto:hi@carlos.com" className="text-4xl font-bold text-brand-accent flex items-center gap-10 group w-fit">
              hi@carlos.com 
              <div className="w-20 h-20 rounded-full border-4 border-brand-accent flex items-center justify-center group-hover:bg-brand-accent group-hover:text-brand-dark transition-all duration-500">
                <ArrowRight size={40} />
              </div>
            </a>
          </Reveal>

          <div className="space-y-20">
            <Reveal width="100%">
              <h3 className="text-4xl font-bold mb-16 tracking-tight">Estimate your project? <br /> Let me know here.</h3>
              <div className="space-y-16">
                {["What's your name?", "Your fancy email", "Tell me about your project"].map((label, i) => (
                  <div key={i} className="relative group">
                    <input 
                      type="text" 
                      placeholder={label}
                      className="w-full bg-transparent border-b-4 border-white/10 py-8 text-2xl font-bold focus:border-brand-accent outline-none transition-all duration-700 placeholder:text-gray-700 focus:placeholder:opacity-0"
                    />
                    <span className="absolute bottom-0 left-0 w-0 h-[4px] bg-brand-accent transition-all duration-700 group-focus-within:w-full"></span>
                  </div>
                ))}
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "#f1b944", color: "#1a1b23" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full md:w-fit bg-transparent border-4 border-brand-accent text-brand-accent px-20 py-8 rounded-full font-black text-2xl transition-all duration-500 shadow-xl shadow-brand-accent/10"
                >
                  Send Message
                </motion.button>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-60 pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="flex items-center gap-8">
            <div className="w-16 h-16 bg-brand-accent rounded-tr-3xl rounded-bl-3xl flex items-center justify-center">
              <span className="text-brand-dark text-3xl font-black">C</span>
            </div>
            <p className="text-gray-500 font-black uppercase tracking-[0.3em] text-sm">Thanks for scrolling, that's all folks.</p>
          </div>
          
          <div className="flex gap-12">
            {[Instagram, Dribbble, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="text-gray-500 hover:text-brand-accent transition-all duration-500 hover:-translate-y-3">
                <Icon size={32} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="bg-brand-dark min-h-screen selection:bg-brand-accent selection:text-brand-dark cursor-none">
      <CustomCursor />
      <Navbar />
      <Hero />
      <IntroSection />
      <Services />
      <Logos />
      <Portfolio />
      <Blog />
      <Contact />
    </div>
  );
}
