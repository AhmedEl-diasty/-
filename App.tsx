
import React, { useState, useEffect } from 'react';
import { Youtube, Sparkles, Send, Loader2, AlertCircle, ExternalLink, X } from 'lucide-react';
import Input from './components/Input';
import ResultCard from './components/ResultCard';
import { generateYouTubeMetadata } from './services/geminiService';
import { VideoMetadata } from './types';

const App: React.FC = () => {
  const [inputs, setInputs] = useState({
    content: '',
    audience: '',
    keywords: ''
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<VideoMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showSubModal, setShowSubModal] = useState(false);
  const [isFirstGeneration, setIsFirstGeneration] = useState(true);

  // التحقق مما إذا كان المستخدم قد جرب الموقع من قبل (اختياري عبر localStorage)
  useEffect(() => {
    const hasGeneratedBefore = localStorage.getItem('dmaghito_has_generated');
    if (hasGeneratedBefore) {
      setIsFirstGeneration(false);
    }
  }, []);

  const handleGenerate = async () => {
    if (!inputs.content || !inputs.audience) {
      setError('يرجى إخبارنا عن محتوى الفيديو والجمهور المستهدف');
      return;
    }

    if (isFirstGeneration) {
      setShowSubModal(true);
      setIsFirstGeneration(false);
      localStorage.setItem('dmaghito_has_generated', 'true');
    }

    setLoading(true);
    setError(null);
    try {
      const data = await generateYouTubeMetadata(inputs);
      setResults(data);
    } catch (err) {
      setError('حدث خطأ فني، يبدو أن الدماغ يحتاج راحة! حاول مرة أخرى.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center selection:bg-orange-600 selection:text-white relative">
      
      {/* Subscription Modal for First Time */}
      {showSubModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-[2.5rem] max-w-md w-full relative shadow-[0_0_50px_rgba(255,102,0,0.2)] animate-in zoom-in-95 duration-500 text-center">
            <button 
              onClick={() => setShowSubModal(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 bg-orange-600/20 rounded-full flex items-center justify-center animate-pulse-glow">
                <Youtube size={40} className="text-orange-500" />
              </div>
            </div>

            <h2 className="text-2xl font-black text-white mb-4 italic">لحظة من فضلك!</h2>
            <p className="text-gray-400 mb-8 font-medium leading-relaxed">
              بينما يقوم "دماغيتو" بتحليل بياناتك وتوليد السحر، يسعدنا جداً دعمك لنا بالاشتراك في القناة لنستمر في تطوير الأدوات المجانية!
            </p>

            <div className="space-y-4">
              <a 
                href="https://www.youtube.com/@%D8%AF%D9%85%D8%A7%D8%BA%D9%8A%D8%AA%D9%88" 
                target="_blank" 
                rel="noopener noreferrer"
                className="shimmer-sweep animate-pulse-glow flex items-center justify-center gap-3 bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 text-white px-8 py-5 rounded-2xl font-black text-lg transition-all duration-300 transform hover:scale-105 active:scale-95 border-2 border-orange-400/30 shadow-[0_0_30px_rgba(255,102,0,0.5)]"
              >
                <Youtube size={24} className="fill-current" />
                ادعمنا بالاشتراك في القناه
              </a>
              
              <button 
                onClick={() => setShowSubModal(false)}
                className="w-full py-3 text-gray-500 hover:text-orange-400 font-bold text-sm transition-colors uppercase tracking-widest"
              >
                سأشترك لاحقاً، أرني النتائج
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="w-full bg-black/80 backdrop-blur-md border-b border-neutral-900 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative group">
               <div className="absolute -inset-1 bg-orange-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
               <img 
                src="https://raw.githubusercontent.com/fjr95/static/main/dmaghito.png" 
                alt="دماغيتو" 
                className="w-12 h-12 rounded-full border-2 border-orange-600 relative bg-neutral-900"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://api.dicebear.com/7.x/bottts/svg?seed=brain";
                }}
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-black text-white tracking-tighter flex items-center gap-1">
                دماغيتو <span className="text-orange-600 text-glow">شورتس</span>
              </h1>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">AI Optimizer</span>
            </div>
          </div>

          <a 
            href="https://www.youtube.com/@%D8%AF%D9%85%D8%A7%D8%BA%D9%8A%D8%AA%D9%88" 
            target="_blank" 
            rel="noopener noreferrer"
            className="shimmer-sweep animate-pulse-glow flex items-center gap-2 bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 text-white px-5 py-2.5 rounded-xl font-black text-sm transition-all duration-300 transform hover:scale-110 active:scale-90 border-2 border-orange-400/30 shadow-[0_0_20px_rgba(255,102,0,0.5)]"
          >
            <Youtube size={20} className="fill-current" />
            <span className="hidden sm:inline">ادعمنا بالاشتراك في القناه</span>
            <ExternalLink size={14} className="opacity-70" />
          </a>
        </div>
      </header>

      <main className="max-w-6xl w-full px-4 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Controls Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-900/50 p-8 rounded-[2.5rem] shadow-2xl border border-neutral-800 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-orange-600/10 rounded-lg">
                  <Sparkles className="text-orange-500" size={24} />
                </div>
                <h2 className="text-2xl font-black text-white italic">حلل فيديوهاتك</h2>
              </div>
              
              <div className="space-y-6">
                <Input
                  label="عن ماذا يتحدث الفيديو؟"
                  placeholder="مثال: تحدي الـ 24 ساعة في الصحراء..."
                  value={inputs.content}
                  onChange={(val) => setInputs({ ...inputs, content: val })}
                  type="textarea"
                />
                
                <Input
                  label="من يستهدف هذا الفيديو؟"
                  placeholder="مثال: الجيمرز، محبي المغامرة..."
                  value={inputs.audience}
                  onChange={(val) => setInputs({ ...inputs, audience: val })}
                />
                
                <Input
                  label="كلمات مفتاحية ترغب بها"
                  placeholder="مثال: تحدي، مغامرة، تريند"
                  value={inputs.keywords}
                  onChange={(val) => setInputs({ ...inputs, keywords: val })}
                />

                {error && (
                  <div className="flex items-center gap-2 p-4 bg-red-900/20 text-red-400 border border-red-900/50 rounded-2xl text-sm">
                    <AlertCircle size={18} />
                    {error}
                  </div>
                )}

                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-neutral-800 disabled:text-gray-600 text-white font-black py-5 rounded-[1.5rem] flex items-center justify-center gap-3 transition-all duration-300 transform active:scale-95 glow-orange shadow-2xl text-lg group"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" />
                      جاري تشغيل الدماغ...
                    </>
                  ) : (
                    <>
                      <Send size={22} className="group-hover:translate-x-1 transition-transform" />
                      توليد السحر
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="bg-neutral-900 border border-orange-900/20 p-5 rounded-2xl">
              <div className="flex items-start gap-3">
                <div className="mt-1 text-orange-500">
                  <Sparkles size={16} />
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-medium">
                   دماغيتو شورتس يستخدم أقوى نماذج الذكاء الاصطناعي لتحليل محتواك وتوليد بيانات ترفع نسبة النقر للظهور (CTR).
                </p>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-7 space-y-8">
            {!results && !loading && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-neutral-800 rounded-[3rem] bg-neutral-900/20">
                <div className="relative mb-6">
                   <div className="absolute -inset-4 bg-orange-600 rounded-full blur-2xl opacity-10"></div>
                   <Youtube size={64} className="text-neutral-800 relative" />
                </div>
                <h3 className="text-2xl font-black text-neutral-700 mb-2 italic">جاهز للتصدر؟</h3>
                <p className="text-neutral-600 max-w-sm font-medium">
                  أدخل بيانات الفيديو لنقوم بصناعة الوصف والعناوين الأكثر جذباً على يوتيوب
                </p>
              </div>
            )}

            {loading && (
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-40 bg-neutral-900 rounded-3xl border border-neutral-800 animate-pulse"></div>
                ))}
              </div>
            )}

            {results && !loading && (
              <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
                <ResultCard
                  title="عناوين مرشحة للانفجار"
                  content={results.titles}
                  isList={true}
                  individualCopy={true}
                />
                
                <ResultCard
                  title="وصف الفيديو (SEO)"
                  content={results.description}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <ResultCard
                    title="الهاشتاجات"
                    content={results.hashtags}
                    isList={true}
                  />
                  <ResultCard
                    title="الtags او العلامات"
                    content={results.tags}
                    isList={true}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="w-full py-10 text-center border-t border-neutral-900 bg-black">
        <div className="flex flex-col items-center gap-3">
          <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Dmaghito Shorts - Powered by Gemini
          </p>
          <div className="flex gap-4">
             <div className="w-8 h-1 bg-orange-600 rounded-full glow-orange"></div>
             <div className="w-2 h-1 bg-orange-600 rounded-full"></div>
             <div className="w-2 h-1 bg-orange-600 rounded-full"></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
