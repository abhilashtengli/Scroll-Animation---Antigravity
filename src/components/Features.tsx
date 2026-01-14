import { motion } from 'motion/react';

const features = [
    {
        title: "Carbon Fiber Weave",
        desc: "Aerospace-grade durability with a matte finish.",
        col: "col-span-1 md:col-span-2",
    },
    {
        title: "Modular Rails",
        desc: "Infinite mounting possibilities.",
        col: "col-span-1",
    },
    {
        title: "Silent Motors",
        desc: "Whisper-quiet  adjustment.",
        col: "col-span-1",
    },
    {
        title: "Cable Management",
        desc: "Hidden channels for a clean workspace.",
        col: "col-span-1 md:col-span-2",
    },
];

export function Features() {
    return (
        <section id="features" className="relative py-32 px-6 md:px-12 bg-[#050505] z-10">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-16 text-center text-white/90"
                >
                    Engineered for Perfection.
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            className={`${f.col} bg-white/5 border border-white/5 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300 group`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <h3 className="text-xl font-semibold mb-2 text-white/90 group-hover:text-white">{f.title}</h3>
                            <p className="text-white/50 group-hover:text-white/70 transition-colors">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
