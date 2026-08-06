import React, { useState } from 'react';
import { 
  Code, 
  Copy, 
  Check, 
  Download, 
  RotateCcw, 
  Palette, 
  Edit3, 
  Eye,
  Sparkles
} from 'lucide-react';
import { BannerData, ColorTheme } from '../types';

interface ControlsPanelProps {
  data: BannerData;
  onChangeData: (newData: BannerData) => void;
  theme: ColorTheme;
  onChangeTheme: (theme: ColorTheme) => void;
  onReset: () => void;
  bannerRef: React.RefObject<HTMLDivElement | null>;
}

export const ControlsPanel: React.FC<ControlsPanelProps> = ({
  data,
  onChangeData,
  theme,
  onChangeTheme,
  onReset,
  bannerRef,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'edit' | 'code'>('preview');
  const [copiedCode, setCopiedCode] = useState(false);
  const [downloading, setDownloading] = useState(false);

  // Generate clean JSX code snippet
  const generatedCode = `<div className="w-full bg-[#000000] text-white py-12 px-6 font-['DM_Sans',sans-serif]">
  <div className="max-w-5xl mx-auto text-center">
    {/* Heading */}
    <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-3">
      <div>${data.mainTitlePart1}</div>
      <div className="flex items-center justify-center gap-2 mt-2">
        <span>${data.mainTitlePart2Prefix}</span>
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-[#1d1f22] border border-white/20">🚀</span>
        <span>${data.mainTitlePart2Suffix}</span>
      </div>
    </h1>
    <p className="text-sm text-white/80 max-w-xl mx-auto mb-12">
      ${data.subtitle}
    </p>

    {/* 3 Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
      {/* Card 1 */}
      <div className="bg-[#0c0d0e] rounded-3xl p-6 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-2">${data.cards.card1.title}</h3>
        <p className="text-xs text-white/75">${data.cards.card1.description}</p>
      </div>

      {/* Card 2 */}
      <div className="bg-[#0c0d0e] rounded-3xl p-6 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-2">${data.cards.card2.title}</h3>
        <p className="text-xs text-white/75">${data.cards.card2.description}</p>
      </div>

      {/* Card 3 */}
      <div className="bg-[#0c0d0e] rounded-3xl p-6 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-2">${data.cards.card3.title}</h3>
        <p className="text-xs text-white/75">${data.cards.card3.description}</p>
      </div>
    </div>
  </div>
</div>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Capture banner element into SVG image download
  const handleDownloadImage = async () => {
    if (!bannerRef.current) return;
    setDownloading(true);

    try {
      const el = bannerRef.current;
      const width = el.offsetWidth;
      const height = el.offsetHeight;

      // Construct inline SVG representing the banner
      const svgString = `
        <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
          <foreignObject width="100%" height="100%">
            <div xmlns="http://www.w3.org/1999/xhtml" style="width: 100%; height: 100%; background-color: #000000; font-family: 'DM Sans', sans-serif;">
              ${el.outerHTML}
            </div>
          </foreignObject>
        </svg>
      `;

      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width * 2; // 2x high resolution
        canvas.height = height * 2;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.scale(2, 2);
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          const pngUrl = canvas.toDataURL('image/png');
          
          const downloadLink = document.createElement('a');
          downloadLink.href = pngUrl;
          downloadLink.download = 'closify-banner.png';
          document.body.appendChild(downloadLink);
          downloadLink.click();
          document.body.removeChild(downloadLink);
        }
        URL.revokeObjectURL(url);
        setDownloading(false);
      };

      img.onerror = () => {
        // Fallback SVG download if canvas render is blocked
        const downloadLink = document.createElement('a');
        downloadLink.href = url;
        downloadLink.download = 'closify-banner.svg';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        setDownloading(false);
      };

      img.src = url;
    } catch (e) {
      console.error(e);
      setDownloading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto mt-8 bg-[#0d0e10] border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl">
      {/* Control Tabs Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 bg-[#16171a] p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'preview'
                ? 'bg-white text-black font-semibold shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Theme & Options
          </button>
          
          <button
            onClick={() => setActiveTab('edit')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'edit'
                ? 'bg-white text-black font-semibold shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Texts
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === 'code'
                ? 'bg-white text-black font-semibold shadow'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            Export Code
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            title="Reset to Reference Image Text"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>

          <button
            onClick={handleDownloadImage}
            disabled={downloading}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white text-black font-medium text-xs hover:bg-white/90 transition-colors shadow-lg disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            {downloading ? 'Exporting...' : 'Download Image'}
          </button>
        </div>
      </div>

      {/* Tab Content: Preview / Theme */}
      {activeTab === 'preview' && (
        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-white flex items-center gap-2 mb-1">
              <Palette className="w-4 h-4 text-white/80" />
              Graphic Accent Theme
            </h4>
            <p className="text-xs text-white/60">
              Select visual accent mode while maintaining pure black background (#000000) and pure white DM Sans text.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onChangeTheme('pure-white')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                theme === 'pure-white' || theme === 'monochrome'
                  ? 'bg-white text-black border-white font-semibold shadow'
                  : 'bg-[#18191c] text-white/80 border-white/10 hover:border-white/30'
              }`}
            >
              Pure White Mono
            </button>

            <button
              onClick={() => onChangeTheme('emerald')}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all flex items-center gap-1.5 ${
                theme === 'emerald'
                  ? 'bg-emerald-500 text-black border-emerald-400 font-semibold shadow'
                  : 'bg-[#18191c] text-white/80 border-white/10 hover:border-white/30'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              Original Emerald Glow
            </button>
          </div>
        </div>
      )}

      {/* Tab Content: Edit Texts */}
      {activeTab === 'edit' && (
        <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Main Title Edits */}
          <div className="space-y-3 bg-[#131417] p-3.5 rounded-xl border border-white/10">
            <label className="text-xs font-semibold text-white/90 block">Main Title Line 1</label>
            <input
              type="text"
              value={data.mainTitlePart1}
              onChange={(e) => onChangeData({ ...data, mainTitlePart1: e.target.value })}
              className="w-full bg-[#0a0a0c] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white/40"
            />

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-semibold text-white/90 block mb-1">Prefix ("is")</label>
                <input
                  type="text"
                  value={data.mainTitlePart2Prefix}
                  onChange={(e) => onChangeData({ ...data, mainTitlePart2Prefix: e.target.value })}
                  className="w-full bg-[#0a0a0c] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white/40"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-white/90 block mb-1">Suffix ("simple")</label>
                <input
                  type="text"
                  value={data.mainTitlePart2Suffix}
                  onChange={(e) => onChangeData({ ...data, mainTitlePart2Suffix: e.target.value })}
                  className="w-full bg-[#0a0a0c] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white/40"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-white/90 block mb-1">Subtitle</label>
              <textarea
                value={data.subtitle}
                onChange={(e) => onChangeData({ ...data, subtitle: e.target.value })}
                rows={2}
                className="w-full bg-[#0a0a0c] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white/40 resize-none"
              />
            </div>
          </div>

          {/* Cards Edits */}
          <div className="space-y-3 bg-[#131417] p-3.5 rounded-xl border border-white/10">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Card Titles & Descriptions</h5>
            
            {/* Card 1 */}
            <div>
              <label className="text-[11px] font-medium text-white/70 block mb-0.5">Card 1 Title</label>
              <input
                type="text"
                value={data.cards.card1.title}
                onChange={(e) => onChangeData({
                  ...data,
                  cards: { ...data.cards, card1: { ...data.cards.card1, title: e.target.value } }
                })}
                className="w-full bg-[#0a0a0c] border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white mb-1"
              />
            </div>

            {/* Card 2 */}
            <div>
              <label className="text-[11px] font-medium text-white/70 block mb-0.5">Card 2 Title</label>
              <input
                type="text"
                value={data.cards.card2.title}
                onChange={(e) => onChangeData({
                  ...data,
                  cards: { ...data.cards, card2: { ...data.cards.card2, title: e.target.value } }
                })}
                className="w-full bg-[#0a0a0c] border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white mb-1"
              />
            </div>

            {/* Card 3 */}
            <div>
              <label className="text-[11px] font-medium text-white/70 block mb-0.5">Card 3 Title</label>
              <input
                type="text"
                value={data.cards.card3.title}
                onChange={(e) => onChangeData({
                  ...data,
                  cards: { ...data.cards, card3: { ...data.cards.card3, title: e.target.value } }
                })}
                className="w-full bg-[#0a0a0c] border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab Content: Export Code */}
      {activeTab === 'code' && (
        <div className="pt-4 space-y-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-semibold text-white/80">Tailwind + React JSX Code</span>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition-colors"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCode ? 'Copied!' : 'Copy Code'}
            </button>
          </div>
          <pre className="bg-[#08080a] border border-white/10 rounded-xl p-3.5 text-[11px] font-mono text-white/80 overflow-x-auto max-h-48 leading-relaxed">
            {generatedCode}
          </pre>
        </div>
      )}
    </div>
  );
};
