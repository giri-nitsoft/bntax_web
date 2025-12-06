

const Footer = () => {
    return (
        <footer className="bg-[#111] text-white py-12 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">B&TAX</h2>
                    <div className="flex flex-col gap-1 text-sm text-gray-400">
                        <p>B&TAX 세무회계 | 대표: 김재우</p>
                        <p>주소: 서울 성동구 광나루로 176 (성수동1가) 밤부성수 8층</p>
                        <p>Tel: 02-595-3680 | Fax: 02-6499-3799</p>
                    </div>
                </div>
                <div className="text-sm text-gray-500">
                    © 2025 B&TAX. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
