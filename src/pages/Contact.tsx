import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import { CheckCircle } from 'lucide-react';

const Contact = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        type: 'personal',
        message: '',
        agreement: false
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.agreement) {
            alert('개인정보 수집 및 이용에 동의해주세요.');
            return;
        }

        console.log('Form Submitted:', formData);

        // Simulate API call
        setTimeout(() => {
            setIsModalOpen(true);
            // Reset form optionally
            setFormData({
                name: '',
                phone: '',
                type: 'personal',
                message: '',
                agreement: false
            });
        }, 500);
    };

    return (
        <div className="pt-20 min-h-screen bg-white">
            <div className="bg-black text-white py-20">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        무료 상담 신청
                    </motion.h1>
                    <p className="text-gray-400 text-lg">
                        상담 문의를 남겨주시면 담당자가 친절히 안내드리며,<br className="hidden md:block" /> 내용은 비밀이 보장됩니다.
                    </p>
                </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-16">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">이름 <span className="text-red-500">*</span></label>
                            <input
                                required
                                type="text"
                                value={formData.name}
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all"
                                placeholder="홍길동"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">연락처 <span className="text-red-500">*</span></label>
                            <input
                                required
                                type="tel"
                                value={formData.phone}
                                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all"
                                placeholder="010-0000-0000"
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">고객 유형</label>
                        <div className="flex flex-wrap gap-6">
                            {[
                                { value: 'personal', label: '개인사업자' },
                                { value: 'corporate', label: '법인사업자' },
                                { value: 'startup', label: '비사업자(예비창업)' }
                            ].map((item) => (
                                <label key={item.value} className="flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="type"
                                        value={item.value}
                                        checked={formData.type === item.value}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                        className="w-4 h-4 text-black border-gray-300 focus:ring-black accent-black"
                                    />
                                    <span className="ml-2 text-sm text-gray-600">{item.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">상담 내용</label>
                        <textarea
                            rows={5}
                            value={formData.message}
                            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all resize-none"
                            placeholder="궁금하신 내용을 남겨주세요."
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="flex items-center">
                        <input
                            id="agreement"
                            type="checkbox"
                            checked={formData.agreement}
                            onChange={(e) => setFormData({ ...formData, agreement: e.target.checked })}
                            className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black accent-black"
                        />
                        <label htmlFor="agreement" className="ml-2 text-sm text-gray-600 cursor-pointer select-none">
                            개인정보 수집 및 이용에 동의합니다.
                        </label>
                    </div>

                    <Button variant="primary" className="w-full py-4 text-base">
                        상담 신청하기
                    </Button>
                </form>
            </div>

            {/* Success Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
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
        </div>
    );
};

export default Contact;
