import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Globe,
  ImagePlus,
  Moon,
  Phone,
  PlayCircle,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { ASSET_IMAGES, compressTransparentImageFile } from '../lib/gamification';
import { t } from '../lib/i18n';
import { Language, ThemeMode } from '../types';
import { WhatsAppIcon } from './SharedUI';

interface LoginScreenProps {
  lang: Language;
  theme: ThemeMode;
  loading: boolean;
  error: string | null;
  appIconUrl?: string;
  pendingPhotoURL: string;
  onSelectPendingPhoto: (dataUrl: string) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onSignIn: () => void;
}

const GoogleMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#FFFFFF"
      d="M21.35 11.1h-9.17v2.92h5.27c-.45 2.38-2.54 4.1-5.27 4.1a5.88 5.88 0 0 1 0-11.76c1.49 0 2.84.55 3.88 1.46l2.19-2.19A8.96 8.96 0 0 0 12.18 3C7.2 3 3.16 7.04 3.16 12s4.04 9 9.02 9c5.2 0 8.64-3.65 8.64-8.8 0-.59-.06-1.05-.17-1.1z"
    />
  </svg>
);

export const LoginScreen: React.FC<LoginScreenProps> = ({
  lang,
  theme,
  loading,
  error,
  appIconUrl,
  pendingPhotoURL,
  onSelectPendingPhoto,
  onToggleLang,
  onToggleTheme,
  onSignIn,
}) => {
  const [photoBusy, setPhotoBusy] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const isDark = theme === 'dark';

  const phoneDisplay = '01099897764';
  const whatsappDisplay = '01062007749';

  const handlePickFromGallery = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    setPhotoBusy(true);
    try {
      const compressed = await compressTransparentImageFile(file);
      onSelectPendingPhoto(compressed);
    } catch (err) {
      setPhotoError(
        err instanceof Error
          ? err.message
          : lang === 'ar'
          ? 'تعذر قراءة الصورة المختارة'
          : 'Failed to load selected image'
      );
    } finally {
      setPhotoBusy(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-hidden bg-gradient-to-br from-[#F4F7FE] via-[#EAF0FA] to-[#E3ECFA] dark:from-[#090F22] dark:via-[#0D152E] dark:to-[#0A1128] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Sculpted Soft-UI Ambient Shapes (Matching Reference Edge Curves) */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden">
        {/* Top-left large sculpted ring */}
        <div className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-white/80 via-[#DBE7FF]/60 to-[#93B4FF]/35 dark:from-sky-500/15 dark:via-indigo-500/10 dark:to-transparent border border-white/80 dark:border-sky-400/20 shadow-[inset_-12px_-12px_30px_rgba(99,141,255,0.18),16px_16px_40px_rgba(148,163,184,0.2)] dark:shadow-none" />
        {/* Mid-right sculpted glowing disc */}
        <div className="absolute top-[26%] -right-14 w-36 h-36 sm:w-52 sm:h-52 rounded-full bg-gradient-to-bl from-[#E8F0FF] via-[#BFD5FF]/70 to-[#8CB2FF]/50 dark:from-sky-500/20 dark:to-indigo-600/10 border border-white/80 dark:border-sky-400/15 shadow-[-10px_12px_28px_rgba(132,163,224,0.28)] dark:shadow-none" />
        {/* Bottom-right soft curved arc */}
        <div className="absolute -bottom-24 -right-16 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tl from-[#C8DAFF]/65 via-[#E9F0FF]/80 to-white/70 dark:from-indigo-600/20 dark:via-sky-500/10 dark:to-transparent border border-white/80 dark:border-indigo-400/15 shadow-[-14px_-12px_36px_rgba(148,163,184,0.22)] dark:shadow-none" />
        {/* Bottom-left soft accent curve */}
        <div className="hidden sm:block absolute -bottom-28 -left-20 w-64 h-64 rounded-full bg-gradient-to-tr from-[#C2D6FF]/45 to-white/40 dark:from-sky-600/10 dark:to-transparent border border-white/60 dark:border-slate-700/20" />
      </div>

      {/* Clean Top Controls Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between gap-4">
        <span className="text-sm sm:text-base font-bold tracking-tight text-slate-800 dark:text-slate-100 whitespace-nowrap truncate">
          {t(lang, 'brandName')}
        </span>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="min-h-[44px] px-3.5 py-2 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-white/90 dark:border-slate-700/70 shadow-[4px_6px_14px_rgba(148,163,184,0.2),-4px_-4px_12px_rgba(255,255,255,0.85)] dark:shadow-lg text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 flex items-center gap-2 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Globe className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t(lang, 'themeLabel')}
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-white/90 dark:border-slate-700/70 shadow-[6px_8px_18px_rgba(148,163,184,0.25),-4px_-4px_12px_rgba(255,255,255,0.9)] dark:shadow-lg text-slate-800 dark:text-amber-300 hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-slate-900" />}
          </button>
        </div>
      </header>

      {/* Main Centered Soft-UI Login Showcase */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-4 sm:py-8">
        <div className="w-full max-w-md lg:max-w-lg mx-auto flex flex-col items-center text-center space-y-6">
          {/* Centerpiece Squircle App Icon Pedestal */}
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[32px] bg-gradient-to-br from-white via-[#F6F9FF] to-[#E6EEFB] dark:from-[#162140] dark:via-[#111B36] dark:to-[#0C142B] border border-white/95 dark:border-slate-700/60 p-3.5 shadow-[14px_16px_34px_rgba(148,163,184,0.34),-12px_-12px_28px_rgba(255,255,255,0.95)] dark:shadow-[14px_16px_34px_rgba(2,6,23,0.7),-8px_-8px_22px_rgba(30,41,59,0.28)] flex items-center justify-center">
            <img
              src={appIconUrl || ASSET_IMAGES.appIcon}
              alt={t(lang, 'brandName')}
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-[22px] object-contain drop-shadow-sm"
            />
          </div>

          {/* Centered Display Headline & Spaced Subtitle */}
          <div className="space-y-2 max-w-md">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              {lang === 'ar' ? 'أهلاً بعودتك' : 'Welcome Back'}
            </h1>
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] text-slate-500 dark:text-slate-400">
              {lang === 'ar'
                ? 'سجّل الدخول للمتابعة في Ms nardeen Academy'
                : 'Sign in to continue to Ms nardeen Academy'}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
              {t(lang, 'welcomeHeroSubtitle')}
            </p>
          </div>

          {/* Sleek Soft-UI Form & Action Stack */}
          <div className="w-full space-y-3.5">
            {/* Row 1: Optional Student Gallery Photo Picker (Soft-UI Input Field Style) */}
            <div className="w-full min-h-[60px] rounded-2xl bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border border-white/90 dark:border-slate-700/70 shadow-[6px_8px_20px_rgba(148,163,184,0.2),-5px_-5px_14px_rgba(255,255,255,0.88)] dark:shadow-[6px_8px_20px_rgba(2,6,23,0.5)] px-4 py-2.5 flex items-center justify-between gap-3 text-start">
              <div className="flex items-center gap-3 min-w-0">
                {pendingPhotoURL ? (
                  <img
                    src={pendingPhotoURL}
                    alt={lang === 'ar' ? 'صورتك المختارة' : 'Selected avatar'}
                    className="w-10 h-10 rounded-xl object-cover border border-blue-400/70 shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-[#EAF1FF] dark:bg-sky-950/60 text-blue-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <ImagePlus className="w-5 h-5" />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                    {lang === 'ar' ? 'صورتك الشخصية للتسجيل' : 'Profile Photo (Optional)'}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {pendingPhotoURL
                      ? lang === 'ar'
                        ? 'تم إرفاق صورتك بنجاح'
                        : 'Gallery photo ready'
                      : lang === 'ar'
                      ? 'اختياري: أرفق صورة من جهازك'
                      : 'Optional: pick from gallery'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <label className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#EEF3FE] dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 border border-blue-200/70 dark:border-slate-700 text-xs font-bold text-blue-700 dark:text-sky-300 cursor-pointer flex items-center whitespace-nowrap transition-colors">
                  <span>
                    {photoBusy
                      ? t(lang, 'loadingText')
                      : pendingPhotoURL
                      ? lang === 'ar'
                        ? 'تغيير'
                        : 'Change'
                      : lang === 'ar'
                      ? 'اختر صورة'
                      : 'Choose'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePickFromGallery}
                    className="hidden"
                  />
                </label>
                {pendingPhotoURL && (
                  <button
                    type="button"
                    onClick={() => onSelectPendingPhoto('')}
                    className="min-h-[38px] min-w-[38px] rounded-xl bg-white/90 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center transition-colors"
                    aria-label={t(lang, 'deleteLabel')}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Row 2: Core Academy Highlights (Sleek 3-Column Soft Strip) */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-white/70 dark:bg-slate-900/65 backdrop-blur-md border border-white/85 dark:border-slate-700/60 shadow-[4px_6px_16px_rgba(148,163,184,0.16),-3px_-3px_10px_rgba(255,255,255,0.8)] dark:shadow-md px-2.5 py-3 flex flex-col items-center justify-center gap-1.5">
                <PlayCircle className="w-5 h-5 text-blue-600 dark:text-sky-400" />
                <span className="text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
                  {lang === 'ar' ? 'دروس مصورة' : 'Video Lessons'}
                </span>
              </div>
              <div className="rounded-2xl bg-white/70 dark:bg-slate-900/65 backdrop-blur-md border border-white/85 dark:border-slate-700/60 shadow-[4px_6px_16px_rgba(148,163,184,0.16),-3px_-3px_10px_rgba(255,255,255,0.8)] dark:shadow-md px-2.5 py-3 flex flex-col items-center justify-center gap-1.5">
                <Trophy className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
                  {lang === 'ar' ? 'المتصدرين' : 'Leaderboard'}
                </span>
              </div>
              <div className="rounded-2xl bg-white/70 dark:bg-slate-900/65 backdrop-blur-md border border-white/85 dark:border-slate-700/60 shadow-[4px_6px_16px_rgba(148,163,184,0.16),-3px_-3px_10px_rgba(255,255,255,0.8)] dark:shadow-md px-2.5 py-3 flex flex-col items-center justify-center gap-1.5">
                <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
                  {lang === 'ar' ? 'المكافآت' : 'Rewards'}
                </span>
              </div>
            </div>

            {(error || photoError) && (
              <div className="rounded-2xl bg-rose-50/95 dark:bg-rose-950/75 border border-rose-200 dark:border-rose-800 px-4 py-3 text-sm text-rose-700 dark:text-rose-200 whitespace-pre-line select-text break-words text-start">
                {photoError || error}
              </div>
            )}

            {/* Primary Vibrant Blue Pill Login CTA (Matching Reference Button) */}
            <div className="pt-1.5">
              <button
                type="button"
                onClick={onSignIn}
                disabled={loading || photoBusy}
                className="w-full min-h-[58px] px-4 py-2.5 rounded-full bg-gradient-to-r from-[#21B8FF] via-[#2563EB] to-[#3A4CE2] hover:from-[#17A7F2] hover:via-[#1D4ED8] hover:to-[#2F3FD1] active:scale-[0.99] text-white font-bold text-base shadow-[0_14px_30px_-6px_rgba(37,99,235,0.52)] border border-white/30 flex items-center justify-between gap-3 transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D152E]"
              >
                <span className="w-9 h-9 rounded-full bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <GoogleMark className="w-5 h-5" />
                </span>

                <span className="flex-1 text-center truncate">
                  {loading ? t(lang, 'signingIn') : t(lang, 'signInWithGoogle')}
                </span>

                <span className="w-9 h-9 rounded-full bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  {lang === 'ar' ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </span>
              </button>
            </div>
          </div>

          {/* Hairline Divider & Soft-UI Contact Support Cards */}
          <div className="w-full space-y-3.5 pt-1">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-300/80 dark:bg-slate-700/80" />
              <span className="text-[11px] font-semibold tracking-[0.16em] text-slate-500 dark:text-slate-400 uppercase whitespace-nowrap">
                {lang === 'ar' ? 'أو تواصل معنا مباشرة' : 'OR CONTACT SUPPORT'}
              </span>
              <div className="h-px flex-1 bg-slate-300/80 dark:bg-slate-700/80" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-start">
              <a
                href={`tel:${phoneDisplay}`}
                className="min-h-[60px] rounded-2xl bg-white/80 dark:bg-slate-900/75 hover:bg-white dark:hover:bg-slate-900 backdrop-blur-md border border-white/95 dark:border-slate-700/70 shadow-[6px_8px_18px_rgba(148,163,184,0.22),-5px_-5px_14px_rgba(255,255,255,0.9)] dark:shadow-lg px-4 py-2.5 flex items-center gap-3 transition-all group"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <Phone className="w-4 h-4" />
                </span>
                <span className="min-w-0 flex flex-col">
                  <span className="text-[11px] font-semibold text-blue-700 dark:text-sky-300">
                    {lang === 'ar' ? 'اتصال هاتفي' : 'Phone Call'}
                  </span>
                  <span
                    dir="ltr"
                    className="text-sm font-bold text-slate-900 dark:text-white tabular-nums tracking-wide"
                  >
                    {phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href="https://wa.me/201062007749"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[60px] rounded-2xl bg-white/80 dark:bg-slate-900/75 hover:bg-white dark:hover:bg-slate-900 backdrop-blur-md border border-white/95 dark:border-slate-700/70 shadow-[6px_8px_18px_rgba(148,163,184,0.22),-5px_-5px_14px_rgba(255,255,255,0.9)] dark:shadow-lg px-4 py-2.5 flex items-center gap-3 transition-all group"
              >
                <span className="w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <span className="min-w-0 flex flex-col">
                  <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
                  </span>
                  <span
                    dir="ltr"
                    className="text-sm font-bold text-slate-900 dark:text-white tabular-nums tracking-wide"
                  >
                    {whatsappDisplay}
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Bottom Spaced Footer Tagline (Matching Reference Footer Rhythm) */}
          <p className="pt-2 text-[11px] font-semibold tracking-[0.18em] text-slate-500 dark:text-slate-400">
            {lang === 'ar'
              ? 'تعلّم · نافِس · اجمع المكافآت'
              : 'LEARN · COMPETE · EARN REWARDS'}
          </p>
        </div>
      </main>
    </div>
  );
};
