import React, { useState } from 'react';
import { 
  Wand2, 
  Copy, 
  Check, 
  Code2, 
  Database, 
  Users, 
  Palette, 
  Settings2,
  FileJson,
  ListChecks,
  Network,
  FileText,
  Eye,
  LayoutTemplate,
  Moon,
  Sun,
  Paintbrush
} from 'lucide-react';

export default function App() {
  // State untuk form
  const [formData, setFormData] = useState({
    appName: '',
    appType: 'Aplikasi Web',
    frontend: 'React + Tailwind CSS',
    backend: 'Node.js (Express)',
    database: 'PostgreSQL',
    uiux: 'Modern, Minimalis & Profesional',
    colorTheme: 'Sesuai standar UI/UX (Blue/Neutral)',
    userScale: 'Kecil (< 100 User)',
    dataVolume: 'Menengah (Ribuan record)',
    coreFeatures: '',
    additionalInstructions: '',
    includePlan: true,
    includeFlowchart: true,
    includeReadme: true,
    includeMockup: true
  });

  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [viewMode, setViewMode] = useState('raw'); // 'raw' atau 'preview'
  const [isDarkMode, setIsDarkMode] = useState(false); // State untuk tema aplikasi

  // Handle perubahan input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  // Logika untuk merangkai prompt
  const generatePrompt = () => {
    const promptTemplate = `Tolong bertindak sebagai Senior Full-Stack Developer, UI/UX Designer, dan System Architect. Saya ingin Anda membuatkan kode dan panduan lengkap untuk aplikasi berikut:

**INFORMASI DASAR**
- Nama Aplikasi: ${formData.appName || '[Nama Aplikasi]'}
- Jenis Aplikasi: ${formData.appType}

**SKALA & KOMPLEKSITAS**
- Target Pengguna: ${formData.userScale}
- Volume Data: ${formData.dataVolume}

**STACK TEKNOLOGI YANG DIINGINKAN**
- Frontend / UI: ${formData.frontend}
- Backend / Logic: ${formData.backend}
- Database / Storage: ${formData.database}

**PANDUAN DESAIN (UI/UX)**
- Gaya Desain: ${formData.uiux}
- Skema Warna (Color Theme): ${formData.colorTheme}
- Ketentuan UI: Buat agar responsif (mobile-friendly), intuitif, memiliki penanganan error (error handling) yang baik untuk pengguna, dan gunakan struktur warna yang kontras serta mudah dibaca.

**FITUR UTAMA & ALUR KERJA (CORE FEATURES)**
${formData.coreFeatures || '- Berikan fitur standar CRUD (Create, Read, Update, Delete) dasar untuk entitas utama.'}

${formData.additionalInstructions ? `**INSTRUKSI TAMBAHAN**\n${formData.additionalInstructions}` : ''}

**OUTPUT YANG SAYA HARAPKAN DARI ANDA:**
1. **Arsitektur & Struktur Data:** Berikan skema database atau struktur objek data yang diperlukan.
2. **Kode Lengkap (Complete Code):** Berikan kode yang fungsional. Jika memungkinkan, gabungkan dalam satu file (Single-file approach) atau berikan struktur folder yang sangat jelas. Pastikan kode diberi komentar bahasa Indonesia yang detail.
3. **Logika Bisnis:** Pastikan penanganan data dalam jumlah yang disebutkan di atas dilakukan dengan efisien (contoh: gunakan paginasi jika data besar).
4. **Keamanan & Best Practices:** Terapkan standar keamanan dasar (validasi input, sanitasi).
${formData.includePlan ? '5. **Development Plan / Walkthrough:** Berikan panduan langkah-demi-langkah (step-by-step) fase pengembangan dari inisialisasi proyek hingga deployment.\n' : ''}${formData.includeFlowchart ? '6. **Flowchart & Alur Sistem:** Buatkan representasi visual dari alur kerja atau arsitektur sistem menggunakan format **Mermaid.js** agar dapat saya render menjadi diagram.\n' : ''}${formData.includeReadme ? '7. **Dokumentasi Markdown (README.md):** Buatkan dokumentasi proyek lengkap dalam format Markdown yang mencakup cara instalasi, penggunaan, dan penjelasan arsitektur.\n' : ''}${formData.includeMockup ? '8. **Mockup / Wireframe UI (Standar Enterprise & SEO):** Buatkan representasi visual tata letak antarmuka (Mockup/Wireframe) menggunakan format teks (ASCII art) atau struktur kerangka Semantic HTML/Tailwind dasar. Pastikan tata letaknya mencerminkan standar Enterprise dan mendukung kaidah SEO On-Page yang kuat.\n' : ''}
Mohon hasilkan output yang berkualitas siap pakai (production-ready) dan komprehensif.`;

    setGeneratedPrompt(promptTemplate);
    setIsCopied(false);
    setViewMode('raw'); // Reset ke mode raw setiap kali di-generate
  };

  // Fungsi Parser Markdown Sederhana untuk Preview
  const renderPreview = (text) => {
    if (!text) return { __html: '' };
    // Escaping tag HTML dasar untuk keamanan, lalu parse bold & newline
    const html = text
      .replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-emerald-300">$1</strong>')
      .replace(/\n/g, '<br />')
      .replace(/- (.*?)(<br \/>|$)/g, '<li class="ml-4 list-disc mb-1">$1</li>');
    return { __html: html };
  };

  // Fungsi untuk copy ke clipboard
  const copyToClipboard = () => {
    if (!generatedPrompt) return;

    // Fallback eksekusi copy menggunakan document.execCommand untuk mengatasi limitasi iframe
    const fallbackCopy = () => {
      const textArea = document.createElement("textarea");
      textArea.value = generatedPrompt;
      textArea.style.position = "fixed"; // Mencegah scrolling halaman
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } catch (err) {
        console.error('Gagal menyalin teks: ', err);
      }
      document.body.removeChild(textArea);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(generatedPrompt)
        .then(() => {
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 2000);
        })
        .catch((err) => {
          console.warn("Clipboard API diblokir, beralih ke fallback...", err);
          fallbackCopy();
        });
    } else {
      fallbackCopy();
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-800'} p-4 md:p-8 font-sans`}>
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="relative text-center space-y-2 mb-8 mt-4">
          
          {/* Tombol Toggle Theme */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`absolute right-0 top-0 p-2.5 rounded-full transition-all duration-300 ${isDarkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-white text-slate-600 hover:bg-slate-100 shadow-sm border border-slate-200'}`}
            title="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-full mb-4 shadow-lg">
            <Wand2 className="w-8 h-8 text-white" />
          </div>
          <h1 className={`text-3xl md:text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>App Prompt Generator AI</h1>
          <p className={`max-w-2xl mx-auto ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Rakit prompt sempurna untuk menghasilkan aplikasi lengkap (Web, AppScript, Retool, dll) dengan AI. Tentukan arsitektur, UI/UX, dan skala aplikasi Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Form Section */}
          <div className={`rounded-2xl shadow-xl border overflow-hidden transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
            <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-semibold text-white">Konfigurasi Aplikasi</h2>
            </div>
            
            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              
              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className={`font-medium flex items-center gap-2 border-b pb-2 ${isDarkMode ? 'text-slate-200 border-slate-700' : 'text-slate-900 border-slate-200'}`}>
                  <FileJson className="w-4 h-4 text-blue-500" /> Informasi Dasar
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-700'}`}>Nama Aplikasi</label>
                    <input 
                      type="text" 
                      name="appName"
                      value={formData.appName}
                      onChange={handleChange}
                      placeholder="Misal: Sistem Manajemen Inventory" 
                      className={`w-full p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-700'}`}>Jenis Aplikasi</label>
                    <select 
                      name="appType"
                      value={formData.appType}
                      onChange={handleChange}
                      className={`w-full p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                    >
                      <option>Aplikasi Web (Fullstack)</option>
                      <option>Google Apps Script (GAS)</option>
                      <option>Retool / Internal Tool Dashboard</option>
                      <option>Aplikasi Mobile</option>
                      <option>Script Python Otomatisasi</option>
                      <option>Landing Page HTML statis</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="space-y-4">
                <h3 className="font-medium text-slate-900 flex items-center gap-2 border-b pb-2">
                  <Code2 className="w-4 h-4 text-emerald-500" /> Stack Teknologi
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Frontend</label>
                    <select name="frontend" value={formData.frontend} onChange={handleChange} className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                      <option>HTML, CSS, JS Native</option>
                      <option>React + Tailwind CSS</option>
                      <option>Vue.js</option>
                      <option>Angular</option>
                      <option>Tidak Ada (Backend Only)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Backend</label>
                    <select name="backend" value={formData.backend} onChange={handleChange} className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                      <option>Python (Flask/FastAPI)</option>
                      <option>Node.js (Express)</option>
                      <option>PHP (Laravel)</option>
                      <option>Google Apps Script</option>
                      <option>Firebase / Supabase</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700">Database</label>
                    <select name="database" value={formData.database} onChange={handleChange} className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                      <option>PostgreSQL</option>
                      <option>MySQL</option>
                      <option>MongoDB</option>
                      <option>Google Sheets (GAS)</option>
                      <option>Local Storage / JSON</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Scale & Scale */}
              <div className="space-y-4">
                <h3 className="font-medium text-slate-900 flex items-center gap-2 border-b pb-2">
                  <Database className="w-4 h-4 text-purple-500" /> Skala Data & Pengguna
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-1"><Users className="w-3 h-3"/> Target Pengguna</label>
                    <select name="userScale" value={formData.userScale} onChange={handleChange} className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                      <option>Kecil (&lt; 100 User)</option>
                      <option>Menengah (100 - 5.000 User)</option>
                      <option>Skala Besar / Enterprise (&gt; 10.000 User)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-1"><Database className="w-3 h-3"/> Volume Data</label>
                    <select name="dataVolume" value={formData.dataVolume} onChange={handleChange} className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm">
                      <option>Sedikit (Ratusan record, sederhana)</option>
                      <option>Menengah (Ribuan record, relasi sedang)</option>
                      <option>Besar & Kompleks (Jutaan record, relasi rumit)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Design */}
              <div className="space-y-4">
                <h3 className={`font-medium flex items-center gap-2 border-b pb-2 ${isDarkMode ? 'text-slate-200 border-slate-700' : 'text-slate-900 border-slate-200'}`}>
                  <Palette className="w-4 h-4 text-pink-500" /> Desain UI/UX & Tema
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className={`text-sm font-medium flex items-center gap-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-700'}`}>Gaya Desain</label>
                    <select name="uiux" value={formData.uiux} onChange={handleChange} className={`w-full p-2.5 rounded-lg text-sm ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}>
                      <option>Modern, Minimalis & Profesional</option>
                      <option>Dark Mode Default bergaya Hacker/Tech</option>
                      <option>Playful, Colorful & Interaktif</option>
                      <option>Corporate, Clean, dan Rapi</option>
                      <option>Dashboard Analitik dengan banyak Chart</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className={`text-sm font-medium flex items-center gap-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-700'}`}><Paintbrush className="w-3 h-3"/> Skema Warna</label>
                    <select name="colorTheme" value={formData.colorTheme} onChange={handleChange} className={`w-full p-2.5 rounded-lg text-sm ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}>
                      <option>Sesuai standar UI/UX (Blue/Neutral)</option>
                      <option>Monokrom (Hitam, Putih, Abu-abu)</option>
                      <option>Ocean / Marine (Biru & Teal)</option>
                      <option>Nature / Eco (Hijau & Earth Tones)</option>
                      <option>Neon / Cyberpunk (Ungu Gelap, Pink, Cyan)</option>
                      <option>Warm & Cozy (Orange, Coklat, Krem)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Core Features */}
              <div className="space-y-4">
                <h3 className={`font-medium flex items-center gap-2 border-b pb-2 ${isDarkMode ? 'text-slate-200 border-slate-700' : 'text-slate-900 border-slate-200'}`}>
                  <Wand2 className="w-4 h-4 text-amber-500" /> Deskripsi Fitur Utama
                </h3>
                <div className="space-y-1">
                  <textarea 
                    name="coreFeatures"
                    value={formData.coreFeatures}
                    onChange={handleChange}
                    placeholder="Contoh: 1. Harus ada sistem login dengan role Admin dan Staff. 2. Admin bisa melihat chart penjualan bulanan. 3. Staff bisa input data stok masuk dan keluar..."
                    rows={4}
                    className={`w-full p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none text-sm ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                  ></textarea>
                </div>
              </div>

              {/* Ekstra Output (Plan & Flowchart) */}
              <div className="space-y-4">
                <h3 className={`font-medium flex items-center gap-2 border-b pb-2 ${isDarkMode ? 'text-slate-200 border-slate-700' : 'text-slate-900 border-slate-200'}`}>
                  <ListChecks className="w-4 h-4 text-indigo-500" /> Output Tambahan
                </h3>
                <div className={`flex flex-col gap-3 p-4 rounded-lg border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="includePlan"
                      checked={formData.includePlan}
                      onChange={handleChange}
                      className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                    />
                    <span className={`text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Sertakan Development Plan (Walkthrough Tahap demi Tahap)</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="includeFlowchart"
                      checked={formData.includeFlowchart}
                      onChange={handleChange}
                      className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                    />
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Sertakan Flowchart Sistem</span>
                      <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">Mermaid.js</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="includeReadme"
                      checked={formData.includeReadme}
                      onChange={handleChange}
                      className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                    />
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Sertakan Dokumentasi Lengkap</span>
                      <span className="text-xs px-2 py-0.5 bg-slate-200 text-slate-700 rounded-full">README.md</span>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="includeMockup"
                      checked={formData.includeMockup}
                      onChange={handleChange}
                      className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                    />
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Sertakan Contoh Mockup / Wireframe UI (SEO & Enterprise)</span>
                      <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full">Teks Layout</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Additional Notes */}
              <div className="space-y-1">
                <label className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-700'}`}>Instruksi Spesifik Lainnya (Opsional)</label>
                <input 
                  type="text" 
                  name="additionalInstructions"
                  value={formData.additionalInstructions}
                  onChange={handleChange}
                  placeholder="Misal: Tolong jangan gunakan Class Component di React, pastikan semua data format rupiah." 
                  className={`w-full p-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-900'}`}
                />
              </div>

            </div>
            
            {/* Generate Button Action */}
            <div className={`p-4 border-t ${isDarkMode ? 'bg-slate-800/80 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <button 
                onClick={generatePrompt}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Wand2 className="w-5 h-5" /> Generate Prompt
              </button>
            </div>
          </div>

          {/* Result Section */}
          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 flex flex-col overflow-hidden">
            <div className="bg-slate-900 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-emerald-400" />
                  <h2 className="text-lg font-semibold text-white">Hasil Prompt AI</h2>
                </div>
                
                {/* Toggle View Mode */}
                {generatedPrompt && (
                  <div className="flex bg-slate-800 rounded-lg p-1">
                    <button 
                      onClick={() => setViewMode('raw')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${viewMode === 'raw' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                    >
                      <FileText className="w-3.5 h-3.5" /> Raw Text
                    </button>
                    <button 
                      onClick={() => setViewMode('preview')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center gap-1.5 ${viewMode === 'preview' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                    >
                      <Eye className="w-3.5 h-3.5" /> Preview Markdown
                    </button>
                  </div>
                )}
              </div>
              
              <button 
                onClick={copyToClipboard}
                disabled={!generatedPrompt}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isCopied 
                    ? 'bg-emerald-500/20 text-emerald-300' 
                    : generatedPrompt 
                      ? 'bg-white/10 text-white hover:bg-white/20 cursor-pointer' 
                      : 'bg-white/5 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {isCopied ? 'Tersalin!' : 'Copy Prompt'}
              </button>
            </div>
            
            <div className="p-6 flex-grow bg-[#1e1e1e] text-slate-300 relative group">
              {generatedPrompt ? (
                viewMode === 'raw' ? (
                  <textarea 
                    readOnly
                    value={generatedPrompt}
                    className="w-full h-full min-h-[500px] bg-transparent resize-none outline-none font-mono text-sm leading-relaxed text-emerald-400 custom-scrollbar"
                  />
                ) : (
                  <div 
                    className="w-full h-full min-h-[500px] bg-transparent outline-none font-sans text-sm leading-relaxed text-slate-300 overflow-y-auto"
                    dangerouslySetInnerHTML={renderPreview(generatedPrompt)}
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4 min-h-[500px]">
                  <Wand2 className="w-12 h-12 opacity-20" />
                  <p>Isi form di samping dan klik Generate untuk melihat hasilnya.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}