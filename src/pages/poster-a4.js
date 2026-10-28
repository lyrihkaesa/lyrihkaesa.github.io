import React, { useState, useRef, useEffect, useMemo } from 'react'
import Head from '@docusaurus/Head'
import {
  Printer,
  Download,
  Upload,
  RefreshCw,
  ZoomIn,
  ZoomOut,
  Shield,
  Ban,
  Camera,
  CheckCircle2,
  Palette,
  Type,
  Image as ImageIcon
} from 'lucide-react'

// ─── DEFAULT CONFIGS ───────────────────────────────────────────────────────────
const DEFAULT_CCTV_CONFIG = {
  presetType: 'cctv',
  orientation: 'portrait', // portrait | landscape
  
  // Outer Border & Margins (Sesuai Foto Rambu Fisik)
  outerBorderWidth: 10, // mm
  innerMargin: 3, // mm
  headerHeightPercent: 24, // % dari tinggi poster

  // Header Colors & Background
  headerBg: '#0F172A', // Hitam / Dark Navy
  headerTextColor: '#FFFFFF',

  // Line 1: AREA INI DIAWASI
  line1Text: 'AREA INI DIAWASI',
  line1FontSize: 36, // pt
  line1FontWeight: '900',
  line1LetterSpacing: 1.5, // px

  // Line 2: CCTV
  line2Text: 'CCTV',
  line2FontSize: 72, // pt
  line2FontWeight: '900',
  line2LetterSpacing: 3, // px

  // Body Field (Kuning Cerah Sesuai Foto)
  bodyBg: '#FACC15', // Kuning Safety Standar Rambu Fisik
  bodyTextColor: '#0F172A',

  // Visual Center: Gambar CCTV
  visualSource: 'svg-cctv-photo', // 'svg-cctv-photo' | 'custom'
  visualSize: 260, // px
  visualColor: '#0F172A',
  customVisualUrl: '',

  // Footer: [LOGO] + NAMA ORGANISASI
  showFooter: true,
  logoSource: 'default-circle-seal', // 'default-circle-seal' | 'custom' | 'none'
  customLogoUrl: '',
  logoSize: 55, // px
  orgName: 'YAYASAN AMANAH INSAN BERKARYA',
  orgFontSize: 16, // pt
  orgFontWeight: '900',
  orgLetterSpacing: 0.5 // px
}

const DEFAULT_SMOKING_CONFIG = {
  presetType: 'smoking',
  orientation: 'landscape', // portrait | landscape
  
  outerBorderWidth: 10,
  innerMargin: 3,
  headerHeightPercent: 24,

  headerBg: '#DC2626', // Merah K3 Larangan
  headerTextColor: '#FFFFFF',

  line1Text: 'PERINGATAN KAWASAN BEBAS ASAP ROKOK',
  line1FontSize: 24,
  line1FontWeight: '900',
  line1LetterSpacing: 2,

  line2Text: 'DILARANG MEROKOK',
  line2FontSize: 64,
  line2FontWeight: '900',
  line2LetterSpacing: 2,

  bodyBg: '#FFFFFF', // Putih Bersih
  bodyTextColor: '#0F172A',

  visualSource: 'svg-no-smoking',
  visualSize: 240,
  visualColor: '#DC2626',
  customVisualUrl: '',

  showFooter: true,
  logoSource: 'default-k3',
  customLogoUrl: '',
  logoSize: 50,
  orgName: 'KAWASAN TERTIB K3 & KESEHATAN LINGKUNGAN',
  orgFontSize: 15,
  orgFontWeight: '900',
  orgLetterSpacing: 0.5
}

