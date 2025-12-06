import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedCounter = ({ end, duration = 2000 }: { end: number; duration?: number }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let startTime: number;
        let animationFrame: number;
        const startValue = 0;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            // Ease out quart
            const easeOutQuart = 1 - Math.pow(1 - percentage, 4);

            setCount(Math.floor(startValue + (end - startValue) * easeOutQuart));

            if (progress < duration) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, isInView]);

    return <span ref={ref}>{count.toLocaleString()}</span>;
};


const SocialProof = () => {
    return (
        <section id="social-proof" className="py-24 bg-gray-50 border-y border-gray-100">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
            >
                <div className="flex flex-col items-center">
                    <div className="text-5xl font-bold mb-3">
                        <AnimatedCounter end={9999} />+
                    </div>
                    <p className="text-gray-600 font-medium">누적 고객수</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="text-5xl font-bold mb-3">
                        <AnimatedCounter end={999} />만원
                    </div>
                    <p className="text-gray-600 font-medium">평균 절세 혜택</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="text-5xl font-bold mb-3">
                        <AnimatedCounter end={95} />점
                    </div>
                    <p className="text-gray-600 font-medium">고객 만족도</p>
                </div>
            </motion.div>
        </section>
    );
};

export default SocialProof;
