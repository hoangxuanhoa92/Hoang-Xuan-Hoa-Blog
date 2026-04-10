import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Moon, 
  Sun, 
  Menu, 
  X, 
  User, 
  Calendar, 
  Clock, 
  Share2, 
  ArrowRight, 
  ChevronRight, 
  LayoutDashboard, 
  FileText, 
  Settings, 
  LogOut, 
  Plus, 
  Edit2, 
  Trash2, 
  Eye, 
  MessageSquare, 
  Bell,
  Facebook,
  Twitter,
  Instagram,
  Rss,
  Mail
} from 'lucide-react';

// --- Types ---
type View = 'home' | 'article' | 'dashboard';

// --- Mock Data ---
const LATEST_NEWS = [
  {
    id: 1,
    category: 'TRUYỀN THÔNG',
    title: 'Sự sụp đổ thầm lặng của Tường phí và sự lên ngôi của Truy cập mở.',
    excerpt: 'Khi thông tin tin luận chuyển nhanh hơn vốn, các cơ quan truyền thông truyền thống đang chuyển sang mô hình hội viên ưu tú.',
    image: 'https://picsum.photos/seed/news1/800/600',
    author: 'Lê Huy',
    date: '24 tháng 10, 2024',
    readTime: '5 phút đọc',
    comments: 12
  },
  {
    id: 2,
    category: 'KINH TẾ',
    title: 'Kinh tế Hậu tăng trưởng: Cuộc sống sau chỉ số GDP.',
    excerpt: 'Sự chuyển dịch từ tăng trưởng định lượng sang phúc lợi định chất đang định hình lại chính sách toàn cầu.',
    image: 'https://picsum.photos/seed/news2/800/600',
    author: 'Minh Anh',
    date: '22 tháng 10, 2024',
    readTime: '8 phút đọc',
    comments: 5
  },
  {
    id: 3,
    category: 'THỂ THAO',
    title: 'Hình học của Trận đấu: Chủ nghĩa Thô mộc Chiến thuật.',
    excerpt: 'Cách huấn luyện bằng thuật toán đang loại bỏ "linh hồn" của môn thể thao vua.',
    image: 'https://picsum.photos/seed/news3/800/600',
    author: 'Trần Trung',
    date: '20 tháng 10, 2024',
    readTime: '6 phút đọc',
    comments: 8
  }
];

const MOST_READ = [
  { id: 1, title: '10 Cuốn sách định nghĩa một thập kỷ bất ổn.', category: 'VĂN HÓA', views: '20K' },
  { id: 2, title: 'Bên trong thế giới bí mật của Khám phá Đô thị.', category: 'DU LỊCH', views: '15K' },
  { id: 3, title: 'Thu giữ Carbon: Công nghệ có thể cứu rỗi chúng ta.', category: 'KHÍ HẬU', views: '12K' }
];

// --- Components ---