// ─── EXACT CCTV VECTOR (PERSIS SEPERTI FOTO PENGGUNA) ─────────────────────────
function CctvPhotoVector({ color = '#0F172A', size = 260 }) {
  return (
    <svg
      width={size}
      height={size * 0.9}
      viewBox="0 0 520 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', margin: '0 auto', maxWidth: '100%', height: 'auto' }}
    >
      {/* ─── WALL MOUNTING BRACKET BASE PLATE (KANAN) ─── */}
      {/* Base Plate on Wall */}
      <polygon
        points="375,285 450,295 442,415 365,395"
        fill={color}
      />
      {/* 4 Screw Holes on Mount Plate */}
      <circle cx="390" cy="312" r="5.5" fill="#FFFFFF" />
      <circle cx="433" cy="318" r="5.5" fill="#FFFFFF" />
      <circle cx="383" cy="375" r="5.5" fill="#FFFFFF" />
      <circle cx="425" cy="385" r="5.5" fill="#FFFFFF" />

      {/* ─── BRACKET HORIZONTAL ARM ─── */}
      <polygon
        points="368,360 295,385 295,410 368,382"
        fill={color}
      />
      {/* Arm Highlight Rim */}
      <line x1="368" y1="360" x2="295" y2="385" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* ─── VERTICAL POST / JOINT ─── */}
      <polygon
        points="292,305 342,300 342,380 292,388"
        fill={color}
      />
      {/* Swivel Articulation Joint Knuckle */}
      <circle cx="316" cy="305" r="28" fill={color} />
      <circle cx="316" cy="305" r="14" fill="#FFFFFF" />
      <circle cx="316" cy="305" r="7" fill={color} />

      {/* ─── LOOPED CABLE / WIRE (DARI BELAKANG KAMERA KE BRACKET) ─── */}
      {/* Black Outer Wire */}
      <path
        d="M 370 240 C 340 280 340 330 380 340 C 410 345 425 320 410 295 C 395 270 360 280 355 315 L 365 365"
        stroke={color}
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      {/* White Inner Wire Highlight */}
      <path
        d="M 370 240 C 340 280 340 330 380 340 C 410 345 425 320 410 295 C 395 270 360 280 355 315 L 365 365"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* ─── CAMERA SUN VISOR / TOP HOOD (CANOPY) ─── */}
      {/* Top Roof Surface of Visor */}
      <path
        d="M 85 190 L 235 195 L 435 215 C 445 216 450 225 448 238 L 440 265 L 265 255 L 145 250 L 85 190 Z"
        fill={color}
      />
      {/* Left Front Lip of Visor pointing forward */}
      <polygon
        points="85,190 235,195 270,270 145,250 85,190"
        fill={color}
      />

      {/* ─── CAMERA BODY (PERSPECTIVE RECEDING TO RIGHT) ─── */}
      <polygon
        points="245,220 435,235 440,305 270,325"
        fill={color}
      />
      {/* Body Top Highlight line */}
      <line x1="245" y1="220" x2="435" y2="235" stroke="#FFFFFF" strokeWidth="2.5" />

      {/* ─── FRONT FACE (LENS HOUSING BEZEL) ─── */}
      {/* Outer Front Bezel (Facing Down-Left) */}
      <path
        d="M 140 205 C 137 205 135 208 136 211 L 148 290 C 149 295 153 298 158 299 L 260 315 C 265 316 270 312 271 307 L 273 235 C 274 229 270 224 264 223 L 146 205 Z"
        fill={color}
      />

      {/* Inner White Bezel Rim (Kotak Putih dengan Sudut Membulat) */}
      <path
        d="M 155 220 L 255 233 L 255 295 L 163 282 Z"
        fill="#FFFFFF"
      />

      {/* Inner Lens Bezel (Hitam di dalam rim putih) */}
      <path
        d="M 163 226 L 247 237 L 247 289 L 170 278 Z"
        fill={color}
      />

      {/* ─── CAMERA LENS (CONCENTRIC TARGET RINGS PERSIS SEPERTI DI FOTO) ─── */}
      {/* Outer White Lens Ring */}
      <ellipse
        cx="206"
        cy="258"
        rx="34"
        ry="34"
        fill="#FFFFFF"
      />
      {/* Middle Dark Lens Ring */}
      <ellipse
        cx="206"
        cy="258"
        rx="26"
        ry="26"
        fill={color}
      />
      {/* Inner White Ring */}
      <ellipse
        cx="206"
        cy="258"
        rx="16"
        ry="16"
        fill="#FFFFFF"
      />
      {/* Center Dark Aperture / Pupil */}
      <ellipse
        cx="206"
        cy="258"
        rx="10"
        ry="10"
        fill={color}
      />
      {/* Specular Highlight Dot (Refleksi Kaca Lensa) */}
      <circle
        cx="203"
        cy="254"
        r="3"
        fill="#FFFFFF"
      />
    </svg>
  )
}

