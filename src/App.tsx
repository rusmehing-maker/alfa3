import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight, Mail, Send, Check } from "lucide-react";

// --- TYPES ---
type Category = "Все" | "Интерьеры" | "Экстерьеры" | "3D Модели";

interface ProjectDetails {
  software: string;
  render: string;
  timeframe: string;
  client: string;
}

interface Project {
  id: string;
  title: string;
  category: Category;
  coverImage: string;
  gallery: string[];
  description: string;
  challenge: string;
  solution: string;
  details: ProjectDetails;
}

// --- MOCK DATA (High-End Architecture/3D placeholders) ---
const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "The Nordic Pavilion",
    category: "Экстерьеры",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600607687931-cebf581d6501?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=2070&auto=format&fit=crop",
    ],
    description: "Концептуальный проект выставочного павильона в лесах Норвегии. Главной задачей было передать атмосферу холодного утреннего тумана и интеграцию бетонной структуры в дикую природу.",
    challenge: "Сложность заключалась в создании реалистичного объемного тумана (VDB) без потери детализации архитектурных форм и сохранении приемлемого времени рендера для 4K анимации.",
    solution: "Использован гибридный подход: базовая дымка отрендерена в Corona Volume Grid, а микродетализация атмосферы интегрирована на посте в Nuke. Архитектурный бетон настраивался через комплексные PBR-материалы с микро-дисплейсментом.",
    details: {
      software: "3ds Max, Nuke",
      render: "Corona Renderer 10",
      timeframe: "14 дней",
      client: "ArchVision Studio"
    }
  },
  {
    id: "p2",
    title: "Minimalist Penthouse",
    category: "Интерьеры",
    coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2070&auto=format&fit=crop",
    ],
    description: "Проект двухуровневого пентхауса в Нью-Йорке. Философия «тихой роскоши», натуральные материалы, обилие естественного света и акцент на текстурах дерева и камня.",
    challenge: "Заказчику было критически важно передать тактильность материалов — шероховатость травертина и теплоту орехового дерева, не перегружая сцену контрастным светом.",
    solution: "Сцена освещена исключительно HDRI (overcast sky). Для материалов использованы сканы Megascans с ручной доработкой glossiness-карт для создания эффекта 'живой' поверхности, реагирующей на мягкий свет.",
    details: {
      software: "3ds Max, Marvelous Designer",
      render: "FStorm",
      timeframe: "21 день",
      client: "NY Real Estate"
    }
  },
  {
    id: "p3",
    title: "Concept Car X-1",
    category: "3D Модели",
    coverImage: "https://images.unsplash.com/photo-1618365908648-e71bd5716cba?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?q=80&w=2115&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=2069&auto=format&fit=crop",
    ],
    description: "High-poly моделирование концепт-кара для рекламного ролика. Полный цикл: от драфта по скетчам до subd-моделирования класса A и настройки студийного света.",
    challenge: "Достижение идеальных бликов (G2/G3 continuity) на сложных изогнутых поверхностях кузова.",
    solution: "Моделирование велось в Alias с последующим импортом в Cinema 4D. Студийный свет настраивался по принципу классической автомобильной фотографии с использованием HDR Light Studio.",
    details: {
      software: "Alias, Cinema 4D",
      render: "Redshift",
      timeframe: "30 дней",
      client: "AutoTech Agency"
    }
  },
  {
    id: "p4",
    title: "Desert Villa",
    category: "Экстерьеры",
    coverImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1613490908677-4c7b6495cb8d?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop",
    ],
    description: "Вилла в пустыне Мохаве. Игра жестких теней, геометрии и выжженного солнцем ландшафта.",
    challenge: "Органично вписать идеальную геометрию здания в процедурно сгенерированный ландшафт пустыни с миллионами инстансов камней и кустарников.",
    solution: "Использование Forest Pack для скаттеринга растительности и камней. Ландшафт создан в Gaea. Освещение построено на жестком направленном свете (Sun+Sky) с легкой воздушной перспективой.",
    details: {
      software: "3ds Max, Gaea",
      render: "V-Ray 6",
      timeframe: "18 дней",
      client: "Private Investor"
    }
  },
  {
    id: "p5",
    title: "Brutalist Gallery",
    category: "Интерьеры",
    coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop",
    ],
    description: "Пространство современной арт-галереи в стиле брутализм. Бетон, металл и монументальность.",
    challenge: "Избежать ощущения 'грязного' рендера при использовании большого количества поверхностей из необработанного бетона.",
    solution: "Тонкая настройка AO (Ambient Occlusion) и использование высококачественных дисплейсмент-карт. Интеграция скрытого архитектурного освещения (IES) для подчеркивания текстуры стен.",
    details: {
      software: "3ds Max",
      render: "Corona Renderer",
      timeframe: "10 дней",
      client: "Art Foundation"
    }
  },
  {
    id: "p6",
    title: "Designer Furniture Set",
    category: "3D Модели",
    coverImage: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=1974&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?q=80&w=2069&auto=format&fit=crop",
    ],
    description: "Сет премиальной мебели для каталога. Фокус на макро-деталях ткани и идеальной топологии под сабдив.",
    challenge: "Реалистичная симуляция складок тяжелой ткани букле и создание бесшовной текстуры.",
    solution: "Симуляция в Marvelous Designer с экспортом в ZBrush для микродетализации швов. Материалы настроены с использованием Falloff карт для имитации ворсистости ткани под скользящим углом.",
    details: {
      software: "Blender, ZBrush",
      render: "Cycles",
      timeframe: "7 дней",
      client: "Luxury Living"
    }
  }
];

