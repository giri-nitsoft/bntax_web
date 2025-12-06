import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import SocialProof from '../components/SocialProof';

const Home = () => {
    return (
        <div className="flex flex-col">
            <Hero />

            {/* Intro Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold mb-6"
                    >
                        쇼핑몰, 학원, 개인사업자 전문<br />
                        세무 파트너
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 text-lg max-w-2xl mx-auto"
                    >
                        복잡한 세무는 전문가에게 맡기고 사업의 본질에 집중하세요.<br />
                        B&TAX가 든든한 파트너가 되어드립니다.
                    </motion.p>
                </div>
            </section>

            <SocialProof />

            {/* Quick Links Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: '서비스 소개', desc: 'B&TAX만의 차별화된 세무 서비스를 확인하세요.', link: '/services' },
                            { title: '찾아오시는 길', desc: '성수동 뚝섬역 도보 12분, 방문 상담을 환영합니다.', link: '/location' },
                            { title: '인재채용', desc: '함께 성장할 열정적인 동료를 기다립니다.', link: '/careers' },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                            >
                                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-600 mb-6 h-12">{item.desc}</p>
                                <Link to={item.link} className="inline-flex items-center font-medium hover:underline">
                                    자세히 보기 <ArrowRight size={16} className="ml-1" />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
