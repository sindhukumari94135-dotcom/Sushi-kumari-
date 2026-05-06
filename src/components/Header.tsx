import { motion } from "motion/react";

export default function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="sticky top-0 z-50 bg-paper border-b-2 border-ink px-8 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 border-2 border-ink rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-ink rounded-sm"></div>
          </div>
          <span className="font-black text-xl uppercase tracking-tighter">AI Coloring Book</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 font-bold text-xs uppercase tracking-widest">
          {["Home", "Contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="hover:underline underline-offset-4 decoration-2 transition-all"
            >
              {item}
            </a>
          ))}
        </nav>

        <button className="md:hidden text-xs font-black border-b-2 border-ink">MENU</button>
      </div>
    </motion.header>
  );
}
