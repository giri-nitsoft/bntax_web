import { motion } from 'framer-motion';
import ServicesComponent from '../components/Services';

const Services = () => {
    return (
        <div className="pt-20">
            <div className="bg-black text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        B&TAX Service
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-400 text-lg"
                    >
                        고객의 성공을 위한 최적의 세무 솔루션을 제공합니다.
                    </motion.p>
                </div>
            </div>

            {/* Reuse existing Services component but maybe tweak spacing if needed */}
            <div className="-mt-20">
                <ServicesComponent />
            </div>
        </div>
    );
};

export default Services;
