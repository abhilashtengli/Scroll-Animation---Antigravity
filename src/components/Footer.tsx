export function Footer() {
    return (
        <footer className="py-12 bg-[#050505] border-t border-white/5 relative z-10">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-white/30 text-sm">
                <div className="mb-4 md:mb-0">
                    <span className="font-bold text-white/50 tracking-tight block">OBSIDIAN STUDIO</span>
                    <span className="text-xs mt-1 block">© 2026 All rights reserved.</span>
                </div>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms</a>
                    <a href="#" className="hover:text-white transition-colors">Support</a>
                </div>
            </div>
        </footer>
    );
}
