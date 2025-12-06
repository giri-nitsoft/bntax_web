import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from './ui/Button';
import AuroraBackground from './ui/AuroraBackground';
import InfiniteMarquee from './ui/InfiniteMarquee';
import { useRef } from 'react';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const yImage = useTransform(scrollYProgress, [0, 1], [0, 100]);

    return (
        <section ref={ref} className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-white pt-20">
            <AuroraBackground />

            <div className="container-padding w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between flex-grow z-10">

                {/* Text Content */}
                <motion.div
                    style={{ y: yText }}
                    className="flex flex-col items-start gap-6 max-w-2xl z-10"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-5xl md:text-7xl font-bold leading-tight"
                    >
                        믿을 수 있는 파트너,<br />
                        <span className="text-gray-900">B&TAX</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="text-lg md:text-xl text-gray-600 leading-relaxed"
                    >
                        쇼핑몰, 학원, 개인사업자 전문.<br className="hidden md:block" />
                        현장을 가장 잘 아는 세무 파트너가 함께합니다.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    >
                        <Link to="/contact">
                            <Button variant="primary" className="text-lg px-8 py-4">
                                상담 신청하기
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Visual Element (Abstract or Image) */}
                <motion.div
                    style={{ y: yImage }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                    className="relative mt-12 md:mt-0 w-full max-w-lg aspect-square"
                >
                    {/* Using a placeholder visual that fits the B&W theme */}
                    <div className="w-full h-full bg-gray-100 rounded-2xl overflow-hidden shadow-2xl grayscale">
                        {/* Abstract Design or Placeholder Image */}
                        <div className="w-full h-full flex items-center justify-center bg-zinc-50">
                            <div className="w-3/4 h-3/4 border border-gray-200 rounded-full flex items-center justify-center">
                                <div className="w-1/2 h-1/2 bg-gray-900 rounded-full opacity-80 blur-3xl"></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <InfiniteMarquee />
        </section>
    );
};

export default Hero;
