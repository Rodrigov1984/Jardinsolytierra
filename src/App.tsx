import { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Instagram, 
  Youtube,
  Menu, 
  X, 
  Send,
  Heart,
  Star,
  Download,
  BarChart,
  Smile,
  Users,
  Award,
  Palette,
  Music,
  BookOpen,
  Sun,
  Cloud,
  CloudSun,
  Save,
  LogOut,
  Settings,
  Plus,
  ChevronDown
} from 'lucide-react';

// 📌 PALETA DE COLORES
const COLORS = {
  yellow: '#F4B860',
  mint: '#C4F0D4',
  skyBlue: '#D9E8F5',
  lavender: '#E8D4F0',
  cream: '#FEF8E7',
  darkGrey: '#2A3F5F',
  lightGrey: '#666666',
  white: '#FFFFFF',
};

// 📌 CONTENIDO POR DEFECTO
const DEFAULT_CONTENT = {
  colores: {
    hero: "#FEF8E7",
    nosotros: "#FFFFFF",
    niveles: "#F4B860",
    galeria: "#FEF8E7",
    documentos: "#F8F9FA",
    contacto: "#FEF8E7",
    footer: "#2A3F5F"
  },
  header: {
    title: "Jardín Infantil Arcoíris",
    slogan: "Donde los sueños florecen"
  },
  logo: {
    type: "icon", // "icon" o "image"
    imageUrl: "",
    size: "medium", // "small", "medium", "large"
    borderRadius: "full", // "none", "small", "medium", "large", "full"
    bgColor: "#F4B860",
    showBg: "true",
    position: "left" // "left", "center"
  },
  hero: {
    badge: "✓ Inscripciones Abiertas 2025",
    title1: "¡Bienvenidos a nuestro",
    title2: "Jardín Infantil!",
    subtitle: "Un espacio mágico donde cada niño descubre, aprende y crece feliz rodeado de amor y cuidado profesional.",
    ctaPrimary: "Contáctanos",
    ctaPrimaryAction: "contacto",
    ctaPrimaryVisible: "true",
    ctaSecondary: "Conoce más",
    ctaSecondaryAction: "nosotros",
    ctaSecondaryVisible: "true"
  },
  stats: [
    { num: "15+", text: "Años de experiencia" },
    { num: "200+", text: "Familias felices" },
    { num: "100%", text: "Dedicación" }
  ],
  about: {
    badge: "Sobre Nosotros",
    title: "Un lugar donde los niños son lo primero",
    paragraph: "En nuestro jardín infantil, creemos que cada niño es único y especial. Nuestro equipo de educadoras certificadas trabaja con amor y dedicación para brindar una educación de calidad en un ambiente cálido y acogedor. Fomentamos el aprendizaje a través del juego, la exploración y la creatividad."
  },
  features: [
    { icon: "users", label: "Personal capacitado", visible: "true" },
    { icon: "award", label: "Instalaciones modernas", visible: "true" },
    { icon: "smile", label: "Alimentación saludable", visible: "true" },
    { icon: "book", label: "Programa educativo", visible: "true" }
  ],
  niveles: {
    badge: "Nuestros Niveles",
    title: "Salas por Edad",
    salas: [
      { title: "Sala Cuna", age: "0 a 2 años", icon: "👶", description: "Cuidado especializado para los más pequeños", visible: "true" },
      { title: "Medio Menor", age: "2 a 3 años", icon: "🧒", description: "Primeros pasos en el aprendizaje", visible: "true" },
      { title: "Medio Mayor", age: "3 a 4 años", icon: "👧", description: "Desarrollo integral y socialización", visible: "true" },
      { title: "Pre-Kinder", age: "4 a 5 años", icon: "🎒", description: "Preparación para la educación básica", visible: "true" }
    ]
  },
  galeria: {
    badge: "Galería",
    title: "Momentos Especiales",
    subtitle: "Capturamos los mejores recuerdos de nuestros pequeños",
    categorias: [
      { id: "arte", title: "Arte y Pintura", color: "#FFD166", icon: "palette", visible: "true", fotos: [] as Array<{url: string, caption: string}> },
      { id: "verde", title: "Área Verde", color: "#06D6A0", icon: "cloudsun", visible: "true", fotos: [] as Array<{url: string, caption: string}> },
      { id: "musica", title: "Música", color: "#118AB2", icon: "music", visible: "true", fotos: [] as Array<{url: string, caption: string}> },
      { id: "lectura", title: "Lectura", color: "#EF476F", icon: "book", visible: "true", fotos: [] as Array<{url: string, caption: string}> },
      { id: "teatro", title: "Teatro", color: "#F4B860", icon: "users", visible: "true", fotos: [] as Array<{url: string, caption: string}> },
      { id: "juegos", title: "Juegos", color: "#E8D4F0", icon: "smile", visible: "true", fotos: [] as Array<{url: string, caption: string}> },
      { id: "celebraciones", title: "Celebraciones", color: "#C4F0D4", icon: "award", visible: "true", fotos: [] as Array<{url: string, caption: string}> },
      { id: "ciencias", title: "Ciencias", color: "#D9E8F5", icon: "barchart", visible: "true", fotos: [] as Array<{url: string, caption: string}> }
    ]
  },
  documentos: {
    badge: "Documentos",
    title: "Documentos Oficiales",
    subtitle: "Accede a toda la información importante del jardín",
    items: [
      { title: "Reglamento Interno", desc: "Normas y políticas del jardín", tag: "Actualizado 2025", url: "", visible: "true" },
      { title: "Proyecto Educativo", desc: "Metodología y programa", tag: "Actualizado 2025", url: "", visible: "true" },
      { title: "Ficha de Inscripción", desc: "Formulario de matrícula", tag: "Descargable", url: "", visible: "true" },
      { title: "Protocolo de Salud", desc: "Medidas sanitarias", tag: "Vigente", url: "", visible: "true" },
      { title: "Calendario Escolar", desc: "Fechas importantes 2025", tag: "Año 2025", url: "", visible: "true" },
      { title: "Menú Semanal", desc: "Alimentación balanceada", tag: "Actualizado", url: "", visible: "true" }
    ]
  },
  contactInfo: {
    address: "Av. Principal 123, Ciudad",
    phone: "+56 9 1234 5678",
    whatsapp: "+56912345678",
    email: "contacto@jardin.cl",
    schedule: "Lunes a Viernes: 8:00 - 18:00",
    googleMapsUrl: "https://maps.google.com/?q=-33.4489,-70.6693",
    googleMapsEmbed: ""
  },
  footer: {
    about: "Educando con amor desde hace más de 15 años. Un lugar seguro y feliz para tus hijos.",
    enlacesRapidos: [
      { label: "Inicio", section: "inicio", visible: "true" },
      { label: "Nosotros", section: "nosotros", visible: "true" },
      { label: "Galería", section: "galeria", visible: "true" },
      { label: "Documentos", section: "documentos", visible: "true" },
      { label: "Contacto", section: "contacto", visible: "true" }
    ],
    redesSociales: {
      facebook: { url: "", visible: "true" },
      instagram: { url: "", visible: "true" },
      youtube: { url: "", visible: "true" },
      tiktok: { url: "", visible: "false" }
    },
    legal: {
      terminosUrl: "",
      terminosLabel: "Términos y Condiciones",
      privacidadUrl: "",
      privacidadLabel: "Política de Privacidad",
      copyright: "© 2025 {nombre}. Todos los derechos reservados."
    }
  }
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // 🔐 ESTADOS DE ADMINISTRACIÓN
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [activeTab, setActiveTab] = useState('general');
  const [selectedGaleriaCategory, setSelectedGaleriaCategory] = useState<string | null>(null);
  const [viewingGaleriaCategory, setViewingGaleriaCategory] = useState<string | null>(null);
  const userInputRef = useRef<HTMLInputElement>(null);

  // Cargar contenido guardado al iniciar
  useEffect(() => {
    const savedContent = localStorage.getItem('arcoiris_content');
    if (savedContent) {
      const parsed = JSON.parse(savedContent);
      // Merge profundo con valores por defecto para asegurar que todas las propiedades existan
      setContent({
        ...DEFAULT_CONTENT,
        ...parsed,
        colores: { ...DEFAULT_CONTENT.colores, ...(parsed.colores || {}) },
        header: { ...DEFAULT_CONTENT.header, ...parsed.header },
        logo: { ...DEFAULT_CONTENT.logo, ...(parsed.logo || {}) },
        hero: { ...DEFAULT_CONTENT.hero, ...parsed.hero },
        about: { ...DEFAULT_CONTENT.about, ...parsed.about },
        contactInfo: { ...DEFAULT_CONTENT.contactInfo, ...parsed.contactInfo },
        footer: { 
          ...DEFAULT_CONTENT.footer, 
          ...parsed.footer,
          enlacesRapidos: parsed.footer?.enlacesRapidos || DEFAULT_CONTENT.footer.enlacesRapidos,
          redesSociales: { ...DEFAULT_CONTENT.footer.redesSociales, ...(parsed.footer?.redesSociales || {}) },
          legal: { ...DEFAULT_CONTENT.footer.legal, ...(parsed.footer?.legal || {}) }
        },
        stats: parsed.stats || DEFAULT_CONTENT.stats,
        features: parsed.features || DEFAULT_CONTENT.features,
        niveles: {
          ...DEFAULT_CONTENT.niveles,
          ...(parsed.niveles || {}),
          salas: parsed.niveles?.salas || DEFAULT_CONTENT.niveles.salas
        },
        galeria: {
          ...DEFAULT_CONTENT.galeria,
          ...(parsed.galeria || {}),
          categorias: (parsed.galeria?.categorias || DEFAULT_CONTENT.galeria.categorias).map((cat: any, idx: number) => ({
            ...DEFAULT_CONTENT.galeria.categorias[idx],
            ...cat,
            fotos: (cat.fotos || []).map((f: any) => ({ url: f.url || '', caption: f.caption || '' }))
          }))
        },
        documentos: {
          ...DEFAULT_CONTENT.documentos,
          ...(parsed.documentos || {}),
          items: parsed.documentos?.items || DEFAULT_CONTENT.documentos.items
        }
      });
    }
    
    // Verificar sesión guardada (opcional, para mantener sesión activa)
    const session = localStorage.getItem('arcoiris_admin_session');
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Listener para Ctrl + Shift + A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setIsAdminOpen(prev => !prev);
        // Dar foco al input si se abre el panel y no está autenticado
        if (!isAuthenticated && !isAdminOpen) {
            setTimeout(() => userInputRef.current?.focus(), 100);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthenticated, isAdminOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // 🔘 Función para manejar acciones de botones
  const handleButtonAction = (action: string) => {
    switch(action) {
      case 'whatsapp':
        const whatsappNumber = content.contactInfo.phone.replace(/[^0-9]/g, '');
        window.open(`https://wa.me/${whatsappNumber}`, '_blank');
        break;
      case 'telefono':
        window.location.href = `tel:${content.contactInfo.phone}`;
        break;
      case 'email':
        window.location.href = `mailto:${content.contactInfo.email}`;
        break;
      default:
        scrollToSection(action);
    }
  };

  // 🔐 FUNCIONES DE ADMINISTRACIÓN
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Validación más flexible (ignora mayúsculas/minúsculas en usuario y espacios)
    const user = loginUser.trim().toLowerCase();
    const pass = loginPass.trim();

    if (user === 'admin' && pass === 'Admin') {
      setIsAuthenticated(true);
      localStorage.setItem('arcoiris_admin_session', 'true');
      setLoginUser('');
      setLoginPass('');
    } else {
      alert('Credenciales incorrectas.\nUsuario: Admin\nContraseña: Admin');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdminOpen(false);
    localStorage.removeItem('arcoiris_admin_session');
  };

  const handleContentChange = (section: string, key: string, value: string, index?: number) => {
    setContent(prev => {
      const newContent = { ...prev };
      // @ts-ignore - Manipulación dinámica simple para este ejemplo
      if (index !== undefined && Array.isArray(newContent[section])) {
        // @ts-ignore
        newContent[section][index][key] = value;
      } else {
        // @ts-ignore
        newContent[section][key] = value;
      }
      return newContent;
    });
  };

  const saveChanges = () => {
    localStorage.setItem('arcoiris_content', JSON.stringify(content));
    alert('Cambios guardados correctamente ✨');
    setIsAdminOpen(false);
  };

  const resetContent = () => {
    if(confirm('¿Estás seguro? Se borrarán todos los cambios personalizados.')) {
      setContent(DEFAULT_CONTENT);
      localStorage.removeItem('arcoiris_content');
    }
  };

  return (
    <div className="min-h-screen font-sans overflow-x-hidden" style={{ backgroundColor: COLORS.cream, color: COLORS.darkGrey }}>
      
      {/* 📌 ESTILOS DE ANIMACIÓN PERSONALIZADOS */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes cloud-move {
          from { transform: translateX(-100%); }
          to { transform: translateX(100vw); }
        }
        @keyframes bounce-gentle {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delay { animation: float-delay 7s ease-in-out infinite 1s; }
        .animate-wiggle:hover { animation: wiggle 0.5s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-cloud-1 { animation: cloud-move 60s linear infinite; }
        .animate-cloud-2 { animation: cloud-move 80s linear infinite; }
        .animate-cloud-3 { animation: cloud-move 100s linear infinite; }
        .animate-bounce-gentle:hover { animation: bounce-gentle 1s infinite; }
      `}</style>

      {/* 🔐 PANEL DE ADMINISTRACIÓN */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#2A3F5F] flex items-center gap-2">
                  <Settings className="w-6 h-6" /> Panel Admin
                </h2>
                <button onClick={() => setIsAdminOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                  <X size={24} />
                </button>
              </div>

              {!isAuthenticated ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-sm text-yellow-800 mb-4">
                    <p>Tip: Usa <strong>Admin</strong> / <strong>Admin</strong></p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Usuario</label>
                    <input 
                      ref={userInputRef}
                      type="text" 
                      value={loginUser}
                      onChange={e => setLoginUser(e.target.value)}
                      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#F4B860] outline-none"
                      placeholder="Admin"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Contraseña</label>
                    <input 
                      type="password" 
                      value={loginPass}
                      onChange={e => setLoginPass(e.target.value)}
                      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-[#F4B860] outline-none"
                      placeholder="Admin"
                    />
                  </div>
                  <button type="submit" className="w-full bg-[#2A3F5F] text-white py-2 rounded-lg font-bold hover:bg-[#1a283e] transition-colors">
                    Entrar
                  </button>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex gap-2 border-b border-gray-200 pb-2 overflow-x-auto">
                    {['general', 'hero', 'nosotros', 'niveles', 'galeria', 'documentos', 'contacto', 'footer', 'colores'].map(tab => (
                      <button
                        key={tab}
                        onClick={() => { setActiveTab(tab); setSelectedGaleriaCategory(null); }}
                        className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${activeTab === tab ? 'bg-[#F4B860] text-white' : 'bg-gray-100 text-gray-600'}`}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    ))}
                  </div>

                  {/* Formulario Dinámico según Tab */}
                  <div className="space-y-4">
                    {activeTab === 'general' && (
                      <>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Nombre Jardín</label>
                          <input 
                            value={content.header.title}
                            onChange={(e) => handleContentChange('header', 'title', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Eslogan</label>
                          <input 
                            value={content.header.slogan}
                            onChange={(e) => handleContentChange('header', 'slogan', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>

                        {/* Configuración del Logo */}
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs font-bold text-gray-500 mb-3 uppercase flex items-center gap-2">
                            🎨 Configuración del Logo
                          </p>
                          
                          <div className="space-y-3">
                            {/* Tipo de logo */}
                            <div>
                              <label className="block text-xs text-gray-500 mb-1">Tipo de Logo</label>
                              <select 
                                value={content.logo?.type || 'icon'}
                                onChange={(e) => handleContentChange('logo', 'type', e.target.value)}
                                className="w-full p-2 border rounded bg-white"
                              >
                                <option value="icon">☀️ Icono Sol (por defecto)</option>
                                <option value="image">🖼️ Imagen personalizada</option>
                              </select>
                            </div>

                            {/* URL de imagen (solo si tipo es image) */}
                            {content.logo?.type === 'image' && (
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">URL de la Imagen</label>
                                <input 
                                  value={content.logo?.imageUrl || ''}
                                  onChange={(e) => handleContentChange('logo', 'imageUrl', e.target.value)}
                                  className="w-full p-2 border rounded bg-white text-sm"
                                  placeholder="https://ejemplo.com/logo.png"
                                />
                                <p className="text-xs text-gray-400 mt-1">Ingresa la URL de tu logo (PNG, JPG, SVG)</p>
                              </div>
                            )}

                            {/* Tamaño */}
                            <div>
                              <label className="block text-xs text-gray-500 mb-1">Tamaño</label>
                              <select 
                                value={content.logo?.size || 'medium'}
                                onChange={(e) => handleContentChange('logo', 'size', e.target.value)}
                                className="w-full p-2 border rounded bg-white"
                              >
                                <option value="small">Pequeño (32px)</option>
                                <option value="medium">Mediano (40px)</option>
                                <option value="large">Grande (56px)</option>
                                <option value="xlarge">Extra Grande (72px)</option>
                              </select>
                            </div>

                            {/* Bordes */}
                            <div>
                              <label className="block text-xs text-gray-500 mb-1">Forma / Bordes</label>
                              <select 
                                value={content.logo?.borderRadius || 'full'}
                                onChange={(e) => handleContentChange('logo', 'borderRadius', e.target.value)}
                                className="w-full p-2 border rounded bg-white"
                              >
                                <option value="none">⬜ Sin bordes (cuadrado)</option>
                                <option value="small">⬜ Bordes pequeños</option>
                                <option value="medium">⬜ Bordes medianos</option>
                                <option value="large">⬜ Bordes grandes</option>
                                <option value="full">⚪ Circular</option>
                              </select>
                            </div>

                            {/* Mostrar fondo */}
                            <div className="flex items-center gap-3">
                              <label className="flex items-center gap-2 text-xs text-gray-600">
                                <input 
                                  type="checkbox" 
                                  checked={content.logo?.showBg !== 'false'}
                                  onChange={(e) => handleContentChange('logo', 'showBg', e.target.checked ? 'true' : 'false')}
                                  className="rounded"
                                />
                                Mostrar fondo de color
                              </label>
                            </div>

                            {/* Color de fondo */}
                            {content.logo?.showBg !== 'false' && (
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">Color de Fondo</label>
                                <div className="flex gap-2">
                                  <input 
                                    type="color" 
                                    value={content.logo?.bgColor || '#F4B860'}
                                    onChange={(e) => handleContentChange('logo', 'bgColor', e.target.value)}
                                    className="w-12 h-10 border rounded cursor-pointer"
                                  />
                                  <input 
                                    value={content.logo?.bgColor || '#F4B860'}
                                    onChange={(e) => handleContentChange('logo', 'bgColor', e.target.value)}
                                    className="flex-1 p-2 border rounded bg-white text-sm font-mono"
                                    placeholder="#F4B860"
                                  />
                                </div>
                              </div>
                            )}

                            {/* Vista previa */}
                            <div className="bg-gray-100 p-4 rounded-lg">
                              <p className="text-xs text-gray-500 mb-2">Vista previa:</p>
                              <div className="flex items-center gap-3">
                                {(() => {
                                  const sizeClasses = {
                                    small: 'w-8 h-8',
                                    medium: 'w-10 h-10',
                                    large: 'w-14 h-14',
                                    xlarge: 'w-18 h-18'
                                  };
                                  const radiusClasses = {
                                    none: 'rounded-none',
                                    small: 'rounded',
                                    medium: 'rounded-lg',
                                    large: 'rounded-xl',
                                    full: 'rounded-full'
                                  };
                                  const size = content.logo?.size || 'medium';
                                  const radius = content.logo?.borderRadius || 'full';
                                  const showBg = content.logo?.showBg !== 'false';
                                  const bgColor = content.logo?.bgColor || '#F4B860';
                                  
                                  return (
                                    <div 
                                      className={`${sizeClasses[size as keyof typeof sizeClasses]} ${radiusClasses[radius as keyof typeof radiusClasses]} flex items-center justify-center overflow-hidden`}
                                      style={{ backgroundColor: showBg ? bgColor : 'transparent' }}
                                    >
                                      {content.logo?.type === 'image' && content.logo?.imageUrl ? (
                                        <img 
                                          src={content.logo.imageUrl} 
                                          alt="Logo" 
                                          className="w-full h-full object-cover"
                                          onError={(e) => {
                                            (e.target as HTMLImageElement).style.display = 'none';
                                          }}
                                        />
                                      ) : (
                                        <Sun className="w-2/3 h-2/3 text-white fill-current" />
                                      )}
                                    </div>
                                  );
                                })()}
                                <span className="font-bold text-[#2A3F5F]">{content.header.title}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'hero' && (
                      <>
                         <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Badge / Aviso</label>
                          <input 
                            value={content.hero.badge}
                            onChange={(e) => handleContentChange('hero', 'badge', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Título Línea 1</label>
                          <input 
                            value={content.hero.title1}
                            onChange={(e) => handleContentChange('hero', 'title1', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Título Línea 2</label>
                          <input 
                            value={content.hero.title2}
                            onChange={(e) => handleContentChange('hero', 'title2', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Subtítulo</label>
                          <textarea 
                            value={content.hero.subtitle}
                            onChange={(e) => handleContentChange('hero', 'subtitle', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50 h-24"
                          />
                        </div>
                        
                        {/* Sección de Botones */}
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs font-bold text-gray-500 mb-3 uppercase flex items-center gap-2">
                            🔘 Botones de Acción
                          </p>
                          
                          {/* Botón Primario - Contáctanos */}
                          <div className="bg-[#FEF8E7] p-3 rounded-lg mb-3">
                            <p className="text-xs font-semibold text-[#F4B860] mb-2">Botón Principal</p>
                            <div className="space-y-2">
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">Texto del botón</label>
                                <input 
                                  value={content.hero.ctaPrimary}
                                  onChange={(e) => handleContentChange('hero', 'ctaPrimary', e.target.value)}
                                  className="w-full p-2 border rounded bg-white text-sm"
                                  placeholder="Ej: Contáctanos"
                                />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">Enlace / Acción</label>
                                <select 
                                  value={content.hero.ctaPrimaryAction || 'contacto'}
                                  onChange={(e) => handleContentChange('hero', 'ctaPrimaryAction', e.target.value)}
                                  className="w-full p-2 border rounded bg-white text-sm"
                                >
                                  <option value="contacto">Ir a Contacto</option>
                                  <option value="nosotros">Ir a Nosotros</option>
                                  <option value="galeria">Ir a Galería</option>
                                  <option value="documentos">Ir a Documentos</option>
                                  <option value="whatsapp">Abrir WhatsApp</option>
                                  <option value="telefono">Llamar por teléfono</option>
                                  <option value="email">Enviar correo</option>
                                </select>
                              </div>
                              <div className="flex items-center gap-2">
                                <input 
                                  type="checkbox"
                                  checked={content.hero.ctaPrimaryVisible !== 'false'}
                                  onChange={(e) => handleContentChange('hero', 'ctaPrimaryVisible', e.target.checked ? 'true' : 'false')}
                                  className="w-4 h-4 accent-[#F4B860]"
                                />
                                <label className="text-xs text-gray-600">Mostrar botón</label>
                              </div>
                            </div>
                          </div>
                          
                          {/* Botón Secundario - Conoce más */}
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-xs font-semibold text-gray-600 mb-2">Botón Secundario</p>
                            <div className="space-y-2">
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">Texto del botón</label>
                                <input 
                                  value={content.hero.ctaSecondary}
                                  onChange={(e) => handleContentChange('hero', 'ctaSecondary', e.target.value)}
                                  className="w-full p-2 border rounded bg-white text-sm"
                                  placeholder="Ej: Conoce más"
                                />
                              </div>
                              <div>
                                <label className="block text-xs text-gray-500 mb-1">Enlace / Acción</label>
                                <select 
                                  value={content.hero.ctaSecondaryAction || 'nosotros'}
                                  onChange={(e) => handleContentChange('hero', 'ctaSecondaryAction', e.target.value)}
                                  className="w-full p-2 border rounded bg-white text-sm"
                                >
                                  <option value="nosotros">Ir a Nosotros</option>
                                  <option value="contacto">Ir a Contacto</option>
                                  <option value="galeria">Ir a Galería</option>
                                  <option value="documentos">Ir a Documentos</option>
                                  <option value="whatsapp">Abrir WhatsApp</option>
                                  <option value="telefono">Llamar por teléfono</option>
                                  <option value="email">Enviar correo</option>
                                </select>
                              </div>
                              <div className="flex items-center gap-2">
                                <input 
                                  type="checkbox"
                                  checked={content.hero.ctaSecondaryVisible !== 'false'}
                                  onChange={(e) => handleContentChange('hero', 'ctaSecondaryVisible', e.target.checked ? 'true' : 'false')}
                                  className="w-4 h-4 accent-[#2A3F5F]"
                                />
                                <label className="text-xs text-gray-600">Mostrar botón</label>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'nosotros' && (
                      <>
                        {/* Encabezado de la sección */}
                        <div className="text-center py-2 mb-2">
                          <p className="text-xs font-bold text-gray-500 uppercase flex items-center justify-center gap-2">
                            📋 Sección Sobre Nosotros
                          </p>
                          <p className="text-xs text-gray-400">Edita toda la información de esta sección</p>
                        </div>

                        {/* Badge */}
                        <div className="bg-[#FFF4DE] p-3 rounded-lg">
                          <label className="block text-xs font-bold text-[#F4B860] uppercase mb-1">Badge / Etiqueta</label>
                          <input 
                            value={content.about.badge}
                            onChange={(e) => handleContentChange('about', 'badge', e.target.value)}
                            className="w-full p-2 border rounded bg-white text-sm"
                            placeholder="Ej: Sobre Nosotros"
                          />
                        </div>

                        {/* Título */}
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Título Principal</label>
                          <input 
                            value={content.about.title}
                            onChange={(e) => handleContentChange('about', 'title', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                            placeholder="Un lugar donde los niños son lo primero"
                          />
                        </div>

                        {/* Descripción */}
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Descripción</label>
                          <textarea 
                            value={content.about.paragraph}
                            onChange={(e) => handleContentChange('about', 'paragraph', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50 h-32 resize-none"
                            placeholder="Descripción del jardín..."
                          />
                        </div>

                        {/* Características / Features */}
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs font-bold text-gray-500 mb-3 uppercase flex items-center gap-2">
                            🏷️ Características (4 tarjetas)
                          </p>
                          
                          <div className="space-y-3">
                            {content.features?.map((feature, idx) => (
                              <div key={idx} className="bg-gray-50 p-3 rounded-lg border-l-4 border-[#F4B860]">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-xs font-bold text-gray-600">Característica {idx + 1}</span>
                                  <div className="flex items-center gap-2">
                                    <input 
                                      type="checkbox"
                                      checked={feature.visible !== 'false'}
                                      onChange={(e) => handleContentChange('features', 'visible', e.target.checked ? 'true' : 'false', idx)}
                                      className="w-4 h-4 accent-[#F4B860]"
                                    />
                                    <label className="text-xs text-gray-500">Visible</label>
                                  </div>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                  <div className="col-span-2">
                                    <label className="block text-xs text-gray-500 mb-1">Texto</label>
                                    <input 
                                      value={feature.label}
                                      onChange={(e) => handleContentChange('features', 'label', e.target.value, idx)}
                                      className="w-full p-2 border rounded bg-white text-sm"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs text-gray-500 mb-1">Icono</label>
                                    <select 
                                      value={feature.icon}
                                      onChange={(e) => handleContentChange('features', 'icon', e.target.value, idx)}
                                      className="w-full p-2 border rounded bg-white text-sm"
                                    >
                                      <option value="users">👥 Personas</option>
                                      <option value="award">🏆 Premio</option>
                                      <option value="smile">😊 Sonrisa</option>
                                      <option value="book">📖 Libro</option>
                                      <option value="heart">❤️ Corazón</option>
                                      <option value="star">⭐ Estrella</option>
                                      <option value="palette">🎨 Paleta</option>
                                      <option value="music">🎵 Música</option>
                                      <option value="cloudsun">☀️ Sol</option>
                                    </select>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Estadísticas */}
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs font-bold text-gray-500 mb-2 uppercase flex items-center gap-2">
                            📊 Estadísticas
                          </p>
                          {content.stats.map((stat, idx) => (
                            <div key={idx} className="flex gap-2 mb-2">
                              <input 
                                value={stat.num}
                                onChange={(e) => handleContentChange('stats', 'num', e.target.value, idx)}
                                className="w-1/3 p-2 border rounded bg-gray-50 text-center font-bold"
                                placeholder="15+"
                              />
                              <input 
                                value={stat.text}
                                onChange={(e) => handleContentChange('stats', 'text', e.target.value, idx)}
                                className="w-2/3 p-2 border rounded bg-gray-50"
                                placeholder="Años de experiencia"
                              />
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {activeTab === 'niveles' && (
                      <>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Badge</label>
                          <input 
                            value={content.niveles?.badge || ''}
                            onChange={(e) => handleContentChange('niveles', 'badge', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Título de Sección</label>
                          <input 
                            value={content.niveles?.title || ''}
                            onChange={(e) => handleContentChange('niveles', 'title', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>

                        {/* Edición de Salas */}
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs font-bold text-gray-500 mb-3 uppercase flex items-center gap-2">
                            🏫 Niveles Educativos
                          </p>
                          <div className="space-y-4">
                            {content.niveles?.salas?.map((sala, idx) => (
                              <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-lg">{sala.icon} {sala.title}</span>
                                  <label className="flex items-center gap-1 text-xs">
                                    <input 
                                      type="checkbox" 
                                      checked={sala.visible !== 'false'}
                                      onChange={(e) => {
                                        const newSalas = [...(content.niveles?.salas || [])];
                                        newSalas[idx] = { ...newSalas[idx], visible: e.target.checked ? 'true' : 'false' };
                                        setContent(prev => ({
                                          ...prev,
                                          niveles: { ...prev.niveles, salas: newSalas }
                                        }));
                                      }}
                                      className="rounded"
                                    />
                                    Visible
                                  </label>
                                </div>
                                <div className="grid grid-cols-4 gap-2">
                                  <div>
                                    <label className="block text-xs text-gray-500 mb-1">Icono</label>
                                    <input 
                                      value={sala.icon}
                                      onChange={(e) => {
                                        const newSalas = [...(content.niveles?.salas || [])];
                                        newSalas[idx] = { ...newSalas[idx], icon: e.target.value };
                                        setContent(prev => ({
                                          ...prev,
                                          niveles: { ...prev.niveles, salas: newSalas }
                                        }));
                                      }}
                                      className="w-full p-2 border rounded bg-white text-center text-xl"
                                      placeholder="👶"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs text-gray-500 mb-1">Nombre</label>
                                    <input 
                                      value={sala.title}
                                      onChange={(e) => {
                                        const newSalas = [...(content.niveles?.salas || [])];
                                        newSalas[idx] = { ...newSalas[idx], title: e.target.value };
                                        setContent(prev => ({
                                          ...prev,
                                          niveles: { ...prev.niveles, salas: newSalas }
                                        }));
                                      }}
                                      className="w-full p-2 border rounded bg-white text-sm"
                                    />
                                  </div>
                                  <div className="col-span-2">
                                    <label className="block text-xs text-gray-500 mb-1">Rango de Edad</label>
                                    <input 
                                      value={sala.age}
                                      onChange={(e) => {
                                        const newSalas = [...(content.niveles?.salas || [])];
                                        newSalas[idx] = { ...newSalas[idx], age: e.target.value };
                                        setContent(prev => ({
                                          ...prev,
                                          niveles: { ...prev.niveles, salas: newSalas }
                                        }));
                                      }}
                                      className="w-full p-2 border rounded bg-white text-sm"
                                    />
                                  </div>
                                </div>
                                <div className="mt-2">
                                  <label className="block text-xs text-gray-500 mb-1">Descripción</label>
                                  <input 
                                    value={sala.description || ''}
                                    onChange={(e) => {
                                      const newSalas = [...(content.niveles?.salas || [])];
                                      newSalas[idx] = { ...newSalas[idx], description: e.target.value };
                                      setContent(prev => ({
                                        ...prev,
                                        niveles: { ...prev.niveles, salas: newSalas }
                                      }));
                                    }}
                                    className="w-full p-2 border rounded bg-white text-sm"
                                    placeholder="Descripción del nivel..."
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'galeria' && (
                      <>
                        {!selectedGaleriaCategory ? (
                          <>
                            {/* Edición general de galería */}
                            <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase">Badge</label>
                              <input 
                                value={content.galeria?.badge || ''}
                                onChange={(e) => handleContentChange('galeria', 'badge', e.target.value)}
                                className="w-full p-2 border rounded bg-gray-50"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase">Título</label>
                              <input 
                                value={content.galeria?.title || ''}
                                onChange={(e) => handleContentChange('galeria', 'title', e.target.value)}
                                className="w-full p-2 border rounded bg-gray-50"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-gray-500 uppercase">Subtítulo</label>
                              <input 
                                value={content.galeria?.subtitle || ''}
                                onChange={(e) => handleContentChange('galeria', 'subtitle', e.target.value)}
                                className="w-full p-2 border rounded bg-gray-50"
                              />
                            </div>

                            {/* Lista de categorías */}
                            <div className="pt-4 border-t border-gray-200">
                              <p className="text-xs font-bold text-gray-500 mb-3 uppercase flex items-center gap-2">
                                📸 Categorías de Galería
                              </p>
                              <p className="text-xs text-gray-400 mb-3">Haz clic en una categoría para administrar sus fotos</p>
                              <div className="space-y-2">
                                {content.galeria?.categorias?.map((cat, idx) => (
                                  <div 
                                    key={idx} 
                                    className="bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-[#F4B860] transition-colors cursor-pointer"
                                    onClick={() => setSelectedGaleriaCategory(cat.id)}
                                  >
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-3">
                                        <div 
                                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
                                          style={{ backgroundColor: cat.color }}
                                        >
                                          {(() => {
                                            switch(cat.icon) {
                                              case 'palette': return <Palette size={20} />;
                                              case 'cloudsun': return <CloudSun size={20} />;
                                              case 'music': return <Music size={20} />;
                                              case 'book': return <BookOpen size={20} />;
                                              case 'users': return <Users size={20} />;
                                              case 'smile': return <Smile size={20} />;
                                              case 'award': return <Award size={20} />;
                                              case 'barchart': return <BarChart size={20} />;
                                              default: return <Palette size={20} />;
                                            }
                                          })()}
                                        </div>
                                        <div>
                                          <span className="font-medium text-[#2A3F5F]">{cat.title}</span>
                                          <p className="text-xs text-gray-400">{cat.fotos?.length || 0} fotos</p>
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <label className="flex items-center gap-1 text-xs" onClick={(e) => e.stopPropagation()}>
                                          <input 
                                            type="checkbox" 
                                            checked={cat.visible !== 'false'}
                                            onChange={(e) => {
                                              const newCats = [...(content.galeria?.categorias || [])];
                                              newCats[idx] = { ...newCats[idx], visible: e.target.checked ? 'true' : 'false' };
                                              setContent(prev => ({
                                                ...prev,
                                                galeria: { ...prev.galeria, categorias: newCats }
                                              }));
                                            }}
                                            className="rounded"
                                          />
                                          Visible
                                        </label>
                                        <ChevronDown size={16} className="text-gray-400 -rotate-90" />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            {/* Edición de fotos de una categoría */}
                            {(() => {
                              const catIndex = content.galeria?.categorias?.findIndex(c => c.id === selectedGaleriaCategory);
                              const cat = catIndex !== undefined && catIndex >= 0 ? content.galeria?.categorias?.[catIndex] : null;
                              
                              if (!cat) return null;

                              return (
                                <>
                                  <button
                                    onClick={() => setSelectedGaleriaCategory(null)}
                                    className="flex items-center gap-2 text-sm text-[#2A3F5F] hover:text-[#F4B860] transition-colors mb-2"
                                  >
                                    <ChevronDown size={16} className="rotate-90" /> Volver a categorías
                                  </button>

                                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                    <div className="flex items-center gap-3 mb-4">
                                      <div 
                                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                                        style={{ backgroundColor: cat.color }}
                                      >
                                        {(() => {
                                          switch(cat.icon) {
                                            case 'palette': return <Palette size={24} />;
                                            case 'cloudsun': return <CloudSun size={24} />;
                                            case 'music': return <Music size={24} />;
                                            case 'book': return <BookOpen size={24} />;
                                            case 'users': return <Users size={24} />;
                                            case 'smile': return <Smile size={24} />;
                                            case 'award': return <Award size={24} />;
                                            case 'barchart': return <BarChart size={24} />;
                                            default: return <Palette size={24} />;
                                          }
                                        })()}
                                      </div>
                                      <div>
                                        <h4 className="font-bold text-[#2A3F5F]">{cat.title}</h4>
                                        <p className="text-xs text-gray-500">{cat.fotos?.length || 0} fotos en esta categoría</p>
                                      </div>
                                    </div>

                                    {/* Editar datos de la categoría */}
                                    <div className="grid grid-cols-2 gap-2 mb-4">
                                      <div>
                                        <label className="block text-xs text-gray-500 mb-1">Nombre</label>
                                        <input 
                                          value={cat.title}
                                          onChange={(e) => {
                                            const newCats = [...(content.galeria?.categorias || [])];
                                            newCats[catIndex!] = { ...newCats[catIndex!], title: e.target.value };
                                            setContent(prev => ({
                                              ...prev,
                                              galeria: { ...prev.galeria, categorias: newCats }
                                            }));
                                          }}
                                          className="w-full p-2 border rounded bg-white text-sm"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-xs text-gray-500 mb-1">Color</label>
                                        <div className="flex gap-1">
                                          <input 
                                            type="color" 
                                            value={cat.color}
                                            onChange={(e) => {
                                              const newCats = [...(content.galeria?.categorias || [])];
                                              newCats[catIndex!] = { ...newCats[catIndex!], color: e.target.value };
                                              setContent(prev => ({
                                                ...prev,
                                                galeria: { ...prev.galeria, categorias: newCats }
                                              }));
                                            }}
                                            className="w-10 h-10 border rounded cursor-pointer"
                                          />
                                          <input 
                                            value={cat.color}
                                            onChange={(e) => {
                                              const newCats = [...(content.galeria?.categorias || [])];
                                              newCats[catIndex!] = { ...newCats[catIndex!], color: e.target.value };
                                              setContent(prev => ({
                                                ...prev,
                                                galeria: { ...prev.galeria, categorias: newCats }
                                              }));
                                            }}
                                            className="flex-1 p-2 border rounded bg-white text-sm font-mono"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <div className="mb-4">
                                      <label className="block text-xs text-gray-500 mb-1">Icono</label>
                                      <select 
                                        value={cat.icon}
                                        onChange={(e) => {
                                          const newCats = [...(content.galeria?.categorias || [])];
                                          newCats[catIndex!] = { ...newCats[catIndex!], icon: e.target.value };
                                          setContent(prev => ({
                                            ...prev,
                                            galeria: { ...prev.galeria, categorias: newCats }
                                          }));
                                        }}
                                        className="w-full p-2 border rounded bg-white text-sm"
                                      >
                                        <option value="palette">🎨 Paleta (Arte)</option>
                                        <option value="cloudsun">☀️ Sol (Exterior)</option>
                                        <option value="music">🎵 Música</option>
                                        <option value="book">📖 Libro (Lectura)</option>
                                        <option value="users">👥 Personas (Teatro)</option>
                                        <option value="smile">😊 Sonrisa (Juegos)</option>
                                        <option value="award">🏆 Premio (Celebraciones)</option>
                                        <option value="barchart">📊 Gráfico (Ciencias)</option>
                                      </select>
                                    </div>
                                  </div>

                                  {/* Lista de fotos */}
                                  <div className="pt-4 border-t border-gray-200">
                                    <div className="flex items-center justify-between mb-3">
                                      <p className="text-xs font-bold text-gray-500 uppercase">
                                        Fotos ({cat.fotos?.length || 0}/5)
                                      </p>
                                      {(cat.fotos?.length || 0) < 5 ? (
                                        <button
                                          onClick={() => {
                                            const newCats = [...(content.galeria?.categorias || [])];
                                            const fotos = newCats[catIndex!].fotos || [];
                                            newCats[catIndex!] = { 
                                              ...newCats[catIndex!], 
                                              fotos: [...fotos, { url: '', caption: '' }]
                                            };
                                            setContent(prev => ({
                                              ...prev,
                                              galeria: { ...prev.galeria, categorias: newCats }
                                            }));
                                          }}
                                          className="text-xs bg-[#F4B860] text-white px-3 py-1 rounded-full hover:bg-[#e5a94d] transition-colors flex items-center gap-1"
                                        >
                                          <Plus size={14} /> Agregar Foto
                                        </button>
                                      ) : (
                                        <span className="text-xs text-gray-400 italic">Máximo alcanzado</span>
                                      )}
                                    </div>

                                    {(!cat.fotos || cat.fotos.length === 0) ? (
                                      <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                                        <div className="text-4xl mb-2">📷</div>
                                        <p className="text-sm text-gray-500">No hay fotos en esta categoría</p>
                                        <p className="text-xs text-gray-400">Haz clic en "Agregar Foto" para empezar</p>
                                      </div>
                                    ) : (
                                      <div className="space-y-3 max-h-[300px] overflow-y-auto">
                                        {cat.fotos.map((foto, fotoIdx) => (
                                          <div key={fotoIdx} className="bg-white p-3 rounded-lg border border-gray-200 flex gap-3">
                                            {/* Preview de imagen */}
                                            <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                              {foto.url ? (
                                                <img 
                                                  src={foto.url} 
                                                  alt={foto.caption || 'Foto'} 
                                                  className="w-full h-full object-cover"
                                                  onError={(e) => {
                                                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect fill="%23f3f4f6" width="80" height="80"/><text x="50%" y="50%" fill="%239ca3af" font-size="10" text-anchor="middle" dy=".3em">Sin imagen</text></svg>';
                                                  }}
                                                />
                                              ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400 text-2xl">📷</div>
                                              )}
                                            </div>
                                            <div className="flex-1 space-y-2">
                                              <div>
                                                <label className="block text-xs text-gray-500">URL de la imagen</label>
                                                <input 
                                                  value={foto.url}
                                                  onChange={(e) => {
                                                    const newCats = [...(content.galeria?.categorias || [])];
                                                    const fotos = [...(newCats[catIndex!].fotos || [])];
                                                    fotos[fotoIdx] = { ...fotos[fotoIdx], url: e.target.value };
                                                    newCats[catIndex!] = { ...newCats[catIndex!], fotos };
                                                    setContent(prev => ({
                                                      ...prev,
                                                      galeria: { ...prev.galeria, categorias: newCats }
                                                    }));
                                                  }}
                                                  placeholder="https://ejemplo.com/imagen.jpg"
                                                  className="w-full p-1.5 border rounded text-xs bg-gray-50"
                                                />
                                              </div>
                                              <div>
                                                <label className="block text-xs text-gray-500">Descripción</label>
                                                <input 
                                                  value={foto.caption || ''}
                                                  onChange={(e) => {
                                                    const newCats = [...(content.galeria?.categorias || [])];
                                                    const fotos = [...(newCats[catIndex!].fotos || [])];
                                                    fotos[fotoIdx] = { ...fotos[fotoIdx], caption: e.target.value };
                                                    newCats[catIndex!] = { ...newCats[catIndex!], fotos };
                                                    setContent(prev => ({
                                                      ...prev,
                                                      galeria: { ...prev.galeria, categorias: newCats }
                                                    }));
                                                  }}
                                                  placeholder="Descripción de la foto..."
                                                  className="w-full p-1.5 border rounded text-xs bg-gray-50"
                                                />
                                              </div>
                                            </div>
                                            <button
                                              onClick={() => {
                                                const newCats = [...(content.galeria?.categorias || [])];
                                                const fotos = [...(newCats[catIndex!].fotos || [])];
                                                fotos.splice(fotoIdx, 1);
                                                newCats[catIndex!] = { ...newCats[catIndex!], fotos };
                                                setContent(prev => ({
                                                  ...prev,
                                                  galeria: { ...prev.galeria, categorias: newCats }
                                                }));
                                              }}
                                              className="text-red-400 hover:text-red-600 transition-colors self-start p-1"
                                              title="Eliminar foto"
                                            >
                                              <X size={18} />
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </>
                              );
                            })()}
                          </>
                        )}
                      </>
                    )}

                    {activeTab === 'documentos' && (
                      <>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Badge</label>
                          <input 
                            value={content.documentos?.badge || ''}
                            onChange={(e) => handleContentChange('documentos', 'badge', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Título</label>
                          <input 
                            value={content.documentos?.title || ''}
                            onChange={(e) => handleContentChange('documentos', 'title', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase">Subtítulo</label>
                          <input 
                            value={content.documentos?.subtitle || ''}
                            onChange={(e) => handleContentChange('documentos', 'subtitle', e.target.value)}
                            className="w-full p-2 border rounded bg-gray-50"
                          />
                        </div>

                        {/* Lista de documentos */}
                        <div className="pt-4 border-t border-gray-200">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-bold text-gray-500 uppercase flex items-center gap-2">
                              📄 Documentos ({content.documentos?.items?.length || 0})
                            </p>
                            <button
                              onClick={() => {
                                const newItems = [...(content.documentos?.items || [])];
                                newItems.push({ title: 'Nuevo Documento', desc: 'Descripción', tag: 'Nuevo', url: '', visible: 'true' });
                                setContent(prev => ({
                                  ...prev,
                                  documentos: { ...prev.documentos, items: newItems }
                                }));
                              }}
                              className="text-xs bg-[#F4B860] text-white px-3 py-1 rounded-full hover:bg-[#e5a94d] transition-colors flex items-center gap-1"
                            >
                              <Plus size={14} /> Agregar
                            </button>
                          </div>
                          
                          <div className="space-y-3 max-h-[400px] overflow-y-auto">
                            {content.documentos?.items?.map((doc, idx) => (
                              <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                  <div className="flex items-center gap-2">
                                    <BookOpen size={16} className="text-[#F4B860]" />
                                    <span className="font-medium text-sm text-[#2A3F5F]">{doc.title}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <label className="flex items-center gap-1 text-xs">
                                      <input 
                                        type="checkbox" 
                                        checked={doc.visible !== 'false'}
                                        onChange={(e) => {
                                          const newItems = [...(content.documentos?.items || [])];
                                          newItems[idx] = { ...newItems[idx], visible: e.target.checked ? 'true' : 'false' };
                                          setContent(prev => ({
                                            ...prev,
                                            documentos: { ...prev.documentos, items: newItems }
                                          }));
                                        }}
                                        className="rounded"
                                      />
                                      Visible
                                    </label>
                                    <button
                                      onClick={() => {
                                        const newItems = [...(content.documentos?.items || [])];
                                        newItems.splice(idx, 1);
                                        setContent(prev => ({
                                          ...prev,
                                          documentos: { ...prev.documentos, items: newItems }
                                        }));
                                      }}
                                      className="text-red-400 hover:text-red-600 transition-colors p-1"
                                      title="Eliminar documento"
                                    >
                                      <X size={14} />
                                    </button>
                                  </div>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-2 mb-2">
                                  <div>
                                    <label className="block text-xs text-gray-500 mb-1">Título</label>
                                    <input 
                                      value={doc.title}
                                      onChange={(e) => {
                                        const newItems = [...(content.documentos?.items || [])];
                                        newItems[idx] = { ...newItems[idx], title: e.target.value };
                                        setContent(prev => ({
                                          ...prev,
                                          documentos: { ...prev.documentos, items: newItems }
                                        }));
                                      }}
                                      className="w-full p-2 border rounded bg-white text-sm"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-xs text-gray-500 mb-1">Etiqueta</label>
                                    <input 
                                      value={doc.tag}
                                      onChange={(e) => {
                                        const newItems = [...(content.documentos?.items || [])];
                                        newItems[idx] = { ...newItems[idx], tag: e.target.value };
                                        setContent(prev => ({
                                          ...prev,
                                          documentos: { ...prev.documentos, items: newItems }
                                        }));
                                      }}
                                      className="w-full p-2 border rounded bg-white text-sm"
                                      placeholder="Ej: Actualizado 2025"
                                    />
                                  </div>
                                </div>
                                
                                <div className="mb-2">
                                  <label className="block text-xs text-gray-500 mb-1">Descripción</label>
                                  <input 
                                    value={doc.desc}
                                    onChange={(e) => {
                                      const newItems = [...(content.documentos?.items || [])];
                                      newItems[idx] = { ...newItems[idx], desc: e.target.value };
                                      setContent(prev => ({
                                        ...prev,
                                        documentos: { ...prev.documentos, items: newItems }
                                      }));
                                    }}
                                    className="w-full p-2 border rounded bg-white text-sm"
                                  />
                                </div>
                                
                                <div>
                                  <label className="block text-xs text-gray-500 mb-1">
                                    🔗 Link de Google Drive
                                  </label>
                                  <input 
                                    value={doc.url || ''}
                                    onChange={(e) => {
                                      const newItems = [...(content.documentos?.items || [])];
                                      newItems[idx] = { ...newItems[idx], url: e.target.value };
                                      setContent(prev => ({
                                        ...prev,
                                        documentos: { ...prev.documentos, items: newItems }
                                      }));
                                    }}
                                    className="w-full p-2 border rounded bg-white text-sm"
                                    placeholder="https://drive.google.com/file/d/..."
                                  />
                                  <p className="text-xs text-gray-400 mt-1">
                                    Pega el link de compartir de Google Drive
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'contacto' && (
                      <>
                        <div className="bg-green-50 p-3 rounded-lg border border-green-200 mb-2">
                          <p className="text-xs font-bold text-green-700 uppercase mb-2 flex items-center gap-2">
                            📱 WhatsApp
                          </p>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Teléfono (visible)</label>
                            <input 
                              value={content.contactInfo.phone}
                              onChange={(e) => handleContentChange('contactInfo', 'phone', e.target.value)}
                              className="w-full p-2 border rounded bg-white"
                              placeholder="+56 9 1234 5678"
                            />
                          </div>
                          <div className="mt-2">
                            <label className="block text-xs text-gray-500 mb-1">Número WhatsApp (sin espacios ni +)</label>
                            <input 
                              value={content.contactInfo.whatsapp || ''}
                              onChange={(e) => handleContentChange('contactInfo', 'whatsapp', e.target.value)}
                              className="w-full p-2 border rounded bg-white"
                              placeholder="56912345678"
                            />
                            <p className="text-xs text-gray-400 mt-1">Ej: 56912345678 (código país + número sin espacios)</p>
                          </div>
                        </div>

                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                          <p className="text-xs font-bold text-blue-700 uppercase mb-2 flex items-center gap-2">
                            ✉️ Correo Electrónico
                          </p>
                          <input 
                            value={content.contactInfo.email}
                            onChange={(e) => handleContentChange('contactInfo', 'email', e.target.value)}
                            className="w-full p-2 border rounded bg-white"
                            placeholder="contacto@jardin.cl"
                          />
                          <p className="text-xs text-gray-400 mt-1">Al hacer clic, se abrirá el cliente de correo</p>
                        </div>

                        <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                          <p className="text-xs font-bold text-purple-700 uppercase mb-2 flex items-center gap-2">
                            🕒 Horario
                          </p>
                          <input 
                            value={content.contactInfo.schedule}
                            onChange={(e) => handleContentChange('contactInfo', 'schedule', e.target.value)}
                            className="w-full p-2 border rounded bg-white"
                            placeholder="Lunes a Viernes: 8:00 - 18:00"
                          />
                        </div>

                        <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                          <p className="text-xs font-bold text-orange-700 uppercase mb-2 flex items-center gap-2">
                            📍 Ubicación
                          </p>
                          <div>
                            <label className="block text-xs text-gray-500 mb-1">Dirección (texto visible)</label>
                            <input 
                              value={content.contactInfo.address}
                              onChange={(e) => handleContentChange('contactInfo', 'address', e.target.value)}
                              className="w-full p-2 border rounded bg-white"
                              placeholder="Av. Principal 123, Ciudad"
                            />
                          </div>
                          <div className="mt-2">
                            <label className="block text-xs text-gray-500 mb-1">Link de Google Maps</label>
                            <input 
                              value={content.contactInfo.googleMapsUrl || ''}
                              onChange={(e) => handleContentChange('contactInfo', 'googleMapsUrl', e.target.value)}
                              className="w-full p-2 border rounded bg-white text-sm"
                              placeholder="https://maps.google.com/?q=..."
                            />
                            <p className="text-xs text-gray-400 mt-1">Busca tu ubicación en Google Maps, clic en "Compartir" y copia el enlace</p>
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'footer' && (
                      <>
                        {/* Descripción del Jardín */}
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                          <p className="text-xs font-bold text-gray-700 uppercase mb-2 flex items-center gap-2">
                            📝 Descripción del Jardín
                          </p>
                          <textarea 
                            value={content.footer.about}
                            onChange={(e) => handleContentChange('footer', 'about', e.target.value)}
                            className="w-full p-2 border rounded bg-white text-sm"
                            rows={3}
                            placeholder="Educando con amor desde hace más de 15 años..."
                          />
                        </div>

                        {/* Enlaces Rápidos */}
                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                          <p className="text-xs font-bold text-blue-700 uppercase mb-3 flex items-center gap-2">
                            🔗 Enlaces Rápidos
                          </p>
                          <div className="space-y-2">
                            {(content.footer.enlacesRapidos || []).map((enlace: any, idx: number) => (
                              <div key={idx} className="flex items-center gap-2 bg-white p-2 rounded border">
                                <input 
                                  type="checkbox"
                                  checked={enlace.visible === 'true'}
                                  onChange={(e) => {
                                    const updated = [...content.footer.enlacesRapidos];
                                    updated[idx] = { ...updated[idx], visible: e.target.checked ? 'true' : 'false' };
                                    setContent(prev => ({
                                      ...prev,
                                      footer: { ...prev.footer, enlacesRapidos: updated }
                                    }));
                                  }}
                                  className="w-4 h-4"
                                />
                                <input 
                                  value={enlace.label}
                                  onChange={(e) => {
                                    const updated = [...content.footer.enlacesRapidos];
                                    updated[idx] = { ...updated[idx], label: e.target.value };
                                    setContent(prev => ({
                                      ...prev,
                                      footer: { ...prev.footer, enlacesRapidos: updated }
                                    }));
                                  }}
                                  className="flex-1 p-1 border rounded text-sm"
                                  placeholder="Nombre del enlace"
                                />
                                <select
                                  value={enlace.section}
                                  onChange={(e) => {
                                    const updated = [...content.footer.enlacesRapidos];
                                    updated[idx] = { ...updated[idx], section: e.target.value };
                                    setContent(prev => ({
                                      ...prev,
                                      footer: { ...prev.footer, enlacesRapidos: updated }
                                    }));
                                  }}
                                  className="p-1 border rounded text-sm bg-white"
                                >
                                  <option value="inicio">Inicio</option>
                                  <option value="nosotros">Nosotros</option>
                                  <option value="niveles">Niveles</option>
                                  <option value="galeria">Galería</option>
                                  <option value="documentos">Documentos</option>
                                  <option value="contacto">Contacto</option>
                                </select>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Redes Sociales */}
                        <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                          <p className="text-xs font-bold text-purple-700 uppercase mb-3 flex items-center gap-2">
                            📱 Redes Sociales
                          </p>
                          <div className="space-y-3">
                            {/* Facebook */}
                            <div className="bg-white p-2 rounded border">
                              <div className="flex items-center gap-2 mb-1">
                                <input 
                                  type="checkbox"
                                  checked={content.footer.redesSociales?.facebook?.visible === 'true'}
                                  onChange={(e) => {
                                    setContent(prev => ({
                                      ...prev,
                                      footer: { 
                                        ...prev.footer, 
                                        redesSociales: { 
                                          ...prev.footer.redesSociales, 
                                          facebook: { ...prev.footer.redesSociales.facebook, visible: e.target.checked ? 'true' : 'false' }
                                        }
                                      }
                                    }));
                                  }}
                                  className="w-4 h-4"
                                />
                                <Facebook size={16} className="text-[#1877F2]" />
                                <span className="text-sm font-medium">Facebook</span>
                              </div>
                              <input 
                                value={content.footer.redesSociales?.facebook?.url || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      redesSociales: { 
                                        ...prev.footer.redesSociales, 
                                        facebook: { ...prev.footer.redesSociales.facebook, url: e.target.value }
                                      }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="https://facebook.com/tu-pagina"
                              />
                            </div>

                            {/* Instagram */}
                            <div className="bg-white p-2 rounded border">
                              <div className="flex items-center gap-2 mb-1">
                                <input 
                                  type="checkbox"
                                  checked={content.footer.redesSociales?.instagram?.visible === 'true'}
                                  onChange={(e) => {
                                    setContent(prev => ({
                                      ...prev,
                                      footer: { 
                                        ...prev.footer, 
                                        redesSociales: { 
                                          ...prev.footer.redesSociales, 
                                          instagram: { ...prev.footer.redesSociales.instagram, visible: e.target.checked ? 'true' : 'false' }
                                        }
                                      }
                                    }));
                                  }}
                                  className="w-4 h-4"
                                />
                                <Instagram size={16} className="text-[#E4405F]" />
                                <span className="text-sm font-medium">Instagram</span>
                              </div>
                              <input 
                                value={content.footer.redesSociales?.instagram?.url || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      redesSociales: { 
                                        ...prev.footer.redesSociales, 
                                        instagram: { ...prev.footer.redesSociales.instagram, url: e.target.value }
                                      }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="https://instagram.com/tu-cuenta"
                              />
                            </div>

                            {/* YouTube */}
                            <div className="bg-white p-2 rounded border">
                              <div className="flex items-center gap-2 mb-1">
                                <input 
                                  type="checkbox"
                                  checked={content.footer.redesSociales?.youtube?.visible === 'true'}
                                  onChange={(e) => {
                                    setContent(prev => ({
                                      ...prev,
                                      footer: { 
                                        ...prev.footer, 
                                        redesSociales: { 
                                          ...prev.footer.redesSociales, 
                                          youtube: { ...prev.footer.redesSociales.youtube, visible: e.target.checked ? 'true' : 'false' }
                                        }
                                      }
                                    }));
                                  }}
                                  className="w-4 h-4"
                                />
                                <Youtube size={16} className="text-[#FF0000]" />
                                <span className="text-sm font-medium">YouTube</span>
                              </div>
                              <input 
                                value={content.footer.redesSociales?.youtube?.url || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      redesSociales: { 
                                        ...prev.footer.redesSociales, 
                                        youtube: { ...prev.footer.redesSociales.youtube, url: e.target.value }
                                      }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="https://youtube.com/@tu-canal"
                              />
                            </div>

                            {/* TikTok */}
                            <div className="bg-white p-2 rounded border">
                              <div className="flex items-center gap-2 mb-1">
                                <input 
                                  type="checkbox"
                                  checked={content.footer.redesSociales?.tiktok?.visible === 'true'}
                                  onChange={(e) => {
                                    setContent(prev => ({
                                      ...prev,
                                      footer: { 
                                        ...prev.footer, 
                                        redesSociales: { 
                                          ...prev.footer.redesSociales, 
                                          tiktok: { ...prev.footer.redesSociales.tiktok, visible: e.target.checked ? 'true' : 'false' }
                                        }
                                      }
                                    }));
                                  }}
                                  className="w-4 h-4"
                                />
                                <span className="text-lg">🎵</span>
                                <span className="text-sm font-medium">TikTok</span>
                              </div>
                              <input 
                                value={content.footer.redesSociales?.tiktok?.url || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      redesSociales: { 
                                        ...prev.footer.redesSociales, 
                                        tiktok: { ...prev.footer.redesSociales.tiktok, url: e.target.value }
                                      }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="https://tiktok.com/@tu-cuenta"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Tema Legal */}
                        <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                          <p className="text-xs font-bold text-red-700 uppercase mb-3 flex items-center gap-2">
                            ⚖️ Tema Legal
                          </p>
                          <div className="space-y-3">
                            {/* Términos y Condiciones */}
                            <div className="bg-white p-2 rounded border">
                              <label className="block text-xs text-gray-500 mb-1">Términos y Condiciones</label>
                              <input 
                                value={content.footer.legal?.terminosLabel || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      legal: { ...prev.footer.legal, terminosLabel: e.target.value }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm mb-1"
                                placeholder="Texto del enlace"
                              />
                              <input 
                                value={content.footer.legal?.terminosUrl || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      legal: { ...prev.footer.legal, terminosUrl: e.target.value }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="URL (ej: enlace de Google Drive)"
                              />
                            </div>

                            {/* Política de Privacidad */}
                            <div className="bg-white p-2 rounded border">
                              <label className="block text-xs text-gray-500 mb-1">Política de Privacidad</label>
                              <input 
                                value={content.footer.legal?.privacidadLabel || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      legal: { ...prev.footer.legal, privacidadLabel: e.target.value }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm mb-1"
                                placeholder="Texto del enlace"
                              />
                              <input 
                                value={content.footer.legal?.privacidadUrl || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      legal: { ...prev.footer.legal, privacidadUrl: e.target.value }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="URL (ej: enlace de Google Drive)"
                              />
                            </div>

                            {/* Copyright */}
                            <div className="bg-white p-2 rounded border">
                              <label className="block text-xs text-gray-500 mb-1">Texto de Copyright</label>
                              <input 
                                value={content.footer.legal?.copyright || ''}
                                onChange={(e) => {
                                  setContent(prev => ({
                                    ...prev,
                                    footer: { 
                                      ...prev.footer, 
                                      legal: { ...prev.footer.legal, copyright: e.target.value }
                                    }
                                  }));
                                }}
                                className="w-full p-1 border rounded text-sm"
                                placeholder="© 2025 Nombre del Jardín. Todos los derechos reservados."
                              />
                              <p className="text-xs text-gray-400 mt-1">Usa {'{nombre}'} para insertar el nombre del jardín automáticamente</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {activeTab === 'colores' && (
                      <>
                        <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200 mb-4">
                          <p className="text-sm text-purple-700 font-medium flex items-center gap-2">
                            🎨 Personaliza los colores de fondo de cada sección
                          </p>
                          <p className="text-xs text-gray-500 mt-1">Haz clic en el selector de color para elegir un nuevo tono</p>
                        </div>

                        {/* Hero / Inicio */}
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">🏠</span>
                            <div>
                              <p className="font-medium text-sm text-gray-700">Inicio (Hero)</p>
                              <p className="text-xs text-gray-400">Sección principal con bienvenida</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="color"
                              value={content.colores?.hero || '#FEF8E7'}
                              onChange={(e) => setContent(prev => ({
                                ...prev,
                                colores: { ...prev.colores, hero: e.target.value }
                              }))}
                              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
                            />
                            <span className="text-xs text-gray-500 font-mono w-16">{content.colores?.hero || '#FEF8E7'}</span>
                          </div>
                        </div>

                        {/* Nosotros */}
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">👥</span>
                            <div>
                              <p className="font-medium text-sm text-gray-700">Nosotros</p>
                              <p className="text-xs text-gray-400">Información sobre el jardín</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="color"
                              value={content.colores?.nosotros || '#FFFFFF'}
                              onChange={(e) => setContent(prev => ({
                                ...prev,
                                colores: { ...prev.colores, nosotros: e.target.value }
                              }))}
                              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
                            />
                            <span className="text-xs text-gray-500 font-mono w-16">{content.colores?.nosotros || '#FFFFFF'}</span>
                          </div>
                        </div>

                        {/* Niveles */}
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">🎒</span>
                            <div>
                              <p className="font-medium text-sm text-gray-700">Niveles (Salas)</p>
                              <p className="text-xs text-gray-400">Tarjeta de niveles educativos</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="color"
                              value={content.colores?.niveles || '#F4B860'}
                              onChange={(e) => setContent(prev => ({
                                ...prev,
                                colores: { ...prev.colores, niveles: e.target.value }
                              }))}
                              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
                            />
                            <span className="text-xs text-gray-500 font-mono w-16">{content.colores?.niveles || '#F4B860'}</span>
                          </div>
                        </div>

                        {/* Galería */}
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">🖼️</span>
                            <div>
                              <p className="font-medium text-sm text-gray-700">Galería</p>
                              <p className="text-xs text-gray-400">Fotos y categorías</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="color"
                              value={content.colores?.galeria || '#FEF8E7'}
                              onChange={(e) => setContent(prev => ({
                                ...prev,
                                colores: { ...prev.colores, galeria: e.target.value }
                              }))}
                              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
                            />
                            <span className="text-xs text-gray-500 font-mono w-16">{content.colores?.galeria || '#FEF8E7'}</span>
                          </div>
                        </div>

                        {/* Documentos */}
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">📄</span>
                            <div>
                              <p className="font-medium text-sm text-gray-700">Documentos</p>
                              <p className="text-xs text-gray-400">Documentos oficiales</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="color"
                              value={content.colores?.documentos || '#F8F9FA'}
                              onChange={(e) => setContent(prev => ({
                                ...prev,
                                colores: { ...prev.colores, documentos: e.target.value }
                              }))}
                              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
                            />
                            <span className="text-xs text-gray-500 font-mono w-16">{content.colores?.documentos || '#F8F9FA'}</span>
                          </div>
                        </div>

                        {/* Contacto */}
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">📞</span>
                            <div>
                              <p className="font-medium text-sm text-gray-700">Contacto</p>
                              <p className="text-xs text-gray-400">Información de contacto</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="color"
                              value={content.colores?.contacto || '#FEF8E7'}
                              onChange={(e) => setContent(prev => ({
                                ...prev,
                                colores: { ...prev.colores, contacto: e.target.value }
                              }))}
                              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
                            />
                            <span className="text-xs text-gray-500 font-mono w-16">{content.colores?.contacto || '#FEF8E7'}</span>
                          </div>
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">📋</span>
                            <div>
                              <p className="font-medium text-sm text-gray-700">Pie de página (Footer)</p>
                              <p className="text-xs text-gray-400">Sección final</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <input 
                              type="color"
                              value={content.colores?.footer || '#2A3F5F'}
                              onChange={(e) => setContent(prev => ({
                                ...prev,
                                colores: { ...prev.colores, footer: e.target.value }
                              }))}
                              className="w-10 h-10 rounded-lg cursor-pointer border-2 border-gray-200"
                            />
                            <span className="text-xs text-gray-500 font-mono w-16">{content.colores?.footer || '#2A3F5F'}</span>
                          </div>
                        </div>

                        {/* Colores predefinidos */}
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg border">
                          <p className="text-xs font-bold text-gray-600 uppercase mb-2">Paleta sugerida</p>
                          <div className="flex flex-wrap gap-2">
                            {['#FEF8E7', '#F4B860', '#C4F0D4', '#D9E8F5', '#E8D4F0', '#FFFFFF', '#F8F9FA', '#2A3F5F', '#FFD166', '#06D6A0'].map(color => (
                              <div 
                                key={color}
                                className="w-8 h-8 rounded-lg border-2 border-gray-300 cursor-pointer hover:scale-110 transition-transform"
                                style={{ backgroundColor: color }}
                                title={color}
                              />
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-200 flex flex-col gap-3">
                    <button 
                      onClick={saveChanges}
                      className="w-full bg-[#F4B860] hover:bg-[#e0a855] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                    >
                      <Save size={18} /> Guardar Cambios
                    </button>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={resetContent}
                        className="w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg font-medium text-sm transition-colors"
                      >
                        Resetear
                      </button>
                      <button 
                        onClick={handleLogout}
                        className="w-1/2 bg-red-100 hover:bg-red-200 text-red-700 py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                      >
                        <LogOut size={16} /> Cerrar Sesión
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ════════ HEADER ════════ */}
      <header className="sticky top-0 z-50 shadow-sm bg-white/95 backdrop-blur-md transition-all duration-300">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('inicio')}>
            {(() => {
              const sizeClasses = {
                small: 'w-8 h-8',
                medium: 'w-10 h-10',
                large: 'w-14 h-14',
                xlarge: 'w-[72px] h-[72px]'
              };
              const radiusClasses = {
                none: 'rounded-none',
                small: 'rounded',
                medium: 'rounded-lg',
                large: 'rounded-xl',
                full: 'rounded-full'
              };
              const size = content.logo?.size || 'medium';
              const radius = content.logo?.borderRadius || 'full';
              const showBg = content.logo?.showBg !== 'false';
              const bgColor = content.logo?.bgColor || COLORS.yellow;
              const logoType = content.logo?.type || 'icon';
              const imageUrl = content.logo?.imageUrl || '';
              
              return (
                <div 
                  className={`${sizeClasses[size as keyof typeof sizeClasses]} ${radiusClasses[radius as keyof typeof radiusClasses]} flex items-center justify-center overflow-hidden transform group-hover:rotate-12 transition-transform duration-500`}
                  style={{ backgroundColor: showBg ? bgColor : 'transparent', padding: showBg ? '0.5rem' : '0' }}
                >
                  {logoType === 'image' && imageUrl ? (
                    <img 
                      src={imageUrl} 
                      alt="Logo" 
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <Sun className="w-2/3 h-2/3 text-white fill-current" />
                  )}
                </div>
              );
            })()}
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold tracking-tight text-[#2A3F5F] leading-none group-hover:text-[#F4B860] transition-colors">
                {content.header.title}
              </span>
              <span className="text-xs text-[#F4B860] font-medium tracking-wide">
                {content.header.slogan}
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 font-medium text-sm xl:text-base">
            {['Inicio', 'Nosotros', 'Galería', 'Documentos'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                className="hover:text-[#F4B860] transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#F4B860] transition-all group-hover:w-full"></span>
                <span className="absolute -top-1 right-0 opacity-0 group-hover:opacity-100 transition-opacity text-xs">✨</span>
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contacto')}
              className="px-6 py-2 rounded-full font-bold text-white transition-all hover:scale-110 shadow-md hover:shadow-lg animate-wiggle"
              style={{ backgroundColor: COLORS.yellow }}
            >
              Contacto
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 text-[#2A3F5F]" onClick={toggleMenu}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 p-4 absolute w-full shadow-lg animate-in slide-in-from-top-5 z-50">
            <div className="flex flex-col gap-4 font-medium text-center">
              {['Inicio', 'Nosotros', 'Galería', 'Documentos'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))}
                  className="py-2 hover:text-[#F4B860]"
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contacto')}
                className="px-6 py-3 rounded-full font-bold text-white w-full shadow-md"
                style={{ backgroundColor: COLORS.yellow }}
              >
                Contacto
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ════════ SECCIÓN 1: INICIO ════════ */}
      <section id="inicio" className="relative pt-20 pb-28 overflow-hidden" style={{ backgroundColor: content.colores?.hero || '#FEF8E7' }}>
        {/* Nubes de Fondo Animadas */}
        <div className="absolute top-20 left-[-200px] text-gray-200 opacity-60 animate-cloud-1 pointer-events-none z-0">
            <Cloud size={120} fill="currentColor" />
        </div>
        <div className="absolute top-40 left-[-400px] text-gray-100 opacity-50 animate-cloud-2 pointer-events-none z-0">
            <Cloud size={180} fill="currentColor" />
        </div>
        <div className="absolute top-10 left-[-150px] text-[#E8D4F0] opacity-30 animate-cloud-3 pointer-events-none z-0">
            <Cloud size={100} fill="currentColor" />
        </div>

        {/* Decoraciones Flotantes */}
        <div className="absolute top-20 left-[10%] text-5xl animate-float opacity-90 z-10 cursor-pointer hover:scale-125 transition-transform">🎈</div>
        <div className="absolute top-32 right-[15%] text-5xl animate-float-delay opacity-90 z-10 cursor-pointer hover:scale-125 transition-transform">🦋</div>
        <div className="absolute bottom-20 left-[20%] text-4xl animate-spin-slow text-[#F4B860] z-10">☀️</div>
        <div className="absolute top-40 left-[5%] text-3xl animate-pulse text-[#F4B860] z-0">✨</div>
        <div className="absolute top-24 right-[5%] text-3xl animate-pulse delay-700 text-[#F4B860] z-0">✨</div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="inline-block px-6 py-2 rounded-full text-sm font-bold bg-[#C4F0D4] text-[#2A3F5F] mb-8 shadow-sm animate-bounce">
            {content.hero.badge}
          </span>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-[#2A3F5F] mb-6 leading-tight drop-shadow-sm">
            {content.hero.title1} <br />
            <span className="relative inline-block mt-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4B860] via-[#E8D4F0] to-[#5D9CEC]">
                {content.hero.title2}
                </span>
                {/* Subrayado ondulado */}
                <svg className="absolute w-full h-3 -bottom-2 left-0 text-[#F4B860]" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#666666] max-w-2xl mx-auto mb-10 leading-relaxed whitespace-pre-wrap">
            {content.hero.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20">
            {content.hero.ctaPrimaryVisible !== 'false' && (
              <button 
                onClick={() => handleButtonAction(content.hero.ctaPrimaryAction || 'contacto')}
                className="px-8 py-4 rounded-full font-bold text-white text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all flex items-center justify-center gap-2 group"
                style={{ backgroundColor: COLORS.yellow }}
              >
                {(content.hero.ctaPrimaryAction === 'whatsapp') && <svg className="w-5 h-5 group-hover:animate-bounce" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>}
                {(content.hero.ctaPrimaryAction === 'telefono') && <Phone size={20} className="group-hover:animate-bounce" />}
                {(content.hero.ctaPrimaryAction === 'email') && <Mail size={20} className="group-hover:animate-bounce" />}
                {(!['whatsapp', 'telefono', 'email'].includes(content.hero.ctaPrimaryAction || '')) && <Phone size={20} className="group-hover:animate-bounce" />}
                {content.hero.ctaPrimary}
              </button>
            )}
            {content.hero.ctaSecondaryVisible !== 'false' && (
              <button 
                onClick={() => handleButtonAction(content.hero.ctaSecondaryAction || 'nosotros')}
                className="px-8 py-4 rounded-full font-bold text-[#2A3F5F] bg-white border-2 border-gray-100 text-lg shadow-sm hover:shadow-md transform hover:-translate-y-2 transition-all flex items-center justify-center gap-2 group"
              >
                {(content.hero.ctaSecondaryAction === 'whatsapp') && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>}
                {(content.hero.ctaSecondaryAction === 'telefono') && <Phone size={20} />}
                {(content.hero.ctaSecondaryAction === 'email') && <Mail size={20} />}
                {content.hero.ctaSecondary}
                {(!['whatsapp', 'telefono', 'email'].includes(content.hero.ctaSecondaryAction || '')) && <span className="group-hover:translate-x-1 transition-transform">→</span>}
              </button>
            )}
          </div>

          {/* Estadísticas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-20">
            {[
                { ...content.stats[0], color: COLORS.yellow },
                { ...content.stats[1], color: COLORS.mint },
                { ...content.stats[2], color: '#5D9CEC' }
            ].map((stat, i) => (
                <div key={i} className="p-6 rounded-3xl bg-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 group border-b-4" style={{ borderColor: stat.color }}>
                    <div className="text-5xl font-black mb-2 group-hover:animate-pulse" style={{ color: stat.color }}>{stat.num}</div>
                    <p className="font-semibold text-gray-500">{stat.text}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ SECCIÓN 2: NOSOTROS ════════ */}
      <section id="nosotros" className="py-20 relative" style={{ backgroundColor: content.colores?.nosotros || '#FFFFFF' }}>
        <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
            <Sun size={200} className="text-[#F4B860] animate-spin-slow" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FFF4DE] text-[#F4B860]">
              {content.about.badge}
            </span>
            <h2 className="text-4xl font-extrabold text-[#2A3F5F] mt-4 mb-6">
              {content.about.title}
            </h2>
            <p className="text-[#666666] leading-relaxed whitespace-pre-wrap">
              {content.about.paragraph}
            </p>
          </div>

          {/* Características Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
            {content.features?.map((feature, index) => {
              if (feature.visible === 'false') return null;
              
              // Función para renderizar el icono correcto
              const getFeatureIcon = (iconName: string) => {
                const iconClass = "w-12 h-12 mb-4 text-[#2A3F5F] group-hover:text-[#F4B860] transition-colors group-hover:animate-bounce";
                switch(iconName) {
                  case 'users': return <Users className={iconClass} />;
                  case 'award': return <Award className={iconClass} />;
                  case 'smile': return <Smile className={iconClass} />;
                  case 'book': return <BookOpen className={iconClass} />;
                  case 'heart': return <Heart className={iconClass} />;
                  case 'star': return <Star className={iconClass} />;
                  case 'palette': return <Palette className={iconClass} />;
                  case 'music': return <Music className={iconClass} />;
                  case 'cloudsun': return <CloudSun className={iconClass} />;
                  default: return <Users className={iconClass} />;
                }
              };

              return (
                <div key={index} className="flex flex-col items-center p-8 bg-gray-50 rounded-3xl hover:bg-[#FEF8E7] transition-all duration-300 hover:scale-105 group cursor-default shadow-sm hover:shadow-md">
                  {getFeatureIcon(feature.icon)}
                  <span className="font-bold text-[#2A3F5F] text-center">{feature.label}</span>
                </div>
              );
            })}
          </div>

          {/* Salas por Edad */}
          <div className="relative p-10 rounded-[3rem] overflow-hidden shadow-2xl">
            {/* Fondo con color editable */}
            <div className="absolute inset-0 opacity-90" style={{ backgroundColor: content.colores?.niveles || '#F4B860' }}></div>
            <div className="absolute top-0 right-0 p-8 text-6xl opacity-60 animate-float">🌈</div>
            <div className="absolute bottom-0 left-0 p-8 text-6xl opacity-40 animate-float-delay">🦄</div>
            
            {/* Título de la sección de niveles */}
            {content.niveles?.title && (
              <div className="relative z-10 text-center mb-8">
                <span className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/80 text-[#2A3F5F] shadow-sm">
                  {content.niveles?.badge || 'Nuestros Niveles'}
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#2A3F5F] mt-3">{content.niveles.title}</h3>
              </div>
            )}
            
            {(() => {
              const salasVisibles = content.niveles?.salas?.filter(sala => sala.visible !== 'false') || [];
              const count = salasVisibles.length;
              // Determinar clases de grilla basado en cantidad de elementos visibles
              const gridClass = count === 1 ? 'grid-cols-1 max-w-md mx-auto' :
                               count === 2 ? 'grid-cols-1 md:grid-cols-2 max-w-2xl mx-auto' :
                               count === 3 ? 'grid-cols-1 md:grid-cols-3 max-w-4xl mx-auto' :
                               'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
              
              return (
                <div className={`relative z-10 grid ${gridClass} gap-6`}>
                  {salasVisibles.map((sala, i) => (
                    <div key={i} className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all transform hover:-translate-y-3 hover:rotate-1 group text-center">
                      <div className="text-6xl mb-4 transform transition-transform group-hover:scale-125 inline-block">{sala.icon}</div>
                      <h3 className="font-bold text-xl text-[#2A3F5F] mb-1">{sala.title}</h3>
                      <p className="text-sm font-medium text-gray-500">{sala.age}</p>
                      {sala.description && (
                        <p className="text-xs text-gray-400 mt-2">{sala.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ════════ SECCIÓN 3: GALERÍA ════════ */}
      <section id="galeria" className="py-20 relative overflow-hidden" style={{ backgroundColor: content.colores?.galeria || '#FEF8E7' }}>
        {/* Patrón de puntos decorativo */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#F4B860 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="text-5xl mb-4 animate-bounce">🎨</div>
            <span className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white text-[#2A3F5F] shadow-sm">
              {content.galeria?.badge || 'Galería'}
            </span>
            <h2 className="text-4xl font-extrabold text-[#2A3F5F] mt-4 mb-2">{content.galeria?.title || 'Momentos Especiales'}</h2>
            <p className="text-[#666666]">{content.galeria?.subtitle || 'Capturamos los mejores recuerdos de nuestros pequeños'}</p>
          </div>

          {(() => {
            const categoriasVisibles = content.galeria?.categorias?.filter(cat => cat.visible !== 'false') || [];
            const count = categoriasVisibles.length;
            const gridClass = count <= 4 ? 'grid-cols-2 md:grid-cols-' + count : 'grid-cols-2 md:grid-cols-4';
            
            const getIcon = (iconName: string) => {
              switch(iconName) {
                case 'palette': return <Palette size={28}/>;
                case 'cloudsun': return <CloudSun size={28}/>;
                case 'music': return <Music size={28}/>;
                case 'book': return <BookOpen size={28}/>;
                case 'users': return <Users size={28}/>;
                case 'smile': return <Smile size={28}/>;
                case 'award': return <Award size={28}/>;
                case 'barchart': return <BarChart size={28}/>;
                default: return <Palette size={28}/>;
              }
            };

            return (
              <div className={`grid ${gridClass} gap-4 md:gap-8`}>
                {categoriasVisibles.map((cat, idx) => (
                  <div 
                    key={idx}
                    onClick={() => cat.fotos && cat.fotos.length > 0 && setViewingGaleriaCategory(cat.id)}
                    className="group relative aspect-square bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer border-4 border-white hover:border-[#F4B860] transform hover:-translate-y-2"
                  >
                    {/* Si la categoría tiene fotos, mostrar la primera como fondo */}
                    {cat.fotos && cat.fotos.length > 0 && cat.fotos[0].url ? (
                      <>
                        <img 
                          src={cat.fotos[0].url} 
                          alt={cat.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          referrerPolicy="no-referrer"
                          crossOrigin="anonymous"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              const fallback = document.createElement('div');
                              fallback.className = 'absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center';
                              fallback.innerHTML = '<span class="text-6xl">📷</span>';
                              parent.insertBefore(fallback, parent.firstChild);
                            }
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                        <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-center">
                          <div 
                            className="p-3 rounded-full mb-3 text-white transition-all duration-500 transform group-hover:scale-110 shadow-lg"
                            style={{ backgroundColor: cat.color }}
                          >
                            {getIcon(cat.icon)}
                          </div>
                          <h4 className="font-bold text-white text-lg drop-shadow-lg">{cat.title}</h4>
                          <p className="text-xs text-white/80">{cat.fotos.length} fotos</p>
                        </div>
                      </>
                    ) : (
                      <div className="absolute inset-0 bg-gray-50 flex flex-col items-center justify-center p-4 transition-colors group-hover:bg-white">
                        <div 
                          className="p-5 rounded-full mb-4 text-white transition-all duration-500 transform group-hover:scale-125 group-hover:rotate-12 shadow-md"
                          style={{ backgroundColor: cat.color }}
                        >
                          {getIcon(cat.icon)}
                        </div>
                        <h4 className="font-bold text-[#2A3F5F] text-center text-lg group-hover:text-[#F4B860] transition-colors">{cat.title}</h4>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* ════════ MODAL GALERÍA ════════ */}
      {viewingGaleriaCategory && (() => {
        const cat = content.galeria?.categorias?.find(c => c.id === viewingGaleriaCategory);
        if (!cat) return null;
        
        const fotosToShow = cat.fotos?.slice(0, 5) || [];
        const totalFotos = cat.fotos?.length || 0;
        
        const getIcon = (iconName: string) => {
          switch(iconName) {
            case 'palette': return <Palette size={24}/>;
            case 'cloudsun': return <CloudSun size={24}/>;
            case 'music': return <Music size={24}/>;
            case 'book': return <BookOpen size={24}/>;
            case 'users': return <Users size={24}/>;
            case 'smile': return <Smile size={24}/>;
            case 'award': return <Award size={24}/>;
            case 'barchart': return <BarChart size={24}/>;
            default: return <Palette size={24}/>;
          }
        };

        return (
          <div 
            className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setViewingGaleriaCategory(null)}
          >
            <div 
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl animate-scaleIn"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header del modal */}
              <div 
                className="p-6 text-white relative"
                style={{ backgroundColor: cat.color }}
              >
                <button 
                  onClick={() => setViewingGaleriaCategory(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/20 rounded-xl">
                    {getIcon(cat.icon)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{cat.title}</h3>
                    <p className="text-white/80 text-sm">{totalFotos} fotos en esta categoría</p>
                  </div>
                </div>
              </div>

              {/* Contenido - Fotos */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-150px)]">
                {fotosToShow.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">📷</div>
                    <p className="text-gray-500">No hay fotos en esta categoría</p>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {fotosToShow.map((foto, idx) => (
                        <div 
                          key={idx} 
                          className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all bg-gray-100"
                        >
                          <img 
                            src={foto.url} 
                            alt={foto.caption || `Foto ${idx + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            referrerPolicy="no-referrer"
                            crossOrigin="anonymous"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const fallback = target.nextElementSibling as HTMLElement;
                              if (fallback) fallback.style.display = 'flex';
                            }}
                          />
                          <div className="absolute inset-0 bg-gray-200 items-center justify-center flex-col hidden">
                            <span className="text-4xl mb-2">⚠️</span>
                            <span className="text-xs text-gray-500 text-center px-2">Imagen no disponible<br/>(URL de Facebook no compatible)</span>
                          </div>
                          {foto.caption && (
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                              <p className="text-white text-sm">{foto.caption}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    {totalFotos > 5 && (
                      <div className="text-center mt-6 pt-6 border-t border-gray-100">
                        <p className="text-gray-500 text-sm">
                          Mostrando {fotosToShow.length} de {totalFotos} fotos
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ════════ SECCIÓN 5: DOCUMENTOS ════════ */}
      <section id="documentos" className="py-20" style={{ backgroundColor: content.colores?.documentos || '#F8F9FA' }}>
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <span className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#D9E8F5] text-[#2A3F5F]">
              {content.documentos?.badge || 'Documentos'}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2A3F5F] mt-4">{content.documentos?.title || 'Documentos Oficiales'}</h2>
            <p className="text-[#666666]">{content.documentos?.subtitle || 'Accede a toda la información importante del jardín'}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.documentos?.items?.filter(doc => doc.visible !== 'false').map((doc, i) => (
              <div 
                key={i} 
                onClick={() => doc.url && window.open(doc.url, '_blank')}
                className={`bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all flex items-center justify-between group hover:-translate-y-1 ${doc.url ? 'cursor-pointer' : 'cursor-default opacity-75'}`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#FEF8E7] text-[#F4B860] rounded-xl group-hover:scale-110 group-hover:rotate-6 transition-all">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2A3F5F] text-lg group-hover:text-[#F4B860] transition-colors">{doc.title}</h4>
                    <p className="text-sm text-gray-500 mb-1">{doc.desc}</p>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-600 group-hover:bg-[#D9E8F5]">
                      {doc.tag}
                    </span>
                    {!doc.url && (
                      <span className="ml-2 text-xs text-orange-500">(Sin enlace)</span>
                    )}
                  </div>
                </div>
                <button 
                  className={`p-3 rounded-full transition-all shadow-sm transform group-hover:scale-110 ${doc.url ? 'text-gray-400 group-hover:bg-[#F4B860] group-hover:text-white group-hover:shadow-md' : 'text-gray-300'}`}
                  disabled={!doc.url}
                >
                  <Download size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ SECCIÓN 6: CONTACTO ════════ */}
      <section id="contacto" className="py-20 relative overflow-hidden" style={{ backgroundColor: content.colores?.contacto || '#FEF8E7' }}>
        {/* Decoraciones animadas */}
        <div className="absolute bottom-[-50px] left-[-50px] opacity-10 animate-spin-slow">
            <Star size={300} fill="#F4B860" className="text-[#F4B860]" />
        </div>
        
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <span className="px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F4B860] text-white">
              Contacto
            </span>
            <h2 className="text-4xl font-extrabold text-[#2A3F5F] mt-4">¿Tienes Preguntas?</h2>
            <p className="text-[#666666]">Estamos aquí para ayudarte</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Columna Izquierda: Formulario */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#F4B860] via-[#E8D4F0] to-[#D9E8F5]"></div>
              
              <h2 className="text-2xl font-bold mb-6 text-[#2A3F5F]">Envíanos un Mensaje</h2>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Mensaje enviado'); }}>
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-1 text-[#666666]">Nombre</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#F4B860] focus:bg-white focus:outline-none transition-all placeholder-gray-400 focus:shadow-lg focus:-translate-y-1" placeholder="Tu nombre" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-1 text-[#666666]">Correo Electrónico</label>
                  <input type="email" required className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#F4B860] focus:bg-white focus:outline-none transition-all placeholder-gray-400 focus:shadow-lg focus:-translate-y-1" placeholder="tu@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 ml-1 text-[#666666]">Mensaje</label>
                  <textarea required rows={4} className="w-full px-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#F4B860] focus:bg-white focus:outline-none transition-all placeholder-gray-400 resize-none focus:shadow-lg focus:-translate-y-1" placeholder="¿En qué podemos ayudarte?"></textarea>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group/btn" style={{ backgroundColor: COLORS.yellow }}>
                  <span>✉️ Enviar Mensaje</span>
                  <Send size={20} className="group-hover/btn:translate-x-2 group-hover/btn:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Columna Derecha: Tarjetas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tarjeta WhatsApp/Teléfono */}
              <div 
                onClick={() => {
                  const whatsapp = content.contactInfo.whatsapp || content.contactInfo.phone?.replace(/\s+/g, '').replace('+', '');
                  window.open(`https://wa.me/${whatsapp}`, '_blank');
                }}
                className="p-6 rounded-[2rem] shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center gap-3 transform hover:scale-105 cursor-pointer group"
                style={{ backgroundColor: COLORS.mint }}
              >
                <div className="p-4 rounded-full bg-white/60 text-green-600 mb-1 group-hover:bg-green-500 group-hover:text-white transition-colors">
                  <Phone size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-[#2A3F5F]">WhatsApp</h3>
                  <p className="text-[#2A3F5F] font-medium text-sm">{content.contactInfo.phone}</p>
                  <p className="text-xs text-green-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Clic para enviar mensaje →</p>
                </div>
              </div>

              {/* Tarjeta Email */}
              <div 
                onClick={() => window.location.href = `mailto:${content.contactInfo.email}`}
                className="p-6 rounded-[2rem] shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center gap-3 transform hover:scale-105 cursor-pointer group"
                style={{ backgroundColor: COLORS.skyBlue }}
              >
                <div className="p-4 rounded-full bg-white/60 text-blue-600 mb-1 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <Mail size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-[#2A3F5F]">Correo</h3>
                  <p className="text-[#2A3F5F] font-medium text-sm">{content.contactInfo.email}</p>
                  <p className="text-xs text-blue-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Clic para enviar email →</p>
                </div>
              </div>

              {/* Tarjeta Horario */}
              <div 
                className="p-6 rounded-[2rem] shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center gap-3 transform hover:scale-105 cursor-default"
                style={{ backgroundColor: COLORS.lavender }}
              >
                <div className="p-4 rounded-full bg-white/60 text-purple-600 mb-1">
                  <Clock size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-[#2A3F5F]">Horario</h3>
                  <p className="text-[#2A3F5F] font-medium text-sm">{content.contactInfo.schedule}</p>
                </div>
              </div>

              {/* Tarjeta Ubicación */}
              <div 
                onClick={() => {
                  const url = content.contactInfo.googleMapsUrl || `https://maps.google.com/?q=${encodeURIComponent(content.contactInfo.address)}`;
                  window.open(url, '_blank');
                }}
                className="p-6 rounded-[2rem] shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center gap-3 transform hover:scale-105 cursor-pointer group"
                style={{ backgroundColor: COLORS.cream }}
              >
                <div className="p-4 rounded-full bg-white/60 text-orange-600 mb-1 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-[#2A3F5F]">Ubicación</h3>
                  <p className="text-[#2A3F5F] font-medium text-sm">{content.contactInfo.address}</p>
                  <p className="text-xs text-orange-600 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">Clic para ver en mapa →</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ FOOTER ════════ */}
      <footer className="text-white pt-20 pb-10 relative overflow-hidden" style={{ backgroundColor: content.colores?.footer || '#2A3F5F' }}>
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#F4B860] via-[#E8D4F0] to-[#D9E8F5]"></div>
        
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Columna 1 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4 group cursor-pointer" onClick={() => scrollToSection('inicio')}>
                <div className="p-2 rounded-full transform group-hover:rotate-180 transition-transform duration-700" style={{ backgroundColor: COLORS.yellow }}>
                  <Sun className="w-5 h-5 text-white fill-current" />
                </div>
                <span className="text-xl font-bold tracking-tight group-hover:text-[#F4B860] transition-colors">{content.header.title}</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {content.footer.about}
              </p>
            </div>

            {/* Columna 2 */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-[#F4B860]">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                {(content.footer.enlacesRapidos || [])
                  .filter((enlace: any) => enlace.visible === 'true')
                  .map((enlace: any, idx: number) => (
                    <li key={idx}>
                      <button 
                        onClick={() => scrollToSection(enlace.section)} 
                        className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                      >
                        {enlace.label}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>

             {/* Columna 3 */}
             <div>
              <h4 className="font-bold text-lg mb-4 text-[#F4B860]">Síguenos</h4>
              <div className="flex gap-4">
                {content.footer.redesSociales?.facebook?.visible === 'true' && (
                  <a 
                    href={content.footer.redesSociales.facebook.url || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white/10 p-3 rounded-full hover:bg-[#1877F2] hover:text-white transition-all hover:scale-110 hover:rotate-6"
                  >
                    <Facebook size={20} />
                  </a>
                )}
                {content.footer.redesSociales?.instagram?.visible === 'true' && (
                  <a 
                    href={content.footer.redesSociales.instagram.url || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white/10 p-3 rounded-full hover:bg-[#E4405F] hover:text-white transition-all hover:scale-110 hover:rotate-6"
                  >
                    <Instagram size={20} />
                  </a>
                )}
                {content.footer.redesSociales?.youtube?.visible === 'true' && (
                  <a 
                    href={content.footer.redesSociales.youtube.url || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white/10 p-3 rounded-full hover:bg-[#FF0000] hover:text-white transition-all hover:scale-110 hover:rotate-6"
                  >
                    <Youtube size={20} />
                  </a>
                )}
                {content.footer.redesSociales?.tiktok?.visible === 'true' && (
                  <a 
                    href={content.footer.redesSociales.tiktok.url || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white/10 p-3 rounded-full hover:bg-black hover:text-white transition-all hover:scale-110 hover:rotate-6"
                  >
                    <span className="text-lg">🎵</span>
                  </a>
                )}
              </div>
            </div>

            {/* Columna 4 */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-[#F4B860]">Legal</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                {content.footer.legal?.terminosLabel && (
                  <li>
                    <a 
                      href={content.footer.legal.terminosUrl || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {content.footer.legal.terminosLabel}
                    </a>
                  </li>
                )}
                {content.footer.legal?.privacidadLabel && (
                  <li>
                    <a 
                      href={content.footer.legal.privacidadUrl || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {content.footer.legal.privacidadLabel}
                    </a>
                  </li>
                )}
                <li className="pt-4 text-xs text-gray-500">
                  {(content.footer.legal?.copyright || '© 2025 {nombre}. Todos los derechos reservados.')
                    .replace('{nombre}', content.header.title)}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
