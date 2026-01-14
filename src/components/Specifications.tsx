export function Specifications() {
    return (
        <section id="specs" className="py-32 px-6 md:px-12 bg-[#050505] relative z-10 border-t border-white/5">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white/90">Technical Specifications</h2>

                <div className="space-y-8">
                    <SpecRow label="Dimensions" value="160cm x 80cm x 2.5cm" />
                    <SpecRow label="Weight Capacity" value="120 kg" />
                    <SpecRow label="Material" value="Carbon Fiber / Aluminum" />
                    <SpecRow label="Height Range" value="65cm - 125cm" />
                    <SpecRow label="Motor Type" value="Dual Brushless DC" />
                </div>
            </div>
        </section>
    );
}

function SpecRow({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-4">
            <span className="text-white/40 font-mono text-sm uppercase tracking-wider mb-2 md:mb-0">{label}</span>
            <span className="text-xl md:text-2xl font-light text-white/90">{value}</span>
        </div>
    );
}
