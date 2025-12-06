import { motion } from 'framer-motion';
import Culture from '../components/Culture';

const Careers = () => {
    return (
        <div className="pt-20">
            <div className="bg-black text-white py-20">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        인재채용 (Culture & Life)
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-300"
                    >
                        "회계는 비용이 아니라, 함께 성장하는 투자입니다."
                    </motion.p>
                </div>
            </div>

            {/* Reuse Culture component for Welfare List */}
            <div className="-mt-20">
                <Culture />
            </div>

            {/* Additional Recruitment Info could go here */}
            <section className="py-20 bg-white text-center">
                <div className="max-w-3xl mx-auto px-6">
                    <h3 className="text-2xl font-bold mb-6">지금 바로 지원하세요</h3>
                    <p className="text-gray-600 mb-8">
                        B&TAX와 함께 성장할 열정적인 인재를 기다립니다.<br />
                        자유양식의 이력서와 자기소개서를 아래 메일로 보내주세요.
                    </p>
                    <a href="mailto:recruit@bntax.com" className="inline-block bg-black text-white px-8 py-4 rounded-lg font-bold hover:bg-gray-800 transition-colors">
                        recruit@bntax.com 지원하기
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Careers;
