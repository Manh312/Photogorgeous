import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Card from '../components/Card';

// Hero Section
const Hero: React.FC = () => (
    <section className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-20 text-center">
        <div className="container mx-auto px-4">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Photo Booth Ma Thuật</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">Tạo kỷ niệm đẹp với booth chụp ảnh chuyên nghiệp, vui nhộn cho mọi sự kiện!</p>
            <Button variant="secondary" className="text-red-500 bg-white hover:bg-gray-100">Đặt Lịch Ngay</Button>
        </div>
    </section>
);

// Features Section
const Features: React.FC = () => (
    <section id="features" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Tính Năng Nổi Bật</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <Card
                    title="Booth Di Động"
                    description="Dễ dàng setup ở mọi sự kiện, từ tiệc cưới đến sinh nhật."
                    image="https://via.placeholder.com/300x200?text=Booth+Di+Dong"
                />
                <Card
                    title="Props Vui Nhộn"
                    description="Hàng trăm phụ kiện hài hước để ảnh trông đẹp hơn"
                    image="https://via.placeholder.com/300x200?text=Props+Vui"
                />
                <Card
                    title="In Ảnh Ngay"
                    description="Ảnh chất lượng cao in chỉ trong 30 giây."
                    image="https://via.placeholder.com/300x200?text=In+Anh+Ngay"
                />
            </div>
        </div>
    </section>
);

// Gallery Section
const Gallery: React.FC = () => (
    <section id="gallery" className="py-16">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Gallery Ảnh Mẫu</h2>
            <div className="grid md:grid-cols-3 gap-4">
                {Array.from({ length: 6 }, (_, i) => (
                    <img
                        key={i}
                        className="w-full h-64 object-cover rounded-lg"
                        src={`https://via.placeholder.com/400x300?text=Anh+${i + 1}`}
                        alt={`Ảnh ${i + 1}`}
                    />
                ))}
            </div>
        </div>
    </section>
);

// Pricing Section
const Pricing: React.FC = () => (
    <section id="pricing" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Bảng Giá</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <Card title="Gói Cơ Bản" description="2 giờ sử dụng, 100 ảnh in.">
                    <div className="text-3xl font-bold text-red-500">2.000.000 VNĐ</div>
                    <Button className="mt-4 w-full">Chọn Gói</Button>
                </Card>
                <Card title="Gói Tiêu Chuẩn" description="4 giờ sử dụng, 200 ảnh in, props đầy đủ.">
                    <div className="text-3xl font-bold text-red-500">4.000.000 VNĐ</div>
                    <Button className="mt-4 w-full">Chọn Gói</Button>
                </Card>
                <Card title="Gói VIP" description="Toàn bộ sự kiện, ảnh không giới hạn, tùy chỉnh theme.">
                    <div className="text-3xl font-bold text-red-500">8.000.000 VNĐ</div>
                    <Button className="mt-4 w-full">Chọn Gói</Button>
                </Card>
            </div>
        </div>
    </section>
);

// Contact Section
interface FormData {
    name: string;
    email: string;
    message: string;
}

const Contact: React.FC = () => {
    const [formData, setFormData] = React.useState<FormData>({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Xử lý submit form ở đây (ví dụ: gửi API)
        console.log('Form submitted:', formData);
    };

    return (
        <section id="contact" className="py-16">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-8">Liên Hệ Với Chúng Tôi</h2>
                <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Tên của bạn"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Tin nhắn"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full p-3 border rounded-lg"
                        required
                    ></textarea>
                    <Button type="submit" className="w-full">Gửi</Button>
                </form>
            </div>
        </section>
    );
};

const Home: React.FC = () => (
    <div>
        <Header />
        <Hero />
        <Features />
        <Gallery />
        <Pricing />
        <Contact />
        <Footer />
    </div>
);

export default Home;