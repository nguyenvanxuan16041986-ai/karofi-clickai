/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Droplets, 
  Thermometer, 
  ShieldCheck, 
  Settings, 
  Zap, 
  Waves, 
  Monitor, 
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Touchpad,
  X,
  CreditCard,
  MapPin,
  User,
  Mail,
  Phone
} from "lucide-react";
import { useState } from "react";

const CheckoutModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900"
          >
            <X size={24} />
          </button>

          <div className="p-8 md:p-10">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">
                <CreditCard size={14} />
                Thanh toán an toàn
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Mua Ngay</h2>
              <p className="text-slate-500">Vui lòng điền thông tin để hoàn tất đặt hàng Karofi Platinum S6.</p>
            </div>

            <div className="space-y-5">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Họ và tên"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="email" 
                  placeholder="Email"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="tel" 
                  placeholder="Số điện thoại"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 text-slate-400" size={20} />
                <textarea 
                  placeholder="Địa chỉ đặt hàng"
                  rows={3}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <span className="text-slate-500 font-medium">Tổng cộng:</span>
                <span className="text-3xl font-black text-blue-600">21.990.000 VNĐ</span>
              </div>
              <button 
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={async () => {
                  if (!formData.name || !formData.phone || !formData.address) {
                    alert("Vui lòng điền đầy đủ thông tin bắt buộc.");
                    return;
                  }

                  const scriptUrl = (import.meta as any).env.VITE_GOOGLE_SCRIPT_URL;
                  
                  if (scriptUrl) {
                    try {
                      // Gửi dữ liệu qua Google Apps Script
                      await fetch(scriptUrl, {
                        method: 'POST',
                        mode: 'no-cors', // Apps Script requires no-cors for simple POST
                        headers: {
                          'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(formData),
                      });
                      alert("Đặt hàng thành công! Dữ liệu đã được lưu vào Google Sheet.");
                    } catch (error) {
                      console.error("Lỗi khi gửi dữ liệu:", error);
                      alert("Có lỗi xảy ra khi gửi dữ liệu. Vui lòng thử lại.");
                    }
                  } else {
                    alert("Cảm ơn bạn đã đặt hàng! (Lưu ý: Chưa cấu hình VITE_GOOGLE_SCRIPT_URL)");
                  }
                  
                  onClose();
                }}
              >
                Xác nhận đặt hàng
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-blue-600">
      <Icon size={24} />
    </div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const SpecItem = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between py-3 border-b border-slate-100 last:border-0">
    <span className="text-slate-500 text-sm">{label}</span>
    <span className="text-slate-900 font-medium text-sm">{value}</span>
  </div>
);

