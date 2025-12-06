import { motion } from 'framer-motion';
import { BookOpen, FileCheck, TrendingUp, Scale, Lightbulb } from 'lucide-react';
import SpotlightCard from './ui/SpotlightCard';

const services = [
    {
        icon: BookOpen,
        title: "기장대리",
        desc: "매출·지출 장부를 전문가가 직접 기록하고 관리하여 투명한 회계를 실현합니다.",
    },
    {
        icon: FileCheck,
        title: "신고대리",
        desc: "복잡한 세금 신고 서류 준비부터 제출까지 완벽하게 대행해 드립니다.",
    },
    {
        icon: TrendingUp,
        title: "세무컨설팅",
        desc: "사업 현황 분석을 통해 맞춤형 절세 전략과 재무 관리를 제안합니다.",
    },
    {
        icon: Scale,
        title: "조세불복",
        desc: "부당한 과세 처분에 대한 이의신청 및 심판청구를 전문적으로 대리합니다.",
    },
];

const Services = () => {
    return (
        <section id="services" className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-20 text-center md:text-left flex flex-col md:flex-row justify-between items-end"
                >
                    <div className="max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">서비스 소개</h2>
                        <p className="text-gray-600 text-lg">
                            가장 합리적인 세무 솔루션을 제안합니다.<br />
                            비즈니스의 성격에 딱 맞는 맞춤형 서비스를 경험하세요.
                        </p>
                    </div>
                </motion.div>

                {/* Special Proposal Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 bg-black text-white p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between shadow-xl"
                >
                    <div className="flex items-start gap-6">
                        <div className="p-4 bg-white/10 rounded-full">
                            <Lightbulb size={32} className="text-yellow-400" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-2">먼저 제안해드려요</h3>
                            <p className="text-white/80">고객님이 놓칠 수 있는 부분까지, 우리가 먼저 찾아내고 해결책을 제시합니다.</p>
                        </div>
                    </div>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, index) => (
                        <SpotlightCard
                            key={index}
                            className="p-10 h-full flex flex-col items-start"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="mb-6 p-4 bg-gray-50 rounded-xl inline-block">
                                    <service.icon size={32} className="text-gray-900" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {service.desc}
                                </p>
                            </motion.div>
                        </SpotlightCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
