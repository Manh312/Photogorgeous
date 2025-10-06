import React from 'react';
import Button from './Button';

const Header: React.FC = () => (
    <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-red-500">Photo Booth</h1>
            <nav className="hidden md:flex space-x-6">
                <a href="#features" className="text-gray-700 hover:text-red-500">Tính Năng</a>
                <a href="#gallery" className="text-gray-700 hover:text-red-500">Gallery</a>
                <a href="#pricing" className="text-gray-700 hover:text-red-500">Giá</a>
                <a href="#contact" className="text-gray-700 hover:text-red-500">Liên Hệ</a>
            </nav>
            <Button variant="primary">Đặt Lịch</Button>
        </div>
    </header>
);

export default Header;