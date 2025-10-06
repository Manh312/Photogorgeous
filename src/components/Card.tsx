import React from 'react';

interface CardProps {
    title: string;
    description: string;
    image?: string;
    children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, image, children }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden max-w-sm mx-auto">
        {image && (
            <img className="w-full h-48 object-cover" src={image} alt={title} />
        )}
        <div className="p-6">
            <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
            <p className="text-gray-600 mb-4">{description}</p>
            {children}
        </div>
    </div>
);

export default Card;