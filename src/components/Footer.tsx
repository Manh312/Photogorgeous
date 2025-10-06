import React from 'react';

const Footer: React.FC = () => (
    <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
            <p>&copy; 2025 Photo Booth. Tất cả quyền được bảo lưu.</p>
            <div className="mt-4 space-x-4">
                <a href="#" className="hover:text-red-400">Email: info@photobooth.com</a>
                <a href="#" className="hover:text-red-400">Điện thoại: 0123 456 789</a>
            </div>
        </div>
    </footer>
);

export default Footer;