const CATEGORIES: Category[] = ["Все", "Интерьеры", "Экстерьеры", "3D Модели"];

// --- ANIMATION CONFIG ---
const EASE = [0.16, 1, 0.3, 1]; // Premium "Apple-like" cubic-bezier easing

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: EASE } }
};

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: { projectType: string; message: string; } | null;
}

function ContactModal({ isOpen, onClose, initialData }: ContactFormProps) {
  const [formData, setFormData] = useState({ name: "", email: "", projectType: "Интерьеры", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        projectType: (initialData?.projectType as Category) || "Интерьеры",
        message: initialData?.message || "",
      });
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setIsSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="contact-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/90 backdrop-blur-xl"
        >
          <motion.div
            id="contact-content"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="w-full max-w-lg bg-zinc-950 border border-zinc-900 rounded-lg p-8 relative"
          >
            <button
              id="close-contact-modal"
              onClick={onClose}
              className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-2xl font-light tracking-wide text-zinc-100 mb-2">Обсудить проект</h3>
                  <p className="text-zinc-500 text-sm font-light leading-relaxed">
                    Опишите ваши задачи, и мы свяжемся с вами в течение рабочего дня для обсуждения деталей.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2 font-medium">Ваше имя</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Александр"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2 font-medium">Email / Telegram</label>
                    <input
                      type="text"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="hello@example.com / @username"
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2 font-medium">Направление</label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-zinc-100 focus:outline-none focus:border-zinc-500 transition-colors"
                    >
                      <option>Интерьеры</option>
                      <option>Экстерьеры</option>
                      <option>3D Модели</option>
                      <option>Анимация & Другое</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2 font-medium">Детали задачи</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Площадь, количество ракурсов, сроки..."
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-zinc-100 hover:bg-white text-zinc-950 font-medium py-4 rounded text-xs tracking-widest uppercase transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  Отправить запрос <ArrowUpRight size={16} />
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-4"
              >
                <div className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center mx-auto text-zinc-200">
                  <Check size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-light tracking-wide text-zinc-100">Запрос успешно отправлен!</h3>
                  <p className="text-zinc-500 text-sm font-light mt-2 max-w-xs mx-auto">
                    Спасибо, {formData.name}. Мы уже анализируем ваше направление ({formData.projectType}) и напишем вам в ближайшее время.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="mt-6 border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-white px-6 py-2 rounded text-xs tracking-widest uppercase transition-colors"
                >
                  Закрыть оконце
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>("Все");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [contactInitialData, setContactInitialData] = useState<{ projectType: string; message: string; } | null>(null);

  const handleOpenContact = (projectType: string = "Интерьеры", message: string = "") => {
    setContactInitialData({ projectType, message });
    setIsContactOpen(true);
  };

  // Lock body scroll when modal, lightbox or contact modal is open
  useEffect(() => {
    if (selectedProject || lightboxImage || isContactOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject, lightboxImage, isContactOpen]);

  const filteredProjects = activeCategory === "Все" 
    ? PROJECTS 
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div id="app-root" className="min-h-screen bg-[#050505] text-zinc-100 font-sans selection:bg-zinc-800 selection:text-white overflow-x-hidden">
      
      {/* HEADER */}
      <header id="site-header" className="fixed top-0 left-0 right-0 z-40 bg-[#050505]/70 backdrop-blur-md border-b border-zinc-900/50">
        <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div id="header-logo" className="text-xl font-medium tracking-[0.2em] uppercase text-zinc-100">
            CGI<span className="text-zinc-600">ART</span>
          </div>

          {/* Filters */}
          <nav id="header-filters" className="hidden md:flex gap-8">
            {CATEGORIES.map((cat) => (
              <button
                id={`filter-${cat}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm tracking-widest uppercase transition-colors duration-500 ${
                  activeCategory === cat ? "text-zinc-100" : "text-zinc-600 hover:text-zinc-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>

          {/* Contacts */}
          <div id="header-contacts" className="flex items-center gap-6">
            <button 
              id="cta-telegram-btn"
              onClick={() => handleOpenContact("Интерьеры", "Привет с CGIART! Хочу обсудить проект в Telegram.")} 
              title="Написать в Telegram"
              className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300"
            >
              <Send size={18} />
            </button>
            <button 
              id="cta-email-btn"
              onClick={() => handleOpenContact("Интерьеры", "Здравствуйте! Хочу обсудить сотрудничество по визуализации.")} 
              title="Написать на Email"
              className="text-zinc-500 hover:text-zinc-100 transition-colors duration-300"
            >
              <Mail size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FILTERS BAR - extra luxury UX for phone/tablet */}
      <div id="mobile-filters-drawer" className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#050505]/80 backdrop-blur-lg border border-zinc-900/80 px-4 py-2.5 rounded-full flex gap-4 shadow-2xl">
        {CATEGORIES.map((cat) => (
          <button
            id={`mobile-filter-${cat}`}
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-[10px] tracking-wider uppercase whitespace-nowrap px-3 py-1 rounded-full transition-all duration-300 ${
              activeCategory === cat ? "bg-zinc-100 text-black font-semibold" : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* HERO SECTION */}
      <section id="hero-section" className="relative h-screen flex flex-col justify-center px-6 max-w-[1600px] mx-auto pt-20">
        <motion.div 
          initial="initial"
          animate="animate"
          variants={{
            animate: { transition: { staggerChildren: 0.1 } }
          }}
          className="max-w-5xl"
        >
          <motion.h1 id="hero-title" variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.1] mb-8">
            Визуализирую архитектуру, <br className="hidden md:block" />
            <span className="text-zinc-600">которая продает.</span>
          </motion.h1>
          
          <motion.p id="hero-description" variants={fadeUp} className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-12 tracking-wide font-light leading-relaxed">
            Создаю фотореалистичные 3D-рендеры и анимацию для девелоперов, архитекторов и брендов. Тихая роскошь в каждом пикселе.
          </motion.p>

          <div id="hero-actions" className="flex flex-wrap gap-4">
            <motion.button 
              id="hero-discuss-button"
              variants={fadeUp}
              onClick={() => handleOpenContact("Интерьеры", "Привет! Хочу обсудить визуализацию нового объекта.")}
              className="group flex items-center gap-4 bg-zinc-100 text-black px-8 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white transition-colors duration-500"
            >
              Обсудить проект
              <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-500" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* PORTFOLIO GRID */}
      <section id="portfolio-section" className="px-2 pb-32">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px] bg-zinc-900"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                id={`project-card-${project.id}`}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: EASE }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative aspect-[4/5] overflow-hidden bg-[#050505] cursor-pointer"
              >
                <img 
                  id={`project-img-${project.id}`}
                  src={project.coverImage} 
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[700ms] ease-out opacity-80 group-hover:opacity-100"
                />
                
                {/* Hover Overlay */}
                <div id={`project-overlay-${project.id}`} className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs tracking-[0.2em] text-zinc-400 uppercase mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-light tracking-wide text-zinc-100">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer id="site-footer" className="border-t border-zinc-900 py-12 px-6 text-center text-zinc-600 text-sm tracking-widest uppercase">
        © {new Date().getFullYear()} CGI Art Studio. All rights reserved.
      </footer>

      {/* CONTACT FORM MODAL */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} initialData={contactInitialData} />

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            id="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 backdrop-blur-xl overflow-y-auto"
          >
            <div id="project-modal-container" className="min-h-screen w-full flex flex-col">
              
              {/* Modal Header */}
              <div id="project-modal-header" className="sticky top-0 z-10 flex justify-end p-6 mix-blend-difference">
                <button 
                  id="close-project-modal"
                  onClick={() => setSelectedProject(null)}
                  className="text-zinc-100 hover:text-white transition-colors p-2 bg-black/20 rounded-full backdrop-blur-md"
                >
                  <X size={24} />
                </button>
              </div>

              <div id="project-modal-body" className="max-w-[1400px] w-full mx-auto px-6 pb-32 -mt-20">
                {/* Hero Image */}
                <motion.div 
                  id="project-modal-hero-wrapper"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
                  className="w-full aspect-video md:aspect-[21/9] overflow-hidden bg-zinc-900 mb-16 rounded-sm"
                >
                  <img 
                    id="project-modal-hero-img"
                    src={selectedProject.coverImage} 
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Info Section */}
                <div id="project-modal-info-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-24">
                  
                  {/* Left Column: Description */}
                  <div className="lg:col-span-2 space-y-12">
                    <div>
                      <h2 id="project-modal-title" className="text-4xl md:text-5xl font-light tracking-wide mb-4">{selectedProject.title}</h2>
                      <p id="project-modal-category" className="text-zinc-500 tracking-[0.2em] uppercase text-sm">{selectedProject.category}</p>
                    </div>

                    <div className="space-y-8">
                      <section id="project-section-about">
                        <h4 className="text-zinc-100 font-medium tracking-widest uppercase text-sm mb-4">О проекте</h4>
                        <p className="text-zinc-400 font-light leading-relaxed text-lg">{selectedProject.description}</p>
                      </section>
                      
                      <section id="project-section-challenge">
                        <h4 className="text-zinc-100 font-medium tracking-widest uppercase text-sm mb-4">Задача</h4>
                        <p className="text-zinc-400 font-light leading-relaxed text-lg">{selectedProject.challenge}</p>
                      </section>

                      <section id="project-section-solution">
                        <h4 className="text-zinc-100 font-medium tracking-widest uppercase text-sm mb-4">Решение</h4>
                        <p className="text-zinc-400 font-light leading-relaxed text-lg">{selectedProject.solution}</p>
                      </section>
                    </div>
                  </div>

                  {/* Right Column: Tech Specs */}
                  <div id="project-modal-specs-col" className="lg:col-span-1">
                    <div className="bg-zinc-900/30 p-8 rounded border border-zinc-800/50">
                      <h4 className="text-zinc-100 font-medium tracking-widest uppercase text-sm mb-8">Технические данные</h4>
                      
                      <div className="space-y-4">
                        <div className="flex justify-between items-center py-4 border-b border-zinc-800/50">
                          <span className="text-zinc-500 text-sm tracking-wide text-left">Софт</span>
                          <span className="text-zinc-200 text-sm font-light text-right">{selectedProject.details.software}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-zinc-800/50">
                          <span className="text-zinc-500 text-sm tracking-wide text-left">Рендер</span>
                          <span className="text-zinc-200 text-sm font-light text-right">{selectedProject.details.render}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-zinc-800/50">
                          <span className="text-zinc-500 text-sm tracking-wide text-left">Сроки</span>
                          <span className="text-zinc-200 text-sm font-light text-right">{selectedProject.details.timeframe}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-zinc-800/50">
                          <span className="text-zinc-500 text-sm tracking-wide text-left">Клиент</span>
                          <span className="text-zinc-200 text-sm font-light text-right">{selectedProject.details.client}</span>
                        </div>
                      </div>

                      {/* Discuss same category button inside modal */}
                      <button
                        id="modal-specs-cta-btn"
                        onClick={() => {
                          const categoryName = selectedProject.category === "Все" ? "Интерьеры" : selectedProject.category;
                          handleOpenContact(categoryName, `Заинтересовал проект: "${selectedProject.title}"`);
                          setSelectedProject(null);
                        }}
                        className="w-full mt-8 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 py-3 rounded text-xs tracking-widest uppercase transition-colors flex items-center justify-center gap-2"
                      >
                        Хочу похожий проект <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Gallery */}
                <div id="project-modal-gallery-section" className="space-y-8">
                  <h4 className="text-zinc-100 font-medium tracking-widest uppercase text-sm mb-8 text-center">Дополнительные ракурсы</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProject.gallery.map((img, idx) => (
                      <motion.div 
                        id={`gallery-item-${idx}`}
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: idx * 0.1, ease: EASE }}
                        onClick={() => setLightboxImage(img)}
                        className="group overflow-hidden bg-zinc-900 aspect-video cursor-zoom-in rounded-sm"
                      >
                        <img 
                          id={`gallery-img-${idx}`}
                          src={img} 
                          alt={`${selectedProject.title} shot ${idx + 1}`}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transform scale-100 group-hover:scale-[1.02] transition-all duration-700 ease-out"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            id="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-black flex items-center justify-center cursor-zoom-out"
            onClick={() => setLightboxImage(null)}
          >
            <button 
              id="close-lightbox"
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
            >
              <X size={32} strokeWidth={1} />
            </button>
            <motion.img 
              id="lightbox-img"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              src={lightboxImage} 
              alt="Fullscreen view"
              className="max-w-full max-h-screen object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

