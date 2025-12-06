import { motion } from 'framer-motion';

const InfiniteMarquee = () => {
    return (
        <div className="relative w-full overflow-hidden bg-black py-4 z-20">
            <div className="flex whitespace-nowrap">
                <motion.div
                    className="flex gap-8 items-center"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex gap-8 items-center">
                            <span className="text-4xl md:text-6xl font-bold text-transparent stroke-text tracking-wider" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.8)" }}>
                                TRUST • PROFESSIONAL • GROWTH • B&TAX •
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default InfiniteMarquee;
