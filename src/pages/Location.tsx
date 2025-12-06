import { motion } from 'framer-motion';
import { MapPin, Bus, Car } from 'lucide-react';

const Location = () => {
    return (
        <div className="pt-20 min-h-screen bg-white">
            <div className="bg-black text-white py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        찾아오시는 길
                    </motion.h1>
                    <p className="text-gray-400 text-lg">
                        B&TAX는 언제나 고객님을 기다리고 있습니다.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Map Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full h-[400px] bg-gray-100 rounded-2xl overflow-hidden relative"
                    >
                        {/* Placeholder for Map */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-500">
                            <div className="text-center">
                                <MapPin size={48} className="mx-auto mb-2 text-gray-400" />
                                <p className="font-medium">지도 영역 (Kakao/Naver Map Placeholder)</p>
                                <p className="text-sm mt-1">서울 성동구 광나루로 176, 밤부성수 8층</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Info Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col justify-center space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <MapPin className="text-black" /> 주소
                            </h3>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                서울 성동구 광나루로 176 (성수동1가)<br />
                                밤부성수 8층 B&TAX
                            </p>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <Bus className="text-black" /> 대중교통
                            </h3>
                            <ul className="space-y-2 text-gray-600">
                                <li><span className="font-bold text-green-600">지하철 2호선</span> 뚝섬역 1번 출구 도보 12분</li>
                                <li><span className="font-bold text-yellow-500">수인분당선</span> 서울숲역 1번 출구 도보 20분</li>
                                <li><span className="font-bold text-blue-600">버스</span> 간선 302, 지선 2012, 2222</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <Car className="text-black" /> 주차 안내
                            </h3>
                            <p className="text-gray-600">
                                건물 내 기계식 주차장을 무료로 이용하실 수 있습니다.<br />
                                (대형 SUV 차량은 인근 공영주차장을 이용해 주세요)
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Location;
