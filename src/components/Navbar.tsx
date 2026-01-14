import { motion } from 'motion/react';

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
        >
            <div className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center gap-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
                <span className="text-white font-bold tracking-tight text-sm">OBSIDIAN</span>
                <div className="flex gap-6 text-xs font-medium tracking-wide text-white/60">
                    <a href="#" className="hover:text-white transition-colors">Overview</a>
                    <a href="#features" className="hover:text-white transition-colors">Features</a>
                    <a href="#specs" className="hover:text-white transition-colors">Specs</a>
                </div>
                <button className="bg-white text-black text-xs font-bold px-4 py-1.5 rounded-full hover:bg-white/90 transition-transform hover:scale-105 active:scale-95">
                    Buy Now
                </button>
            </div>
        </motion.nav>
    );
}