const Navbar = ({ currentView, setView, isDarkMode, toggleDarkMode }: { 
  currentView: View, 
  setView: (v: View) => void, 
  isDarkMode: boolean, 
  toggleDarkMode: () => void 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 md:px-8 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div 
            className="text-2xl font-serif font-bold tracking-tighter cursor-pointer"
            onClick={() => setView('home')}
          >
            HOÀNG XUÂN HÒA
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          {['Tin tức', 'Công nghệ', 'Thể thao', 'Giải trí'].map((item) => (
            <button key={item} className="hover:text-brand-red transition-colors">{item}</button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <button onClick={toggleDarkMode} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            onClick={() => setView('dashboard')}
            className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
              currentView === 'dashboard' ? 'bg-brand-red text-white' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <LayoutDashboard size={16} />
            Quản trị
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 p-4 md:hidden flex flex-col gap-4 shadow-xl"
          >
            {['Tin tức', 'Công nghệ', 'Thể thao', 'Giải trí'].map((item) => (
              <button key={item} className="text-left py-2 font-medium uppercase tracking-widest border-b border-gray-50">{item}</button>
            ))}
            <button 
              onClick={() => { setView('dashboard'); setIsMenuOpen(false); }}
              className="flex items-center gap-2 py-2 font-bold uppercase tracking-widest text-brand-red"
            >
              <LayoutDashboard size={18} /> Quản trị hệ thống
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-brand-gray pt-16 pb-8 px-4 md:px-8 border-t border-gray-200">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
      <div className="md:col-span-1">
        <div className="text-2xl font-serif font-bold tracking-tighter mb-6">HOÀNG XUÂN HÒA</div>
        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          Một người giảm tuyến kỹ thuật số tận tâm với nghệ thuật kể chuyện và kiến thức thông tin. Chúng tôi mang lại sự rõ ràng trong kỷ nguyên đầy tiếng ồn.
        </p>
        <div className="flex gap-4">
          <Facebook size={18} className="text-gray-400 hover:text-brand-red cursor-pointer" />
          <Twitter size={18} className="text-gray-400 hover:text-brand-red cursor-pointer" />
          <Instagram size={18} className="text-gray-400 hover:text-brand-red cursor-pointer" />
          <Rss size={18} className="text-gray-400 hover:text-brand-red cursor-pointer" />
        </div>
      </div>
      
      <div>
        <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Điều hướng</h4>
        <ul className="flex flex-col gap-4 text-sm text-gray-600">
          <li className="hover:text-brand-red cursor-pointer">Trang chủ</li>
          <li className="hover:text-brand-red cursor-pointer">Tin tức</li>
          <li className="hover:text-brand-red cursor-pointer">Công nghệ</li>
          <li className="hover:text-brand-red cursor-pointer">Thể thao</li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Pháp lý</h4>
        <ul className="flex flex-col gap-4 text-sm text-gray-600">
          <li className="hover:text-brand-red cursor-pointer">Liên hệ</li>
          <li className="hover:text-brand-red cursor-pointer">Quyền riêng tư</li>
          <li className="hover:text-brand-red cursor-pointer">Điều khoản</li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold uppercase tracking-widest text-xs mb-6">Tòa soạn</h4>
        <p className="text-sm text-gray-600 mb-4">
          124 Đại lộ Prestige<br />Quận Kỹ thuật số, NY 10012
        </p>
        <a href="mailto:contact@editorial-intel.com" className="text-sm font-bold text-brand-red border-b border-brand-red pb-1">
          contact@editorial-intel.com
        </a>
      </div>
    </div>
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
      <p>© 2024 HOÀNG XUÂN HÒA. BẢO LƯU MỌI QUYỀN.</p>
      <button className="mt-4 md:mt-0 flex items-center gap-2 hover:text-brand-dark transition-colors">
        QUAY LẠI ĐẦU TRANG <ArrowRight size={12} className="-rotate-90" />
      </button>
    </div>
  </footer>
);

// --- Views ---

const HomeView = ({ onArticleClick }: { onArticleClick: () => void }) => (
  <div className="pb-20">
    {/* Hero Section */}
    <section className="relative h-[70vh] md:h-[85vh] overflow-hidden group cursor-pointer" onClick={onArticleClick}>
      <img 
        src="https://picsum.photos/seed/hero/1920/1080" 
        alt="Hero" 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-16">
        <div className="max-w-7xl mx-auto">
          <span className="inline-block bg-brand-red text-white text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 mb-6">TIN NÓNG</span>
          <h1 className="text-4xl md:text-7xl font-serif font-bold text-white leading-tight max-w-4xl mb-8">
            Kiến trúc của Trí tuệ: Cách Điện toán Lượng tử Định nghĩa lại Sự thật.
          </h1>
          <div className="flex items-center gap-6 text-white/60 text-xs font-medium uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <User size={14} /> Julian Vane
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} /> 24 tháng 10, 2024
            </div>
          </div>
        </div>
      </div>
    </section>

    <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
      {/* Main Content */}
      <div className="lg:col-span-8">
        <div className="flex justify-between items-end mb-12 border-b border-gray-100 pb-4">
          <h2 className="text-4xl font-serif italic font-bold">MỚI NHẤT</h2>
          <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-red hover:translate-x-2 transition-transform">XEM TẤT CẢ</button>
        </div>

        <div className="space-y-16">
          {LATEST_NEWS.map((news) => (
            <div key={news.id} className="grid grid-cols-1 md:grid-cols-2 gap-8 group cursor-pointer" onClick={onArticleClick}>
              <div className="aspect-video overflow-hidden">
                <img 
                  src={news.image} 
                  alt={news.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-red mb-3">{news.category}</span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold leading-tight mb-4 group-hover:text-brand-red transition-colors">
                  {news.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {news.excerpt}
                </p>
                <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  <span>{news.readTime}</span>
                  <span>•</span>
                  <span>{news.comments} BÌNH LUẬN</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quote Section */}
        <div className="my-24 py-16 border-y border-gray-100 text-center">
          <div className="text-brand-red mb-8 flex justify-center">
            <MessageSquare size={48} className="opacity-20" />
          </div>
          <blockquote className="text-2xl md:text-4xl font-serif italic leading-relaxed max-w-3xl mx-auto mb-8">
            "Trí tuệ thực sự không phải là có tất cả câu trả lời, mà là biết câu hỏi nào đã được tạo ra để đánh lừa bạn."
          </blockquote>
          <cite className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">— ELENA ROSS, TỔNG BIÊN TẬP</cite>
        </div>
      </div>

      {/* Sidebar */}
      <div className="lg:col-span-4 space-y-16">
        {/* Most Read */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-8 border-b border-gray-100 pb-4">ĐỌC NHIỀU NHẤT</h4>
          <div className="space-y-8">
            {MOST_READ.map((item, i) => (
              <div key={item.id} className="flex gap-6 group cursor-pointer">
                <span className="text-4xl font-serif font-bold text-gray-100 group-hover:text-brand-red transition-colors">0{i+1}</span>
                <div>
                  <h5 className="font-serif font-bold leading-tight mb-2 group-hover:text-brand-red transition-colors">{item.title}</h5>
                  <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-widest text-gray-400">
                    <span>{item.category}</span>
                    <span>•</span>
                    <span>{item.views} LƯỢT XEM</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Widget */}
        <div className="bg-brand-dark text-white p-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 mb-4 block">BẢN TIN</span>
          <h4 className="text-3xl font-serif font-bold leading-tight mb-6">Thông tin tinh hoa, gửi đến mỗi ngày.</h4>
          <div className="space-y-4">
            <input 
              type="email" 
              placeholder="Địa chỉ email của bạn" 
              className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
            />
            <button className="w-full bg-brand-red py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-red-700 transition-colors">
              ĐĂNG KÝ NGAY
            </button>
          </div>
        </div>

        {/* Ad Widget */}
        <div className="relative aspect-[3/4] overflow-hidden group cursor-pointer">
          <img 
            src="https://picsum.photos/seed/ad/600/800" 
            alt="Ad" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 mb-2">NỘI DUNG ĐỐI TÁC</span>
            <h4 className="text-2xl font-serif font-bold text-white leading-tight mb-6">Nghệ thuật Du lịch: Khám phá những nơi ẩn mình.</h4>
            <button className="text-[10px] font-bold uppercase tracking-[0.2em] text-white flex items-center gap-2 group-hover:gap-4 transition-all">
              KHÁM PHÁ THÊM <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ArticleView = () => (
  <div className="pb-20">
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-8">
        <span>TRANG CHỦ</span> <ChevronRight size={10} /> <span>CÔNG NGHỆ</span> <ChevronRight size={10} /> <span className="text-brand-red">TRÍ TUỆ NHÂN TẠO</span>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight mb-8">
        Kỷ nguyên của AI: Khi những dòng code bắt đầu biết suy ngẫm về sự tồn tại.
      </h1>

      <div className="flex flex-wrap items-center gap-8 border-y border-gray-100 py-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
            <img src="https://picsum.photos/seed/author/100/100" alt="Author" referrerPolicy="no-referrer" />
          </div>
          <div>
            <div className="text-sm font-bold uppercase tracking-widest">NGUYỄN THÀNH NAM</div>
            <div className="text-[10px] text-gray-400 uppercase tracking-widest">Biên tập viên Công nghệ</div>
          </div>
        </div>
        <div className="flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <div>NGÀY XUẤT BẢN: 24 THÁNG 10, 2024</div>
          <div>THỜI GIAN ĐỌC: 8 PHÚT ĐỌC</div>
        </div>
      </div>

      <div className="aspect-video mb-12 overflow-hidden">
        <img 
          src="https://picsum.photos/seed/article-hero/1200/800" 
          alt="Article Hero" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="prose prose-lg max-w-none font-sans text-gray-700 leading-relaxed space-y-8">
        <p className="text-xl font-medium text-brand-dark italic">
          Sự trỗi dậy của các mô hình ngôn ngữ lớn không chỉ là một bước tiến về kỹ thuật; nó là một sự thay đổi cơ bản trong cách chúng ta định nghĩa về tư duy và sự sáng tạo.
        </p>
        <p>
          Trong suốt nhiều thập kỷ, chúng ta coi máy tính là những cỗ máy thực thi lệnh khô khan. Tuy nhiên, sự xuất hiện của GPT-4 và các hệ thống tương đương đã làm mờ đi ranh giới giữa thuật toán và ý thức. Những gì chúng ta đang chứng kiến hôm nay không chỉ là việc xử lý dữ liệu ở quy mô lớn, mà là một sự mô phỏng tinh vi đến mức kinh ngạc về quá trình suy luận của con người.
        </p>
        
        <h2 className="text-3xl font-serif font-bold text-brand-dark pt-8">Sự chuyển dịch của tri thức</h2>
        <p>
          Thế giới đang đứng trước một ngưỡng cửa mới. Việc tiếp cận thông tin giờ đây không còn là vấn đề tìm kiếm, mà là vấn đề đặt câu hỏi. Khả năng tổng hợp và liên kết các mảng kiến thức rời rạc của AI đã tạo ra một công cụ hỗ trợ tư duy mạnh mẽ chưa từng có. Nhưng đi kèm với đó là những câu hỏi đạo đức chưa có lời giải.
        </p>

        <div className="bg-brand-gray border-l-4 border-brand-red p-8 my-12">
          <blockquote className="text-2xl font-serif italic leading-relaxed text-brand-dark">
            "Công nghệ không thay thế con người, nhưng nó thay thế những ai không biết cách cộng tác cùng nó."
          </blockquote>
          <cite className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-4 block">— TS. LÊ QUANG, VIỆN NGHIÊN CỨU AI</cite>
        </div>

        <p>
          Tại các trung tâm nghiên cứu ở Thung lũng Silicon, trọng tâm đang dần chuyển từ việc làm cho AI "thông minh hơn" sang việc làm cho nó "an toàn hơn" và "đồng nhất với giá trị con người". Cuộc đua vũ trang về trí tuệ nhân tạo không chỉ dừng lại ở sức mạnh phần cứng, mà còn ở khả năng kiểm soát và định hướng những thực thể kỹ thuật số này.
        </p>

        <div className="aspect-video my-12 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/code/1200/800" 
            alt="Code" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <p>
          Cuối cùng, điều quan trọng nhất không phải là máy móc có thể làm được gì, mà là chúng ta sẽ chọn làm gì với những khả năng đó. Trí tuệ nhân tạo là tấm gương phản chiếu chính chúng ta—những khát vọng, nỗi sợ hãi và cả những định kiến thâm căn cố đế.
        </p>
      </div>

      <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center">
        <div className="flex gap-2">
          {['#AI', '#ECONOMY', '#FUTURE'].map(tag => (
            <span key={tag} className="bg-gray-100 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-gray-500">{tag}</span>
          ))}
        </div>
        <div className="flex gap-4">
          <Share2 size={20} className="text-gray-400 hover:text-brand-red cursor-pointer" />
          <MessageSquare size={20} className="text-gray-400 hover:text-brand-red cursor-pointer" />
        </div>
      </div>
    </div>
  </div>
);

const DashboardView = () => (
  <div className="min-h-screen bg-brand-gray flex flex-col md:flex-row">
    {/* Sidebar */}
    <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-8 flex flex-col justify-between">
      <div>
        <div className="text-xl font-serif font-bold tracking-tighter mb-2">HOÀNG XUÂN HÒA</div>
        <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-12">NGƯỜI QUẢN LÝ KỸ THUẬT SỐ</div>
        
        <nav className="space-y-4">
          {[
            { icon: <LayoutDashboard size={18} />, label: 'Trang chủ', active: true },
            { icon: <FileText size={18} />, label: 'Tin tức' },
            { icon: <Settings size={18} />, label: 'Công nghệ' },
            { icon: <User size={18} />, label: 'Thể thao' },
            { icon: <MessageSquare size={18} />, label: 'Giải trí' },
            { icon: <Mail size={18} />, label: 'Liên hệ' },
          ].map((item) => (
            <button key={item.label} className={`w-full flex items-center gap-4 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${item.active ? 'bg-brand-red text-white shadow-lg shadow-red-200' : 'text-gray-400 hover:text-brand-dark'}`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-100">
        <button className="w-full flex items-center gap-4 px-4 py-3 text-xs font-bold uppercase tracking-widest text-red-600 hover:bg-red-50 transition-all">
          <LogOut size={18} /> Đăng xuất
        </button>
      </div>
    </aside>

    {/* Main Content */}
    <main className="flex-1 p-4 md:p-12">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-serif font-bold mb-2">Bảng điều khiển</h1>
          <p className="text-sm text-gray-400">Chào mừng trở lại, người điều hành.</p>
        </div>
        <div className="flex gap-4">
          <button className="p-2 bg-white rounded-full shadow-sm border border-gray-100 relative">
            <Bell size={20} />
            <span className="absolute top-0 right-0 w-3 h-3 bg-brand-red border-2 border-white rounded-full" />
          </button>
          <div className="w-10 h-10 rounded-full bg-brand-dark text-white flex items-center justify-center font-bold">AD</div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 border-l-4 border-brand-red shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 block">TỔNG BÀI VIẾT</span>
          <div className="text-5xl font-serif font-bold mb-4">12,482</div>
          <div className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            <Plus size={12} /> 12% so với tháng trước
          </div>
        </div>
        <div className="bg-white p-8 border-l-4 border-blue-600 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2 block">LƯỢT XEM HÔM NAY</span>
          <div className="text-5xl font-serif font-bold mb-4">45.2K</div>
          <div className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            <Plus size={12} /> 5.2K hôm nay
          </div>
        </div>
        <div className="bg-brand-red p-8 text-white shadow-lg shadow-red-200 relative overflow-hidden">
          <MessageSquare size={120} className="absolute -right-8 -bottom-8 opacity-10 rotate-12" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-2 block">BÌNH LUẬN CHỜ DUYỆT</span>
          <div className="text-5xl font-serif font-bold mb-4">156</div>
          <button className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
            XEM NGAY <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Recent Posts Table */}
      <div className="bg-white shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-serif font-bold">Bài viết gần đây</h3>
          <button className="bg-brand-red text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-red-700 transition-colors">
            <Plus size={14} /> THÊM BÀI VIẾT MỚI
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              <tr>
                <th className="px-8 py-4">TIÊU ĐỀ BÀI VIẾT</th>
                <th className="px-8 py-4">TÁC GIẢ</th>
                <th className="px-8 py-4">NGÀY ĐĂNG</th>
                <th className="px-8 py-4">TRẠNG THÁI</th>
                <th className="px-8 py-4 text-right">HÀNH ĐỘNG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { title: 'Cấu trúc vi kiến trúc mới của AI Chipset 2024', author: 'Lê Huy', date: '24/05/2024', status: 'ĐÃ ĐĂNG', statusColor: 'text-emerald-600 bg-emerald-50' },
                { title: 'Tương lai của năng lượng tái tạo tại Việt Nam', author: 'Minh Anh', date: '22/05/2024', status: 'BẢN NHÁP', statusColor: 'text-gray-500 bg-gray-100' },
                { title: 'Bóng đá thế giới: Những thay đổi quan trọng', author: 'Trần Trung', date: '20/05/2024', status: 'ĐÃ ĐĂNG', statusColor: 'text-emerald-600 bg-emerald-50' },
                { title: 'Review phim: Khi sự tinh xảo lấn át nội dung', author: 'Quang Duy', date: '18/05/2024', status: 'CAO CẤP', statusColor: 'text-amber-600 bg-amber-50' },
              ].map((post, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="font-bold text-sm mb-1 group-hover:text-brand-red transition-colors">{post.title}</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-widest">CÔNG NGHỆ / PHÂN TÍCH SÂU</div>
                  </td>
                  <td className="px-8 py-6 text-sm font-medium">{post.author}</td>
                  <td className="px-8 py-6 text-sm text-gray-500">{post.date}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 text-[9px] font-bold uppercase tracking-widest rounded-full ${post.statusColor}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 text-gray-400 hover:text-brand-dark transition-colors"><Edit2 size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-red-600 transition-colors"><Trash2 size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors"><Eye size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className={`${isDarkMode ? 'dark' : ''} font-sans`}>
      <div className="min-h-screen bg-white dark:bg-brand-dark transition-colors duration-300">
        {view !== 'dashboard' && (
          <Navbar 
            currentView={view} 
            setView={setView} 
            isDarkMode={isDarkMode} 
            toggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
          />
        )}

        <main>
          <AnimatePresence mode="wait">
            {view === 'home' && (
              <motion.div 
                key="home"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
              >
                <HomeView onArticleClick={() => setView('article')} />
              </motion.div>
            )}
            {view === 'article' && (
              <motion.div 
                key="article"
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 20 }}
              >
                <ArticleView />
              </motion.div>
            )}
            {view === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="min-h-screen"
              >
                <DashboardView />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {view !== 'dashboard' && <Footer />}

        {/* Floating Action Button for Mobile Dashboard */}
        {view === 'dashboard' && (
          <button className="md:hidden fixed bottom-8 right-8 w-14 h-14 bg-brand-red text-white rounded-full shadow-2xl flex items-center justify-center z-[100]">
            <Plus size={24} />
          </button>
        )}
        
        {/* Back to Home Button for Dashboard */}
        {view === 'dashboard' && (
          <button 
            onClick={() => setView('home')}
            className="fixed bottom-8 left-8 z-[100] bg-white border border-gray-200 p-3 rounded-full shadow-xl md:hidden"
          >
            <ChevronRight size={24} className="rotate-180" />
          </button>
        )}
      </div>
    </div>
  );
}
