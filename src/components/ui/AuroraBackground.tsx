import { motion } from 'framer-motion';

const AuroraBackground = () => {
    return (
        <div className="absolute inset-0 overflow-hidden -z-10 bg-white">
            <motion.div
                className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-gray-100 blur-3xl opacity-60 mix-blend-multiply"
                animate={{
                    x: [0, 100, 0],
                    y: [0, 50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            />
            <motion.div
                className="absolute top-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-slate-100 blur-3xl opacity-60 mix-blend-multiply"
                animate={{
                    x: [0, -80, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
            />
            <motion.div
                className="absolute -bottom-[20%] left-[20%] w-[80%] h-[80%] rounded-full bg-zinc-100 blur-3xl opacity-60 mix-blend-multiply"
                animate={{
                    x: [0, 50, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 5
                }}
            />
        </div>
    );
};

export default AuroraBackground;
