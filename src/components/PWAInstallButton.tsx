import { Download, Share, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import { Language } from '../data/practiceData';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'inline' | 'banner';
}

export function PWAInstallButton({
  lang,
  variant = 'inline',
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const label =
    lang === 'mn'
      ? isInstallable
        ? 'Утсанд апп суулгах'
        : isIOS
        ? 'iPhone дээр суулгах'
        : 'Утсанд суулгах заавар'
      : isInstallable
      ? 'アプリをインストール'
      : isIOS
      ? 'iPhoneに追加'
      : 'ホーム画面に追加';

  const handleAction = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleAction}
        className={
          variant === 'banner'
            ? 'inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#2C4C3E] bg-white border border-[#2C4C3E]/30 hover:bg-[#EFF1EE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E]'
            : 'inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#1A1E1B] bg-white border border-[#DFE3DD] hover:bg-[#EFF1EE] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E]'
        }
      >
        {isInstallable ? (
          <Download className="w-4 h-4 text-[#2C4C3E]" />
        ) : (
          <Smartphone className="w-4 h-4 text-[#2C4C3E]" />
        )}
        <span>{label}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="w-full sm:max-w-md bg-white border border-[#DFE3DD] rounded-t-2xl sm:rounded-lg p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/pwa-192x192.png"
                  alt={lang === 'mn' ? 'Өнөр · Бие Сэтгэл апп дүрс' : 'オノル アプリアイコン'}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover border border-[#DFE3DD] shrink-0"
                />
                <div>
                  <h3
                    id="pwa-guide-title"
                    className="font-display text-2xl font-semibold text-[#1A1E1B] leading-tight"
                  >
                    {lang === 'mn'
                      ? 'Гар утсандаа апп болгож нэмэх'
                      : 'ホーム画面にアプリとして追加'}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#525A53]">
                    {lang === 'mn'
                      ? 'Өнөр · Бие Сэтгэлийн Орон Зай'
                      : 'オノル · 心身調和室'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={lang === 'mn' ? 'Хаах' : '閉じる'}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-[#525A53] hover:text-[#1A1E1B] hover:bg-[#EFF1EE] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-[#1A1E1B] leading-relaxed">
              {isIOS ? (
                <ol className="space-y-3 list-decimal list-inside text-[#525A53]">
                  <li>
                    <span className="text-[#1A1E1B] font-medium">
                      {lang === 'mn'
                        ? 'Safari хөтчийн доод хэсэгт байрлах Share '
                        : 'Safari画面下部の共有（Share）'}
                    </span>
                    <Share className="inline w-4 h-4 mx-1 text-[#2C4C3E]" />
                    <span>
                      {lang === 'mn'
                        ? 'товчийг дарна уу.'
                        : 'アイコンをタップします。'}
                    </span>
                  </li>
                  <li>
                    {lang === 'mn'
                      ? 'Доош гүйлгээд "Add to Home Screen" (Нүүр дэлгэцэд нэмэх) сонголтыг дарна уу.'
                      : '下にスクロールして「ホーム画面に追加」を選択します。'}
                  </li>
                  <li>
                    {lang === 'mn'
                      ? 'Баруун дээд буланд байрлах "Add" (Нэмэх) товчийг дарснаар гар утсанд апп хэлбэрээр сууна.'
                      : '右上の「追加」をタップするとアプリとして登録されます。'}
                  </li>
                </ol>
              ) : (
                <ol className="space-y-3 list-decimal list-inside text-[#525A53]">
                  <li>
                    {lang === 'mn'
                      ? 'Chrome эсвэл утасны хөтчийн баруун дээд цэс (⋮) дээр дарна уу.'
                      : 'Chromeなどのブラウザ右上のメニュー（⋮）を開きます。'}
                  </li>
                  <li>
                    {lang === 'mn'
                      ? '"Install app" эсвэл "Add to Home screen" (Нүүр дэлгэцэд нэмэх) цэсийг сонгоно уу.'
                      : '「アプリをインストール」または「ホーム画面に追加」を選択します。'}
                  </li>
                  <li>
                    {lang === 'mn'
                      ? 'Суусны дараа үндсэн дэлгэцээсээ энгийн апп шиг шууд нээж цаг захиалах боломжтой.'
                      : '追加後はホーム画面から通常のアプリのようにすぐ起動できます。'}
                  </li>
                </ol>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full min-h-[44px] py-2.5 px-4 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'mn' ? 'Ойлголоо' : '閉じる'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
