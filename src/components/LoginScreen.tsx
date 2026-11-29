import React, { useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Globe,
  ImagePlus,
  Moon,
  PlayCircle,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import { ASSET_IMAGES, compressTransparentImageFile } from '../lib/gamification';
import { t } from '../lib/i18n';
import { Language, ThemeMode } from '../types';
import { ContactSupportSection } from './SharedUI';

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

const AcademyBookCapGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <radialGradient id="academyGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.48" />
        <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="bookCover" x1="44" y1="54" x2="132" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#1E3A8A" />
      </linearGradient>
      <linearGradient id="capTop" x1="42" y1="22" x2="138" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
    </defs>

    <circle cx="95" cy="92" r="76" fill="url(#academyGlow)" />

    {/* Subtle accent lines */}
    <path d="M24 54L36 60" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M20 71L34 73" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M28 87L39 84" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />

    {/* Book pages & hardcover */}
    <g transform="rotate(-11 92 104)">
      <rect x="48" y="60" width="84" height="94" rx="12" fill="#0F172A" fillOpacity="0.22" transform="translate(4 6)" />
      <rect x="46" y="56" width="86" height="94" rx="12" fill="url(#bookCover)" />
      <path d="M58 140H126C129 140 132 142.5 132 145.5C132 148.5 129 150 126 150H58C52 150 48 146 48 140V64C48 60 51 56 56 56H60V136C60 138.2 58 140 58 140Z" fill="#172554" />
      <rect x="57" y="136" width="71" height="10" rx="4" fill="#F8FAFC" />
      <rect x="57" y="139" width="69" height="4" rx="2" fill="#E2E8F0" />
      {/* Minimal emblem lines on book cover */}
      <rect x="68" y="82" width="46" height="5" rx="2.5" fill="#93C5FD" fillOpacity="0.9" />
      <rect x="74" y="94" width="34" height="4" rx="2" fill="#E0F2FE" fillOpacity="0.75" />
      <circle cx="91" cy="115" r="7" fill="#38BDF8" fillOpacity="0.85" />
    </g>

    {/* Graduation Cap sitting atop */}
    <g transform="rotate(6 92 50)">
      <path d="M64 49V62C64 67.5 76.5 72 92 72C107.5 72 120 67.5 120 62V49H64Z" fill="#1E293B" />
      <path d="M36 44L92 22L148 44L92 66L36 44Z" fill="url(#capTop)" stroke="#64748B" strokeWidth="1.5" />
      <circle cx="92" cy="44" r="4" fill="#FACC15" />
      <path d="M92 44L132 52V78" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
      <path d="M128 78H136L138 92H126L128 78Z" fill="#FBBF24" />
    </g>
  </svg>
);