// ─── UNIVERSAL NO SMOKING VECTOR ──────────────────────────────────────────────
function NoSmokingVector({ color = '#DC2626', size = 240 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 340 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', margin: '0 auto', maxWidth: '100%', height: 'auto' }}
    >
      {/* Cigarette Body Behind Slash */}
      <rect x="70" y="153" width="38" height="34" rx="3" fill="#D97706" />
      <line x1="78" y1="153" x2="78" y2="187" stroke="#B45309" strokeWidth="2" />
      <rect x="108" y="153" width="130" height="34" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
      <line x1="130" y1="154" x2="130" y2="186" stroke="#E2E8F0" strokeWidth="2" />
      <line x1="160" y1="154" x2="160" y2="186" stroke="#E2E8F0" strokeWidth="2" />
      <line x1="190" y1="154" x2="190" y2="186" stroke="#E2E8F0" strokeWidth="2" />
      <line x1="220" y1="154" x2="220" y2="186" stroke="#E2E8F0" strokeWidth="2" />
      <rect x="238" y="153" width="12" height="34" fill="#475569" />
      <rect x="250" y="155" width="8" height="30" rx="2" fill="#DC2626" />
      
      {/* Smoke Trails */}
      <path
        d="M258 152 C265 130 250 115 262 95 C272 78 285 85 288 65"
        stroke="#94A3B8"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M266 150 C278 132 270 120 280 102 C288 88 298 92 300 75"
        stroke="#CBD5E1"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Prohibition Red Ring & 45-deg Slash */}
      <circle cx="170" cy="170" r="135" stroke={color} strokeWidth="26" fill="none" />
      <line x1="74" y1="74" x2="266" y2="266" stroke={color} strokeWidth="26" strokeLinecap="round" />
    </svg>
  )
}

// ─── LOGO SEALS ───────────────────────────────────────────────────────────────
function DefaultCircleSealLogo({ size = 55 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer Green Ring */}
      <circle cx="50" cy="50" r="46" fill="#047857" />
      <circle cx="50" cy="50" r="42" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="38" fill="#047857" />
      <circle cx="50" cy="50" r="34" fill="#E6FFFA" />
      
      {/* Center Caring Hands & Heart / Shield Icon */}
      <path
        d="M50 28 C45 22 36 24 34 32 C31 43 50 56 50 56 C50 56 69 43 66 32 C64 24 55 22 50 28 Z"
        fill="#047857"
      />
      <path
        d="M30 52 C35 50 42 55 50 58 C58 55 65 50 70 52 C65 65 50 72 50 72 C50 72 35 65 30 52 Z"
        fill="#0D9488"
      />
      
      {/* Ring Pattern Dots */}
      <circle cx="50" cy="10" r="2.5" fill="#FFFFFF" />
      <circle cx="50" cy="90" r="2.5" fill="#FFFFFF" />
      <circle cx="10" cy="50" r="2.5" fill="#FFFFFF" />
      <circle cx="90" cy="50" r="2.5" fill="#FFFFFF" />
    </svg>
  )
}

