import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './ui/Button';
import { CheckCircle } from 'lucide-react';

const Contact = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        type: 'personal',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsModalOpen(true);
            // Reset form optionally or keep it
        }, 500);
    };

    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold mb-4">무료 상담 신청</h2>
                    <p className="text-gray-600">가장 빠른 절세의 지름길, 지금 바로 문의하세요.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">이름</label>
                            <input
                                required
                                type="text"
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all"
                                placeholder="홍길동"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">연락처</label>
                            <input
                                required
                                type="tel"
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all"
                                placeholder="010-0000-0000"
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">고객 유형</label>
                        <div className="flex gap-6">
                            {['personal', 'corporate', 'startup'].map((type) => (
                                <label key={type} className="flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value={type}
                                        checked={formData.type === type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-4 h-4 text-black border-gray-300 focus:ring-black accent-black"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">
                                        {type === 'personal' && '개인사업자'}
                                        {type === 'corporate' && '법인사업자'}
                                        {type === 'startup' && '예비창업자'}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">상담 내용</label>
                        <textarea
                            rows={4}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all resize-none"
                            placeholder="궁금하신 내용을 입력해주세요."
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        ></textarea>
                    </div>

                    <Button variant="primary" className="w-full py-4 text-base">
                        상담 신청하기
                    </Button>
                </form>
            </div>

            {/* Success Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white rounded-2xl p-8 max-w-sm w-full relative z-10 text-center shadow-2xl"
                        >
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <CheckCircle size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">신청이 완료되었습니다!</h3>
                            <p className="text-gray-500 mb-6">담당자가 확인 후 빠르게<br />연락드리겠습니다.</p>
                            <Button variant="primary" className="w-full" onClick={() => setIsModalOpen(false)}>
                                확인
                            </Button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Contact;