export default function App() {
  const [activeMode, setActiveMode] = useState<'hot' | 'cold' | 'ambient'>('ambient');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const modes = {
    hot: {
      title: "Nóng Nhanh",
      temp: "85°C - 95°C",
      desc: "Pha trà, cà phê, sữa hay nấu mì tôm chỉ trong tích tắc.",
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
    cold: {
      title: "Lạnh Sâu",
      temp: "6°C - 10°C",
      desc: "Giải nhiệt tức thì với nguồn nước lạnh sảng khoái.",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    ambient: {
      title: "Nước Tinh Khiết",
      temp: "Nhiệt độ phòng",
      desc: "Nước uống trực tiếp đạt chuẩn QCVN 6-1:2010/BYT.",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">K</div>
            <span className="text-xl font-bold tracking-tight">KAROFI <span className="text-blue-600">PLATINUM</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Tính năng</a>
            <a href="#technology" className="hover:text-blue-600 transition-colors">Công nghệ</a>
            <a href="#specs" className="hover:text-blue-600 transition-colors">Thông số</a>
            <button 
              onClick={() => setIsCheckoutOpen(true)}
              className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Mua Ngay
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} />
              New Generation 2026
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-4">
              Karofi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">PLATINUM S6</span>
            </h1>
            <div className="text-3xl font-black text-blue-600 mb-6">21.990.000 VNĐ</div>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
              Khởi tạo kỷ nguyên - Khơi nguồn sống khỏe. Bổ sung Hydro-ion kiềm, gấp 2 khoáng chất với hệ thống 12 lõi lọc SMAX MASTER.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setIsCheckoutOpen(true)}
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2 group"
              >
                Mua Ngay
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-medium text-slate-600">10,000+ người tin dùng</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-400/10 blur-3xl rounded-full -z-10 transform scale-110"></div>
            <img 
              src="https://karofi.karofi.com/karofi-com/2026/01/karofi-platinum-s6-1.png" 
              alt="Karofi Platinum S6" 
              className="w-full max-w-md mx-auto rounded-[32px] shadow-2xl shadow-blue-900/10 border-8 border-white"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 -left-4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <ShieldCheck size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">Chứng nhận</div>
                <div className="text-sm font-bold">NSF/ANSI 58 USA</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Droplets size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium">Lọc sạch</div>
                <div className="text-sm font-bold">12 Lõi SMAX MASTER</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Đột phá công nghệ, nâng tầm trải nghiệm</h2>
            <p className="text-slate-600">Karofi Platinum S6 không chỉ là máy lọc nước, mà là một kiệt tác công nghệ chăm sóc sức khỏe gia đình bạn.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Touchpad}
              title="One Touch Filter"
              description="Tái định nghĩa việc thay lõi thành trải nghiệm 1 chạm dễ dàng, nhanh chóng và vệ sinh."
            />
            <FeatureCard 
              icon={Monitor}
              title="Công nghệ AioTec"
              description="Giám sát chất lượng nước toàn diện hàng ngày qua ứng dụng điện thoại thông minh."
            />
            <FeatureCard 
              icon={ShieldCheck}
              title="Auto Valve"
              description="Hệ thống chống tràn tự động nhờ công nghệ van hiện đại, an toàn tuyệt đối cho không gian sống."
            />
            <FeatureCard 
              icon={Layers}
              title="12 Lõi SMAX MASTER"
              description="Gấp 2 hiệu suất, gấp 2 khoáng chất, bổ sung Hydro-ion kiềm có lợi cho sức khỏe."
            />
            <FeatureCard 
              icon={Cpu}
              title="SMAX MASTER HP 6.0"
              description="Thiết kế nguyên khối đột phá, tối ưu diện tích và tăng cường tuổi thọ linh kiện."
            />
            <FeatureCard 
              icon={Waves}
              title="Crystal Aqua Design"
              description="Dấu ấn khác biệt trong không gian sống hiện đại với thiết kế tinh tế, sang trọng."
            />
          </div>
        </div>
      </section>

      {/* Water Modes Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">3 Chế độ nước linh hoạt</h2>
              <div className="space-y-4">
                {(Object.keys(modes) as Array<keyof typeof modes>).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setActiveMode(mode)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${
                      activeMode === mode 
                        ? 'bg-white/10 border-white/20 shadow-lg' 
                        : 'bg-transparent border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-lg font-bold ${activeMode === mode ? 'text-white' : 'text-slate-400'}`}>
                        {modes[mode].title}
                      </span>
                      {mode === 'hot' && <Thermometer size={20} className="text-orange-400" />}
                      {mode === 'cold' && <Droplets size={20} className="text-blue-400" />}
                      {mode === 'ambient' && <CheckCircle2 size={20} className="text-emerald-400" />}
                    </div>
                    <p className={`text-sm ${activeMode === mode ? 'text-slate-300' : 'text-slate-500'}`}>
                      {modes[mode].desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative aspect-square flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode}
                  initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                  transition={{ duration: 0.5 }}
                  className={`w-full max-w-sm aspect-square rounded-[40px] ${modes[activeMode].bg} flex flex-col items-center justify-center p-12 text-center border-4 border-white/10`}
                >
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-inner ${modes[activeMode].bg}`}>
                    {activeMode === 'hot' && <Thermometer size={48} className="text-orange-600" />}
                    {activeMode === 'cold' && <Droplets size={48} className="text-blue-600" />}
                    {activeMode === 'ambient' && <CheckCircle2 size={48} className="text-emerald-600" />}
                  </div>
                  <h3 className={`text-3xl font-black mb-2 ${modes[activeMode].color}`}>
                    {modes[activeMode].temp}
                  </h3>
                  <p className="text-slate-600 font-medium">{modes[activeMode].title}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section id="specs" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-8">Thông số kỹ thuật</h2>
              <div className="space-y-1">
                <SpecItem label="Hệ thống lõi lọc" value="12 Lõi SMAX MASTER" />
                <SpecItem label="Màng lọc" value="Smax Master RO 100 GPD (USA)" />
                <SpecItem label="Công suất lọc" value="20 Lít/giờ" />
                <SpecItem label="Bình áp" value="6 Lít" />
                <SpecItem label="Điện áp" value="220V / 50Hz" />
                <SpecItem label="Kích thước" value="320 x 400 x 990 (mm)" />
                <SpecItem label="Khối lượng" value="32 Kg" />
                <SpecItem label="Bảo hành" value="36 Tháng" />
              </div>
            </div>
            <div className="bg-slate-50 rounded-3xl p-8 flex flex-col justify-center">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ShieldCheck className="text-blue-600" />
                Tiêu chuẩn chất lượng
              </h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                  <span className="text-sm text-slate-600">Đạt chuẩn QCVN 6-1:2010/BYT đối với nước uống trực tiếp.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                  <span className="text-sm text-slate-600">Chứng nhận NSF/ANSI 58 cao cấp của Mỹ cho màng lọc RO.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                  <span className="text-sm text-slate-600">Sản xuất trên dây chuyền đạt chuẩn ISO 9001:2015.</span>
                </li>
              </ul>
              <div className="mt-8 p-6 bg-white rounded-2xl border border-slate-200">
                <div className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-2">Dịch vụ 5 sao</div>
                <p className="text-sm text-slate-600">Hỗ trợ kỹ thuật 24/7 và bảo trì định kỳ trọn đời sản phẩm.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">K</div>
            <span className="text-xl font-bold tracking-tight text-white">KAROFI</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a>
            <a href="#" className="hover:text-white transition-colors">Hệ thống phân phối</a>
          </div>
          <div className="text-sm text-slate-500">
            © 2026 Karofi Vietnam. All rights reserved.
          </div>
        </div>
      </footer>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </div>
  );
}