function DefaultK3Logo({ size = 55 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" fill="#15803D" />
      <circle cx="50" cy="50" r="30" fill="#FFFFFF" />
      <rect x="44" y="28" width="12" height="44" rx="2" fill="#15803D" />
      <rect x="28" y="44" width="44" height="12" rx="2" fill="#15803D" />
    </svg>
  )
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function PosterA4Page() {
  const [activePreset, setActivePreset] = useState('cctv')
  const [config, setConfig] = useState(DEFAULT_CCTV_CONFIG)
  const [zoomScale, setZoomScale] = useState(0.85)
  const [isExporting, setIsExporting] = useState(false)
  const [toastMessage, setToastMessage] = useState(null)
  const [activeTab, setActiveTab] = useState('teks') // 'teks' | 'visual' | 'organisasi' | 'warna'

  const printAreaRef = useRef(null)

  // Switch preset
  const handleSelectPreset = (type) => {
    setActivePreset(type)
    if (type === 'cctv') {
      setConfig(DEFAULT_CCTV_CONFIG)
    } else {
      setConfig(DEFAULT_SMOKING_CONFIG)
    }
    showToast(`Preset aktif: ${type === 'cctv' ? 'Poster CCTV (Persis Foto)' : 'Poster Dilarang Merokok'}`)
  }

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3500)
  }

  const updateCfg = (key, value) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const isPortrait = config.orientation === 'portrait'
  const a4WidthMm = isPortrait ? 210 : 297
  const a4HeightMm = isPortrait ? 297 : 210

  // Keyboard shortcut Ctrl+P
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault()
        handlePrint()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [config.orientation])

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print()
    }
  }

  // Download High-Res PNG (300 DPI)
  const handleDownloadPng = async () => {
    if (!printAreaRef.current) return
    setIsExporting(true)
    showToast('Sedang membuat gambar resolusi tinggi (300 DPI)...')

    try {
      const { toPng } = await import('html-to-image')
      const dataUrl = await toPng(printAreaRef.current, {
        pixelRatio: 3,
        backgroundColor: '#FFFFFF',
        cacheBust: true,
        style: {
          transform: 'none',
          boxShadow: 'none'
        }
      })

      const link = document.createElement('a')
      const filename = `poster-${config.presetType}-${config.orientation}-a4.png`
      link.download = filename
      link.href = dataUrl
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      showToast(`Gambar ${filename} berhasil diunduh!`)
    } catch (err) {
      console.error('Export PNG failed:', err)
      showToast('Gagal membuat gambar. Coba gunakan tombol Cetak -> Save as PDF.')
    } finally {
      setIsExporting(false)
    }
  }

  // Upload Logo
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        updateCfg('customLogoUrl', event.target.result)
        updateCfg('logoSource', 'custom')
        showToast('Logo kustom berhasil diunggah')
      }
      reader.readAsDataURL(file)
    }
  }

  // Upload Gambar Pusat Custom
  const handleVisualUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        updateCfg('customVisualUrl', event.target.result)
        updateCfg('visualSource', 'custom')
        showToast('Gambar kustom berhasil diunggah')
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-black">
      <Head>
        <title>Poster A4 Standar Fisik - CCTV & Dilarang Merokok</title>
        <meta
          name="description"
          content="Studio desain poster cetak fisik A4 persis seperti plang rambu CCTV dan dilarang merokok dengan ekspor PNG resolusi tinggi dan cetak presisi."
        />
        <style>{`
          @media print {
            @page {
              size: A4 ${config.orientation};
              margin: 0 !important;
            }
            body, html, #__docusaurus, main {
              background: #ffffff !important;
              color: #000000 !important;
              margin: 0 !important;
              padding: 0 !important;
              overflow: visible !important;
            }
            .no-print, header, nav, footer, .navbar, .footer {
              display: none !important;
            }
            .print-only-container {
              display: block !important;
              position: fixed !important;
              top: 0 !important;
              left: 0 !important;
              width: ${a4WidthMm}mm !important;
              height: ${a4HeightMm}mm !important;
              margin: 0 !important;
              padding: 0 !important;
              box-shadow: none !important;
              transform: none !important;
              z-index: 999999 !important;
              page-break-after: avoid !important;
              page-break-inside: avoid !important;
            }
          }
        `}</style>
      </Head>

      {/* ─── TOP BAR HEADER ─────────────────────────────────────────────────── */}
      <header className="no-print bg-[#1E293B] border-b border-slate-700/80 px-4 py-3 sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-black flex items-center justify-center font-black shadow-lg shadow-amber-500/20 text-sm">
            A4
          </div>
          <div>
            <h1 className="text-base font-bold text-white tracking-wide flex items-center gap-2">
              Studio Poster Fisik Rambu A4
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                100% Sesuai Rambu Fisik
              </span>
            </h1>
            <p className="text-xs text-slate-400">
              Desain poster standar AREA INI DIAWASI CCTV & Dilarang Merokok
            </p>
          </div>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={() => handleSelectPreset('cctv')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activePreset === 'cctv'
                ? 'bg-amber-400 text-black shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            1. Poster CCTV (Sesuai Foto)
          </button>
          <button
            type="button"
            onClick={() => handleSelectPreset('smoking')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activePreset === 'smoking'
                ? 'bg-red-600 text-white shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Ban className="w-3.5 h-3.5" />
            2. Dilarang Merokok (Landscape)
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isExporting}
            className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-emerald-900/30 transition-all disabled:opacity-50"
            title="Download gambar resolusi tinggi (PNG 300 DPI)"
          >
            {isExporting ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            <span>Download Gambar (PNG)</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-extrabold flex items-center gap-2 shadow-lg shadow-amber-400/20 transition-all"
            title="Cetak langsung ke printer atau Save as PDF (Ctrl + P)"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak A4 (Ctrl+P)</span>
          </button>
        </div>
      </header>

      {/* ─── MAIN WORKBENCH ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT SIDEBAR: PENGATURAN TEKS, GAMBAR, LOGO */}
        <aside className="no-print w-full lg:w-[400px] bg-[#1E293B]/90 border-r border-slate-700/80 flex flex-col h-auto lg:h-[calc(100vh-65px)] overflow-y-auto">
          {/* Sub-Tabs */}
          <div className="flex border-b border-slate-700/80 bg-slate-900/50 sticky top-0 z-10">
            {[
              { id: 'teks', label: 'Teks & Ukuran', icon: Type },
              { id: 'visual', label: 'Gambar CCTV', icon: ImageIcon },
              { id: 'organisasi', label: 'Logo & Organisasi', icon: Shield },
              { id: 'warna', label: 'Warna & Bingkai', icon: Palette }
            ].map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 px-1 text-center text-xs font-bold flex flex-col items-center gap-1 border-b-2 transition-all ${
                    isActive
                      ? 'border-amber-400 text-amber-300 bg-slate-800/80'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          <div className="p-4 space-y-5 flex-1 text-xs">
            {/* Orientasi Kertas */}
            <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-700">
              <label className="block text-slate-300 font-bold mb-2">Orientasi Kertas A4:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateCfg('orientation', 'portrait')}
                  className={`py-2 px-3 rounded-lg font-bold flex items-center justify-center gap-2 border transition-all ${
                    config.orientation === 'portrait'
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="w-3.5 h-4 border-2 border-current rounded-sm inline-block" />
                  Portrait (210×297 mm)
                </button>
                <button
                  type="button"
                  onClick={() => updateCfg('orientation', 'landscape')}
                  className={`py-2 px-3 rounded-lg font-bold flex items-center justify-center gap-2 border transition-all ${
                    config.orientation === 'landscape'
                      ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="w-4 h-3 border-2 border-current rounded-sm inline-block" />
                  Landscape (297×210 mm)
                </button>
              </div>
            </div>

            {/* TAB 1: PENGATURAN TEKS & FONT SIZE */}
            {activeTab === 'teks' && (
              <div className="space-y-4">
                {/* LINE 1 */}
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400 text-xs">LINE 1 (AREA INI DIAWASI)</span>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Teks Line 1:</label>
                    <input
                      type="text"
                      value={config.line1Text}
                      onChange={(e) => updateCfg('line1Text', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-bold text-xs focus:border-amber-400 outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Ukuran Font Line 1:</span>
                      <span className="font-mono text-amber-300 font-bold">{config.line1FontSize} pt</span>
                    </div>
                    <input
                      type="range"
                      min="18"
                      max="70"
                      value={config.line1FontSize}
                      onChange={(e) => updateCfg('line1FontSize', Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Jarak Huruf (Letter Spacing):</span>
                      <span className="font-mono text-slate-300">{config.line1LetterSpacing} px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="8"
                      step="0.5"
                      value={config.line1LetterSpacing}
                      onChange={(e) => updateCfg('line1LetterSpacing', Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                </div>

                {/* LINE 2 */}
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400 text-xs">LINE 2 (CCTV)</span>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Teks Line 2:</label>
                    <input
                      type="text"
                      value={config.line2Text}
                      onChange={(e) => updateCfg('line2Text', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-black text-sm focus:border-amber-400 outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Ukuran Font Line 2:</span>
                      <span className="font-mono text-amber-300 font-bold">{config.line2FontSize} pt</span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="120"
                      value={config.line2FontSize}
                      onChange={(e) => updateCfg('line2FontSize', Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Tinggi Kotak Header:</span>
                      <span className="font-mono text-slate-300">{config.headerHeightPercent}%</span>
                    </div>
                    <input
                      type="range"
                      min="16"
                      max="35"
                      value={config.headerHeightPercent}
                      onChange={(e) => updateCfg('headerHeightPercent', Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: GAMBAR CCTV / PUSAT */}
            {activeTab === 'visual' && (
              <div className="space-y-4">
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <span className="font-bold text-amber-400 text-xs block">Pilihan Gambar</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateCfg('visualSource', 'svg-cctv-photo')}
                      className={`p-2.5 rounded-lg border text-left font-bold flex items-center gap-2 ${
                        config.visualSource === 'svg-cctv-photo'
                          ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      <Camera className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>CCTV (Persis Foto)</span>
                    </button>
                    {config.presetType === 'smoking' && (
                      <button
                        type="button"
                        onClick={() => updateCfg('visualSource', 'svg-no-smoking')}
                        className={`p-2.5 rounded-lg border text-left font-bold flex items-center gap-2 ${
                          config.visualSource === 'svg-no-smoking'
                            ? 'bg-red-500/20 border-red-500 text-red-300'
                            : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        <Ban className="w-4 h-4 text-red-500 shrink-0" />
                        <span>Simbol No Smoking</span>
                      </button>
                    )}
                  </div>

                  {/* Upload Custom Visual */}
                  <div className="pt-2 border-t border-slate-700/60">
                    <label className="block text-slate-300 font-bold mb-1.5">
                      Upload Gambar / Foto CCTV Sendiri:
                    </label>
                    <label className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 cursor-pointer font-semibold flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4 text-amber-400" />
                      <span>{config.customVisualUrl ? 'Ganti File Gambar' : 'Pilih File (PNG/SVG/JPG)'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleVisualUpload}
                        className="hidden"
                      />
                    </label>
                    {config.customVisualUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          updateCfg('customVisualUrl', '')
                          updateCfg('visualSource', 'svg-cctv-photo')
                        }}
                        className="mt-2 w-full py-1.5 rounded-lg bg-red-900/50 hover:bg-red-800 text-red-300 text-xs font-bold"
                      >
                        Kembali ke Vektor Kamera Standar
                      </button>
                    )}
                  </div>
                </div>

                {/* Slider Ukuran Gambar */}
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <div className="flex justify-between text-slate-400">
                    <span className="font-bold text-slate-300">Ukuran Gambar Kamera:</span>
                    <span className="font-mono text-amber-300 font-bold">{config.visualSize} px</span>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="420"
                    value={config.visualSize}
                    onChange={(e) => updateCfg('visualSize', Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* TAB 3: LOGO & NAMA ORGANISASI */}
            {activeTab === 'organisasi' && (
              <div className="space-y-4">
                {/* LOGO */}
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400 text-xs">Pilihan Logo</span>
                    <label className="flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={config.showFooter}
                        onChange={(e) => updateCfg('showFooter', e.target.checked)}
                        className="rounded border-slate-600 text-amber-500 focus:ring-0"
                      />
                      Tampilkan Footer
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateCfg('logoSource', 'default-circle-seal')}
                      className={`p-2 rounded-lg border text-center font-bold ${
                        config.logoSource === 'default-circle-seal'
                          ? 'bg-amber-400 text-black border-amber-400'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                      }`}
                    >
                      Logo Lingkaran (Foto)
                    </button>
                    <button
                      type="button"
                      onClick={() => updateCfg('logoSource', 'default-k3')}
                      className={`p-2 rounded-lg border text-center font-bold ${
                        config.logoSource === 'default-k3'
                          ? 'bg-amber-400 text-black border-amber-400'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                      }`}
                    >
                      Logo K3 Hijau
                    </button>
                  </div>

                  {/* Upload Logo File */}
                  <div className="pt-2 border-t border-slate-700/60">
                    <label className="block text-slate-300 font-bold mb-1.5">
                      Upload Logo Lembaga / Yayasan Anda:
                    </label>
                    <label className="w-full py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 cursor-pointer font-semibold flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4 text-amber-400" />
                      <span>{config.customLogoUrl ? 'Ganti File Logo' : 'Pilih File Logo (PNG/SVG/JPG)'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Slider Ukuran Logo */}
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Ukuran Logo:</span>
                      <span className="font-mono text-amber-300 font-bold">{config.logoSize} px</span>
                    </div>
                    <input
                      type="range"
                      min="30"
                      max="100"
                      value={config.logoSize}
                      onChange={(e) => updateCfg('logoSize', Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                </div>

                {/* NAMA ORGANISASI */}
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <span className="font-bold text-amber-400 text-xs block">Nama Organisasi / Yayasan</span>
                  <div>
                    <label className="block text-slate-400 mb-1">Nama Organisasi:</label>
                    <input
                      type="text"
                      value={config.orgName}
                      onChange={(e) => updateCfg('orgName', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-bold text-xs focus:border-amber-400 outline-none"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Ukuran Font Nama Organisasi:</span>
                      <span className="font-mono text-amber-300 font-bold">{config.orgFontSize} pt</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="32"
                      value={config.orgFontSize}
                      onChange={(e) => updateCfg('orgFontSize', Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: WARNA & BINGKAI */}
            {activeTab === 'warna' && (
              <div className="space-y-4">
                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <span className="font-bold text-amber-400 text-xs block">Warna Bagian Poster</span>
                  <div>
                    <label className="block text-slate-400 mb-1">Warna Latar Tengah (Kuning):</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={config.bodyBg}
                        onChange={(e) => updateCfg('bodyBg', e.target.value)}
                        className="w-8 h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                      />
                      <span className="font-mono text-xs">{config.bodyBg}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Warna Header Atas:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={config.headerBg}
                        onChange={(e) => updateCfg('headerBg', e.target.value)}
                        className="w-8 h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                      />
                      <span className="font-mono text-xs">{config.headerBg}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Warna Kamera / Visual:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={config.visualColor}
                        onChange={(e) => updateCfg('visualColor', e.target.value)}
                        className="w-8 h-8 rounded border border-slate-700 cursor-pointer bg-transparent"
                      />
                      <span className="font-mono text-xs">{config.visualColor}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700/80 space-y-3">
                  <div className="flex justify-between text-slate-400">
                    <span className="font-bold text-slate-300">Ketebalan Garis Bingkai Hitam Luar:</span>
                    <span className="font-mono text-amber-300 font-bold">{config.outerBorderWidth} mm</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="18"
                    value={config.outerBorderWidth}
                    onChange={(e) => updateCfg('outerBorderWidth', Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Reset Button */}
          <div className="p-4 border-t border-slate-700/80 bg-slate-900/80 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => handleSelectPreset(config.presetType)}
              className="text-slate-400 hover:text-white flex items-center gap-1.5 font-semibold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset Pengaturan Default
            </button>
            <span className="text-[11px] text-slate-500 font-mono">A4 (210×297 mm)</span>
          </div>
        </aside>

        {/* RIGHT CANVAS: A4 PREVIEW PERSIS SEPERTI FOTO */}
        <main className="flex-1 bg-[#090D16] p-4 lg:p-8 flex flex-col items-center justify-start overflow-auto relative">
          {/* Zoom controls */}
          <div className="no-print mb-4 flex items-center justify-between w-full max-w-4xl px-2">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                Pratinjau Kertas A4: <strong className="text-white">{a4WidthMm} × {a4HeightMm} mm</strong>
              </span>
            </div>

            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 shadow-sm">
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.max(0.4, Number((z - 0.1).toFixed(2))))}
                className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                title="Perkecil Tampilan"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-bold text-amber-300 w-12 text-center">
                {Math.round(zoomScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomScale((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))}
                className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                title="Perbesar Tampilan"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomScale(0.85)}
                className="text-[11px] font-semibold text-slate-400 hover:text-white pl-2 border-l border-slate-700"
              >
                Fit
              </button>
            </div>
          </div>

          {/* ─── PHYSICAL A4 CONTAINER (RENDERED PERSIS SEPERTI FOTO) ─── */}
          <div
            className="flex items-center justify-center transition-transform origin-top"
            style={{ transform: `scale(${zoomScale})`, marginBottom: '60px' }}
          >
            {/* Outer A4 Paper (White Sheet) */}
            <div
              ref={printAreaRef}
              id="poster-a4-canvas"
              className="print-only-container bg-white text-black relative flex flex-col overflow-hidden shadow-2xl"
              style={{
                width: `${a4WidthMm}mm`,
                height: `${a4HeightMm}mm`,
                padding: '6mm', // Margin kertas putih terluar
                boxSizing: 'border-box',
                fontFamily:
                  'Arial, "Helvetica Neue", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
              }}
            >
              {/* ─── BINGKAI HITAM TEBAL STANDAR RAMBU FISIK (DENGAN GARIS PUTIH DALAM) ─── */}
              <div
                className="w-full h-full relative flex flex-col overflow-hidden"
                style={{
                  border: `${config.outerBorderWidth}mm solid #0F172A`, // Bingkai hitam tebal luar
                  boxSizing: 'border-box',
                  padding: `${config.innerMargin}mm`, // Celah putih tipis antara bingkai luar & dalam
                  backgroundColor: '#FFFFFF'
                }}
              >
                {/* ─── INNER CONTENT BOX (DIBAGI 2 ZONA: HEADER HITAM & BADAN KUNING) ─── */}
                <div
                  className="w-full h-full flex flex-col justify-between overflow-hidden"
                  style={{
                    backgroundColor: config.bodyBg
                  }}
                >
                  {/* ─── ZONA 1: HEADER ATAS (HITAM SOLID / SESUAI FOTO) ─── */}
                  <div
                    className="w-full flex flex-col items-center justify-center text-center px-4"
                    style={{
                      height: `${config.headerHeightPercent}%`,
                      backgroundColor: config.headerBg,
                      color: config.headerTextColor,
                      boxSizing: 'border-box'
                    }}
                  >
                    {/* LINE 1 */}
                    <div
                      className="uppercase font-black leading-tight tracking-wide"
                      style={{
                        fontSize: `${config.line1FontSize}pt`,
                        letterSpacing: `${config.line1LetterSpacing}px`,
                        fontWeight: config.line1FontWeight,
                        marginBottom: '4px'
                      }}
                    >
                      {config.line1Text}
                    </div>

                    {/* LINE 2 */}
                    <div
                      className="uppercase font-black leading-none tracking-tight"
                      style={{
                        fontSize: `${config.line2FontSize}pt`,
                        letterSpacing: `${config.line2LetterSpacing}px`,
                        fontWeight: config.line2FontWeight
                      }}
                    >
                      {config.line2Text}
                    </div>
                  </div>

                  {/* ─── ZONA 2: BADAN KUNING & GAMBAR CCTV DI TENGAH ─── */}
                  <div className="flex-1 w-full flex items-center justify-center relative px-6">
                    {config.visualSource === 'custom' && config.customVisualUrl ? (
                      <img
                        src={config.customVisualUrl}
                        alt="CCTV Visual"
                        style={{
                          maxHeight: `${config.visualSize}px`,
                          maxWidth: '85%',
                          objectFit: 'contain'
                        }}
                      />
                    ) : config.visualSource === 'svg-no-smoking' ? (
                      <NoSmokingVector
                        size={config.visualSize}
                        color={config.visualColor}
                      />
                    ) : (
                      <CctvPhotoVector
                        size={config.visualSize}
                        color={config.visualColor}
                      />
                    )}
                  </div>

                  {/* ─── ZONA 3: FOOTER [LOGO] + NAMA ORGANISASI (DI ATAS KUNING) ─── */}
                  {config.showFooter && (
                    <div
                      className="w-full px-5 pb-5 pt-1 flex items-center justify-start gap-3.5"
                      style={{
                        boxSizing: 'border-box'
                      }}
                    >
                      {/* Logo Lingkaran */}
                      {config.logoSource === 'custom' && config.customLogoUrl ? (
                        <img
                          src={config.customLogoUrl}
                          alt="Logo Organisasi"
                          style={{
                            height: `${config.logoSize}px`,
                            width: `${config.logoSize}px`,
                            objectFit: 'contain'
                          }}
                        />
                      ) : config.logoSource === 'default-k3' ? (
                        <DefaultK3Logo size={config.logoSize} />
                      ) : (
                        <DefaultCircleSealLogo size={config.logoSize} />
                      )}

                      {/* Teks Nama Organisasi */}
                      <div
                        className="font-black uppercase tracking-wide"
                        style={{
                          fontSize: `${config.orgFontSize}pt`,
                          letterSpacing: `${config.orgLetterSpacing}px`,
                          color: config.bodyTextColor,
                          lineHeight: 1.15
                        }}
                      >
                        {config.orgName}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* ─── FLOATING TOAST NOTIFICATION ─── */}
      {toastMessage && (
        <div className="no-print fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-2xl border border-slate-700 flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
