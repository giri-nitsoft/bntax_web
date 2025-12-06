import { motion } from 'framer-motion';
import { Clock, Calendar, Dog, Plane, TrendingUp, Coffee, Award, Palmtree, Gift, ShoppingBag, Users } from 'lucide-react';

const benefits = [
    { icon: Clock, title: "하루 7시간 근무", desc: "점심 빼고 딱 7시간, 일은 집중, 퇴근은 칼!" },
    { icon: Calendar, title: "연차 25일 넉넉히!", desc: "쉬는 건 눈치 아님. 필요할 때 쓰고, 제대로 충전!" },
    { icon: Dog, title: "반려동물과 출근 OK", desc: "사료 챙기고, 매너만 지키면 함께 출근 가능해요." },
    { icon: Plane, title: "가족해외여행비 지원 (연 20만)", desc: "가족과의 추억에 보태는 실속 지원!" },
    { icon: TrendingUp, title: "자기계발비 (월 5만)", desc: "강의·운동·언어 뭐든 OK. 성장은 회사가 밀어줘요." },
    { icon: Coffee, title: "도서/사료/문화생활 지원 (월 5만)", desc: "책 사고, 반려동물 챙기고, 전시·공연 보러 가요." },
    { icon: Award, title: "자격증 취득하면 매월 수당!", desc: "따면 끝이 아니라, 매달 보상. 동기부여 빵빵!" },
    { icon: Palmtree, title: "장기근속 리프레시 + 해외 항공권비", desc: "열심히 함께한 만큼 길게 쉬고, 멀리 다녀오세요." },
    { icon: Gift, title: "생일엔 10만 축하금", desc: "해피버스데이! 케이크 말고 현금으로 축하합니다 :)" },
    { icon: ShoppingBag, title: "명절 선물 & 상품권", desc: "설·추석에 기분 좋은 보따리, 빠짐없이 챙겨드려요." },
    { icon: Users, title: "회식? 강요 없음!", desc: "가고 싶은 사람만 가는 즐거운 자리. 노(강제), 예스(자율)!" },
];

const Culture = () => {
    return (
        <section id="culture" className="py-24 bg-gray-50 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        회계는 비용이 아니라, <br className="md:hidden" />함께 성장하는 투자입니다.
                    </h2>
                    <p className="text-gray-600">직원이 행복해야 고객도 행복하다는 믿음으로 일합니다.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow"
                        >
                            <div className="mb-4 p-3 bg-gray-50 rounded-full text-black">
                                <benefit.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                            <p className="text-gray-500 text-sm break-keep">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Culture;
