import React from 'react';
import Button from './Button';

const Header: React.FC = () => (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-pink-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-pink-500 flex items-center">
                PhotoGorgeous
            </h1>
            <nav className="hidden md:flex space-x-6">
                <a href="#features" className="text-gray-700 hover:text-pink-500 transition-colors duration-300">Trang chủ</a>
                <a href="#gallery" className="text-gray-700 hover:text-pink-500 transition-colors duration-300">Gallery</a>
                <a href="#pricing" className="text-gray-700 hover:text-pink-500 transition-colors duration-300">Giá</a>
                <a href="#contact" className="text-gray-700 hover:text-pink-500 transition-colors duration-300">Liên Hệ</a>
            </nav>
            <Button variant="primary">Đặt Lịch</Button>
        </div>
    </header>
);

export default Header;