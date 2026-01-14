import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, useSpring } from 'motion/react';

const FRAME_COUNT = 240;
const IMAGES_DIR = '/sequence images/';

export function WorkstationScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [loading, setLoading] = useState(true);

    // Scroll progress 0 -> 1
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Smooth scroll progress for smoother animation
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 200,
        damping: 30,
        restDelta: 0.001
    });

    // Preload images
    useEffect(() => {
        let isMounted = true;
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            let count = 0;

            const promises = Array.from({ length: FRAME_COUNT }).map((_, i) => {
                return new Promise<void>((resolve) => {
                    const img = new Image();
                    // Frames start at 001
                    const frameIndex = (i + 1).toString().padStart(3, '0');
                    img.src = `${IMAGES_DIR}ezgif-frame-${frameIndex}.jpg`;

                    img.onload = () => {
                        if (!isMounted) return;
                        loadedImages[i] = img;
                        count++;
                        setLoadedCount(count);
                        resolve();
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        loadedImages[i] = img;
                        count++;
                        setLoadedCount(count);
                        resolve();
                    };
                });
            });

            await Promise.all(promises);

            if (isMounted) {
                setImages(loadedImages);
                setLoading(false);
            }
        };

        loadImages();

        return () => {
            isMounted = false;
        };
    }, []);

    // Canvas Rendering
    useEffect(() => {
        if (loading || images.length === 0 || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // High DPI scaling
        const updateCanvasSize = () => {
            const { innerWidth, innerHeight } = window;
            const dpr = window.devicePixelRatio || 1;

            canvas.width = innerWidth * dpr;
            canvas.height = innerHeight * dpr;

            ctx.scale(dpr, dpr);
            canvas.style.width = `${innerWidth}px`;
            canvas.style.height = `${innerHeight}px`;

            // Draw current frame immediately after resize
            const latestProgress = smoothProgress.get();
            const frameIndex = Math.min(
                FRAME_COUNT - 1,
                Math.floor(latestProgress * (FRAME_COUNT - 1))
            );
            renderFrame(frameIndex);
        };

        const renderFrame = (index: number) => {
            const img = images[index];
            if (!img || !ctx) return;

            const { width: cvsW, height: cvsH } = canvas.getBoundingClientRect();
            const { width: imgW, height: imgH } = img;

            // Contain fit logic
            const scale = Math.min(cvsW / imgW, cvsH / imgH);
            const drawW = imgW * scale;
            const drawH = imgH * scale;
            const offsetX = (cvsW - drawW) / 2;
            const offsetY = (cvsH - drawH) / 2;

            ctx.clearRect(0, 0, cvsW, cvsH);

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
        };

        updateCanvasSize();
        window.addEventListener('resize', updateCanvasSize);

        // Subscribe to scroll changes to drive animation
        const unsubscribe = smoothProgress.on("change", (latest) => {
            const frameIndex = Math.min(
                FRAME_COUNT - 1,
                Math.floor(latest * (FRAME_COUNT - 1))
            );
            requestAnimationFrame(() => renderFrame(frameIndex));
        });

        return () => {
            window.removeEventListener('resize', updateCanvasSize);
            unsubscribe();
        };
    }, [loading, images, smoothProgress]);


    // Opacity transforms for text sections
    const opacityHero = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const yHero = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    const opacitySection1 = useTransform(scrollYProgress, [0.25, 0.3, 0.4, 0.45], [0, 1, 1, 0]);
    const ySection1 = useTransform(scrollYProgress, [0.25, 0.45], [50, -50]);

    const opacitySection2 = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
    const ySection2 = useTransform(scrollYProgress, [0.55, 0.75], [50, -50]);

    const opacityCTA = useTransform(scrollYProgress, [0.85, 0.9, 1], [0, 1, 1]);
    const yCTA = useTransform(scrollYProgress, [0.85, 1], [50, 0]);


    if (loading) {
        return (
            <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white">
                <h2 className="text-xl font-light tracking-widest uppercase animate-pulse">Loading Frames...</h2>
                <div className="mt-4 w-64 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-white transition-all duration-100 ease-out"
                        style={{ width: `${(loadedCount / FRAME_COUNT) * 100}%` }}
                    />
                </div>
                <p className="mt-2 text-xs text-white/40 font-mono">
                    {loadedCount} / {FRAME_COUNT}
                </p>
            </div>
        );
    }

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">

            {/* Sticky Canvas */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="block w-full h-full object-contain"
                />
            </div>

            <motion.div
                style={{ opacity: opacityHero, y: yHero }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 pointer-events-none"
            >
                <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-white/90">
                    Obsidian Desk Studio.
                </h1>
                <p className="text-lg md:text-xl text-white/60 font-light tracking-wide">
                    The ultimate matte-black workstation.
                </p>
            </motion.div>

            <motion.div
                style={{ opacity: opacitySection1, y: ySection1 }}
                className="fixed top-1/2 left-[10%] -translate-y-1/2 text-left z-10 max-w-md pointer-events-none"
            >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white/90">
                    Precision Desk Engineering.
                </h2>
                <p className="text-lg text-white/60 font-light">
                    Every tool aligned. Every detail intentional.
                </p>
            </motion.div>

            <motion.div
                style={{ opacity: opacitySection2, y: ySection2 }}
                className="fixed top-1/2 right-[10%] -translate-y-1/2 text-right z-10 max-w-md pointer-events-none"
            >
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white/90">
                    Exploded Technical View.
                </h2>
                <p className="text-lg text-white/60 font-light">
                    Every layer visible. Every component optimized.
                </p>
            </motion.div>

            <motion.div
                style={{ opacity: opacityCTA, y: yCTA }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10"
            >
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-white/90">
                    Build your perfect setup.
                </h2>
                <button className="px-8 py-3 bg-white text-black font-medium tracking-wide rounded-full hover:bg-white/90 transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                    Explore Components
                </button>
            </motion.div>

            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[5] mix-blend-overlay"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />
        </div>
    );
}
