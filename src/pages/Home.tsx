import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Card from '../components/Card';

// Hero Section (Gradient chính xác: from-pink-50 to-pink-100, stars white lấp lánh như ảnh)
const Hero: React.FC = () => (
    <section className="relative bg-gradient-to-br from-pink-50 via-pink-100 to-pink-200 text-white py-20 text-center overflow-hidden min-h-screen flex items-center">
        {/* Stars lấp lánh chính xác hơn */}
        <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
                backgroundImage: `
          radial-gradient(1px 1px at 20px 30px, rgba(255,255,255,0.8), transparent),
          radial-gradient(1px 1px at 40px 70px, rgba(255,255,255,0.6), transparent),
          radial-gradient(2px 2px at 90px 40px, rgba(255,255,255,0.9), transparent),
          radial-gradient(1px 1px at 130px 80px, rgba(255,255,255,0.7), transparent),
          radial-gradient(2px 2px at 160px 30px, rgba(255,255,255,0.8), transparent)
        `,
                backgroundRepeat: 'repeat',
                backgroundSize: '200px 100px',
                animation: 'sparkle 20s linear infinite'
            }}
        />
        <style>{`
      @keyframes sparkle {
        from { transform: translateY(0) translateX(0); }
        to { transform: translateY(-100px) translateX(-50px); }
      }
    `}</style>
        <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
                {/* Logo uốn lượn trắng */}
                <h1
                    className="text-6xl md:text-7xl font-extrabold mb-4 drop-shadow-2xl tracking-wide"
                    style={{
                        background: 'linear-gradient(45deg, #FFFFFF 0%, #F3E8FF 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontFamily: 'cursive, sans-serif'
                    }}
                >
                    PhotoGorgeous
                </h1>
                <p className="text-2xl md:text-3xl mb-8 text-pink-900 drop-shadow-md font-light max-w-2xl mx-auto">
                    Tạo kỷ niệm đẹp với booth chụp ảnh chuyên nghiệp, vui nhộn cho mọi sự kiện!
                </p>
                <Button variant="secondary" className="text-pink-600 font-bold shadow-lg">Đặt Lịch Ngay</Button>
            </div>
            <div className="absolute top-4 right-4 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-white border border-white/30">
                HD
            </div>
        </div>
    </section>
);

// Features Section (Bg pink-50, headings pink-900)
const Features: React.FC = () => (
    <section id="features" className="py-16 bg-pink-50">
        <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-pink-900">Tính Năng Nổi Bật</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <Card
                    title="Booth Di Động"
                    description="Dễ dàng setup ở mọi sự kiện, từ tiệc cưới đến sinh nhật."
                    image="https://via.placeholder.com/300x200/ff69b4/ffffff?text=Booth+Di+Dong" // Pink bg
                >
                    <span className="text-pink-400 text-sm">✨</span>
                </Card>
                <Card
                    title="Props Vui Nhộn"
                    description="Hàng trăm phụ kiện hài hước để ảnh 'xịn sò' hơn."
                    image="https://via.placeholder.com/300x200/ff1493/ffffff?text=Props+Vui"
                >
                    <span className="text-pink-400 text-sm">✨</span>
                </Card>
                <Card
                    title="In Ảnh Ngay"
                    description="Ảnh chất lượng cao in chỉ trong 30 giây."
                    image="https://via.placeholder.com/300x200/db7093/ffffff?text=In+Anh+Ngay"
                >
                    <span className="text-pink-400 text-sm">✨</span>
                </Card>
            </div>
        </div>
    </section>
);

// Gallery Section (White bg, images với pink tint mạnh hơn)
const Gallery: React.FC = () => (
    <section id="gallery" className="py-16 bg-white">
        <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-pink-900">Gallery Ảnh Mẫu</h2>
            <div className="grid md:grid-cols-3 gap-4">
                {Array.from({ length: 6 }, (_, i) => (
                    <img
                        key={i}
                        className="w-full h-64 object-cover rounded-xl hover:brightness-110 transition-all duration-300 hover:scale-105 shadow-md"
                        src={`https://via.placeholder.com/400x300/ff69b4/ffffff?text=Anh+${i + 1}`}
                        alt={`Ảnh ${i + 1}`}
                        style={{ filter: 'sepia(0.2) hue-rotate(340deg) saturate(1.3)' }} // Pink tint chính xác
                    />
                ))}
            </div>
        </div>
    </section>
);

// Pricing Section (Bg pink-50, giá pink-500)
const Pricing: React.FC = () => (
    <section id="pricing" className="py-16 bg-pink-50">
        <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-pink-900">Bảng Giá</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <Card title="Gói Cơ Bản" description="2 giờ sử dụng, 100 ảnh in.">
                    <div className="text-3xl font-bold text-pink-500 mt-2">2.000.000 VNĐ</div>
                    <Button className="mt-4 w-full" variant="primary">Chọn Gói</Button>
                </Card>
                <Card title="Gói Tiêu Chuẩn" description="4 giờ sử dụng, 200 ảnh in, props đầy đủ.">
                    <div className="text-3xl font-bold text-pink-500 mt-2">4.000.000 VNĐ</div>
                    <Button className="mt-4 w-full" variant="primary">Chọn Gói</Button>
                </Card>
                <Card title="Gói VIP" description="Toàn bộ sự kiện, ảnh không giới hạn, tùy chỉnh theme.">
                    <div className="text-3xl font-bold text-pink-500 mt-2">8.000.000 VNĐ</div>
                    <Button className="mt-4 w-full" variant="primary">Chọn Gói</Button>
                </Card>
            </div>
        </div>
    </section>
);

// Contact Section (Bg pink-50, inputs border pink-200)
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
        console.log('Form submitted:', formData);
    };

    return (
        <section id="contact" className="py-16 bg-pink-50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold mb-8 text-pink-900">Liên Hệ Với Chúng Tôi</h2>
                <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Tên của bạn"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition-colors bg-white"
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition-colors bg-white"
                        required
                    />
                    <textarea
                        name="message"
                        placeholder="Tin nhắn"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full p-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition-colors bg-white"
                        required
                    />
                    <Button type="submit" className="w-full" variant="primary">Gửi ✨</Button>
                </form>
            </div>
        </section>
    );
};

const Home: React.FC = () => (
    <div className="min-h-screen" style={{ backgroundColor: '#FEF2F2' }}> {/* Nền frame ngoài chính xác pink-25 */}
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