const SkylineWaveBackdrop: React.FC<{ isDark: boolean }> = ({ isDark }) => (
  <div
    aria-hidden="true"
    className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-32 sm:h-36 overflow-hidden rounded-b-3xl"
  >
    <svg
      viewBox="0 0 800 180"
      preserveAspectRatio="none"
      className="w-full h-full"
    >
      <defs>
        <linearGradient id="waveFront" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isDark ? '#2563EB' : '#38BDF8'} stopOpacity={isDark ? '0.68' : '0.26'} />
          <stop offset="50%" stopColor={isDark ? '#7C3AED' : '#8B5CF6'} stopOpacity={isDark ? '0.52' : '0.22'} />
          <stop offset="100%" stopColor={isDark ? '#38BDF8' : '#0284C7'} stopOpacity={isDark ? '0.58' : '0.24'} />
        </linearGradient>
        <linearGradient id="waveBack" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity={isDark ? '0.22' : '0.14'} />
          <stop offset="100%" stopColor="#A855F7" stopOpacity={isDark ? '0.26' : '0.14'} />
        </linearGradient>
      </defs>

      {/* Subtle architectural skyline silhouette on the trailing side */}
      <g fill={isDark ? '#60A5FA' : '#6366F1'} fillOpacity={isDark ? '0.12' : '0.09'}>
        <rect x="492" y="96" width="22" height="84" rx="2" />
        <rect x="520" y="76" width="28" height="104" rx="2" />
        <polygon points="534,54 544,76 524,76" />
        <rect x="556" y="108" width="24" height="72" rx="2" />
        {/* Ferris Wheel */}
        <circle cx="624" cy="108" r="30" fill="none" stroke={isDark ? '#60A5FA' : '#6366F1'} strokeOpacity={isDark ? '0.16' : '0.12'} strokeWidth="4" />
        <circle cx="624" cy="108" r="6" />
        <path d="M604 142L624 108L644 142" fill="none" stroke={isDark ? '#60A5FA' : '#6366F1'} strokeOpacity={isDark ? '0.16' : '0.12'} strokeWidth="4" />
        {/* Clock Tower */}
        <rect x="688" y="64" width="26" height="116" rx="2" />
        <polygon points="701,32 714,64 688,64" />
        <circle cx="701" cy="82" r="7" fill={isDark ? '#0B1226' : '#F8FAFC'} fillOpacity="0.65" />
        <rect x="724" y="102" width="32" height="78" rx="2" />
      </g>

      {/* Layered flowing waves */}
      <path
        d="M0 116 C 140 82, 260 156, 420 132 C 570 108, 670 86, 800 118 L 800 180 L 0 180 Z"
        fill="url(#waveBack)"
      />
      <path
        d="M0 138 C 120 102, 235 162, 395 148 C 540 135, 655 106, 800 134 L 800 180 L 0 180 Z"
        fill="url(#waveFront)"
      />
    </svg>
  </div>
);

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
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#F8FAFC] dark:bg-[#090F22] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Clean 3-zone Top Bar */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={appIconUrl || ASSET_IMAGES.appIcon}
            alt={t(lang, 'brandName')}
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-lg object-contain drop-shadow-sm shrink-0"
          />
          <span className="text-base sm:text-xl font-bold tracking-tight text-sky-700 dark:text-sky-400 truncate">
            {t(lang, 'brandName')}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            <Globe className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="min-h-[44px] min-w-[44px] rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            aria-label={t(lang, 'themeLabel')}
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-violet-600" />}
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pb-8 pt-2">
        <div className="w-full max-w-xl lg:max-w-5xl space-y-5">
          {/* Primary Atmospheric Login Showcase Card */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-white via-[#F9FBFF] to-[#EFF6FF] dark:from-[#121C38] dark:via-[#0D152C] dark:to-[#0A1022] border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-10 pb-20 sm:pb-24 shadow-xl shadow-slate-200/50 dark:shadow-black/40">
            {/* Ambient radial glow accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -end-16 w-72 h-72 rounded-full bg-violet-500/15 dark:bg-violet-600/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-8 -start-16 w-64 h-64 rounded-full bg-sky-400/15 dark:bg-sky-500/15 blur-3xl"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Start Column: Hero Greeting + Book/Cap Visual + Core Highlights */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="text-sm sm:text-base font-bold text-sky-600 dark:text-sky-400">
                      {lang === 'ar' ? 'أهلاً بعودتك!' : 'Welcome Back!'}
                    </p>
                    <div className="w-10 h-0.5 rounded-full bg-violet-500 dark:bg-violet-400" />

                    <h1 className="text-2xl sm:text-4xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white pt-1">
                      {lang === 'ar' ? (
                        <>
                          <span className="text-sky-600 dark:text-sky-400">سجّل الدخول</span>{' '}
                          <span>إلى</span>{' '}
                          <span className="block mt-1">
                            Ms nardeen{' '}
                            <span className="text-violet-600 dark:text-violet-400">Academy</span>
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="text-sky-600 dark:text-sky-400">Sign In</span>{' '}
                          <span>to</span>{' '}
                          <span className="block mt-1">
                            Ms nardeen{' '}
                            <span className="text-violet-600 dark:text-violet-400">Academy</span>
                          </span>
                        </>
                      )}
                    </h1>

                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg pt-1">
                      {t(lang, 'welcomeHeroSubtitle')}
                    </p>
                  </div>

                  <AcademyBookCapGraphic className="w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 shrink-0 -mt-2 -me-2" />
                </div>

                {/* Academy Features Strip (Preserved Basic Highlights) */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  <div className="rounded-2xl bg-white/80 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 px-3 py-3 flex flex-col sm:flex-row sm:items-center gap-2">
                    <PlayCircle className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">
                      {lang === 'ar' ? 'دروس مصورة' : 'Video Lessons'}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-white/80 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 px-3 py-3 flex flex-col sm:flex-row sm:items-center gap-2">
                    <Trophy className="w-5 h-5 text-violet-600 dark:text-violet-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">
                      {lang === 'ar' ? 'منصة المتصدرين' : 'Leaderboard'}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-white/80 dark:bg-slate-900/65 border border-slate-200/80 dark:border-slate-700/70 px-3 py-3 flex flex-col sm:flex-row sm:items-center gap-2">
                    <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">
                      {lang === 'ar' ? 'متجر مكافآت' : 'Rewards Store'}
                    </span>
                  </div>
                </div>
              </div>

              {/* End Column: Student Photo Picker + Primary Gradient Google Sign-In CTA */}
              <div className="lg:col-span-5 space-y-4">
                {/* Student Gallery Photo Picker styled cleanly like the sleek input row */}
                <div className="rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700/80 px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {pendingPhotoURL ? (
                      <img
                        src={pendingPhotoURL}
                        alt="Selected student avatar"
                        className="w-11 h-11 rounded-xl object-cover border border-sky-400/70 shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950/70 border border-sky-200/70 dark:border-sky-800/70 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                        <ImagePlus className="w-5 h-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                        {lang === 'ar' ? 'صورتك الشخصية للتسجيل' : 'Profile Photo (Optional)'}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {pendingPhotoURL
                          ? lang === 'ar'
                            ? 'تم إرفاق صورتك بنجاح'
                            : 'Your gallery photo is ready'
                          : lang === 'ar'
                          ? 'اختياري: أرفق صورتك من معرض جهازك'
                          : 'Pick a photo from your gallery'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <label className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-400 text-xs font-bold text-sky-700 dark:text-sky-300 cursor-pointer flex items-center gap-1.5 whitespace-nowrap transition-colors">
                      <span>
                        {photoBusy
                          ? t(lang, 'loadingText')
                          : pendingPhotoURL
                          ? lang === 'ar'
                            ? 'تغيير'
                            : 'Change'
                          : lang === 'ar'
                          ? 'اختر صورة'
                          : 'Pick Photo'}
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
                        className="min-h-[40px] min-w-[40px] rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center transition-colors"
                        aria-label={t(lang, 'deleteLabel')}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {(error || photoError) && (
                  <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800 px-4 py-3 text-sm text-rose-700 dark:text-rose-200 whitespace-pre-line select-text break-words">
                    {photoError || error}
                  </div>
                )}

                {/* Primary Cyan-to-Blue Gradient Sign-In CTA */}
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={loading || photoBusy}
                  className="w-full min-h-[54px] px-6 py-3.5 rounded-full bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 hover:from-sky-500 hover:to-blue-700 active:scale-[0.99] text-white font-bold text-base shadow-lg shadow-sky-500/25 flex items-center justify-center gap-3 transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D152C]"
                >
                  <GoogleMark className="w-5 h-5 shrink-0" />
                  <span>{loading ? t(lang, 'signingIn') : t(lang, 'signInWithGoogle')}</span>
                  {lang === 'ar' ? (
                    <ChevronLeft className="w-5 h-5 shrink-0 opacity-90" />
                  ) : (
                    <ChevronRight className="w-5 h-5 shrink-0 opacity-90" />
                  )}
                </button>

                <div className="flex items-center gap-3 pt-1">
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 text-center">
                    {lang === 'ar'
                      ? 'دخول آمن لحسابات الطلاب والمعلمة عبر Google'
                      : 'Secure Google Sign-In for Students & Teachers'}
                  </p>
                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                </div>
              </div>
            </div>

            <SkylineWaveBackdrop isDark={isDark} />
          </section>

          <ContactSupportSection lang={lang} compact />
        </div>
      </main>
    </div>
  );
};
