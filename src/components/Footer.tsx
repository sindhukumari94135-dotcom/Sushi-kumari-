import { Instagram, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper px-8 py-4 border-t-2 border-ink flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-[0.2em] uppercase">
      <div className="flex flex-wrap gap-8 justify-center">
        <a href="mailto:hello@drawai.com" className="hover:opacity-60 transition-opacity flex items-center gap-2">
            <Mail className="w-3 h-3" /> hello@drawai.com
        </a>
        <a href="#" className="hover:opacity-60 transition-opacity flex items-center gap-2">
            <Instagram className="w-3 h-3" /> @ai.coloring
        </a>
        <a href="#" className="hover:text-paper/40 transition-colors">Privacy Policy</a>
      </div>
      
      <div className="opacity-40 text-center md:text-right">
        © 2026 AI DRAWING BOOK GENERATOR
      </div>
    </footer>
  );
}
