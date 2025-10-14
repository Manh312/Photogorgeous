import React from 'react';

const Footer: React.FC = () => (
    <footer className="bg-pink-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
            <p className="text-pink-100">&copy; 2025 photoGorgeous. Tất cả quyền được bảo lưu. ✨</p>
            <div className="mt-4 space-x-4 text-pink-200">
                <a href="#" className="hover:text-white transition-colors">Email: info@photogorgeous.com</a>
                <a href="#" className="hover:text-white transition-colors">Điện thoại: 0123 456 789</a>
            </div>
        </div>
    </footer>
);

export default Footer;