
import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface ResultCardProps {
  title: string;
  content: string | string[];
  isList?: boolean;
  individualCopy?: boolean; // خاصية جديدة لتفعيل النسخ الفردي
}

const CopyButton = ({ text, compact = false }: { text: string; compact?: boolean }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 rounded-lg font-medium transition-all shrink-0 ${
        compact 
          ? 'p-1.5 bg-neutral-800 hover:bg-orange-600/20 text-gray-400 hover:text-orange-400 border border-neutral-700'
          : `px-3 py-1.5 text-sm ${copied ? 'bg-green-900/30 text-green-400' : 'bg-neutral-800 text-gray-300 hover:bg-neutral-700'}`
      }`}
      title={copied ? 'تم النسخ' : 'نسخ'}
    >
      {copied ? <Check size={compact ? 14 : 16} /> : <Copy size={compact ? 14 : 16} />}
      {!compact && (copied ? 'تم النسخ' : 'نسخ')}
    </button>
  );
};

const ResultCard: React.FC<ResultCardProps> = ({ title, content, isList = false, individualCopy = false }) => {
  const allContentText = Array.isArray(content) ? content.join('\n') : content;

  return (
    <div className="bg-neutral-900 p-6 rounded-2xl shadow-xl border border-neutral-800 hover:border-orange-900/50 transition-all duration-300 group">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-orange-500 flex items-center gap-2">
          <span className="w-2 h-6 bg-orange-600 rounded-full glow-orange"></span>
          {title}
        </h3>
        {!individualCopy && <CopyButton text={allContentText} />}
      </div>
      
      <div className="bg-black/40 rounded-xl overflow-hidden border border-neutral-800/50">
        {isList && Array.isArray(content) ? (
          individualCopy ? (
            // عرض القائمة مع أزرار نسخ فردية (للعناوين)
            <div className="divide-y divide-neutral-800/50">
              {content.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-4 p-4 hover:bg-orange-600/5 transition-colors group/item">
                  <p className="text-gray-300 text-sm font-medium leading-relaxed">
                    <span className="text-orange-600/50 font-black ml-2">{idx + 1}.</span>
                    {item}
                  </p>
                  <CopyButton text={item} compact />
                </div>
              ))}
            </div>
          ) : (
            // عرض التاجز والهاشتاجات كـ Chips
            <div className="flex flex-wrap gap-2 p-4">
              {content.map((item, idx) => (
                <span key={idx} className="bg-neutral-800 px-3 py-1 rounded-full border border-orange-900/30 text-sm shadow-sm text-orange-200">
                  {item}
                </span>
              ))}
            </div>
          )
        ) : (
          <div className="p-4">
            <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{content}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultCard;
