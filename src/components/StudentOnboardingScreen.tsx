import React, { useState } from 'react';
import {
  CheckCircle2,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { compressTransparentImageFile, TRANSPARENT_AVATAR_PRESETS } from '../lib/gamification';
import { t } from '../lib/i18n';
import { normalizeStudentCode, verifyStudentAccessCode } from '../services/academyService';
import { Language } from '../types';
import { AvatarImage } from './SharedUI';

interface StudentOnboardingScreenProps {
  lang: Language;
  defaultName: string;
  defaultPhotoURL: string;
  onComplete: (displayName: string, photoURL: string, accessCode: string) => Promise<void>;
  onSignOut: () => void;
}

export const StudentOnboardingScreen: React.FC<StudentOnboardingScreenProps> = ({
  lang,
  defaultName,
  defaultPhotoURL,
  onComplete,
  onSignOut,
}) => {
  const [displayName, setDisplayName] = useState(defaultName);
  const [photoURL, setPhotoURL] = useState(defaultPhotoURL || TRANSPARENT_AVATAR_PRESETS[0].url);
  const [processingPhoto, setProcessingPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Popup modal state for teacher-issued access code
  const [showCodeModal, setShowCodeModal] = useState(true);
  const [codeInput, setCodeInput] = useState('');
  const [verifiedCode, setVerifiedCode] = useState('');
  const [codeVerifying, setCodeVerifying] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);

  const mapCodeErrorMessage = (err: unknown): string => {
    const raw = err instanceof Error ? err.message : String(err);
    if (raw === 'INVALID_CODE_FORMAT') {
      return lang === 'ar'
        ? 'صيغة الكود غير صحيحة. يرجى كتابة الكود باللغة الإنجليزية كما أرسلته المعلمة.'
        : 'Invalid code format. Please enter the code as sent by your teacher.';
    }
    if (raw === 'CODE_NOT_FOUND') {
      return lang === 'ar'
        ? 'الكود غير موجود أو غير صحيح. تأكد من الكود وتواصل مع المعلمة.'
        : 'This access code was not found. Please check it or contact your teacher.';
    }
    if (raw === 'CODE_DISABLED') {
      return lang === 'ar'
        ? 'هذا الكود معطّل حاليًا من قِبل المعلمة.'
        : 'This access code has been disabled by the teacher.';
    }
    if (raw === 'CODE_EXHAUSTED') {
      return lang === 'ar'
        ? 'تم استخدام هذا الكود بالكامل بالفعل. اطلب كودًا جديدًا من المعلمة.'
        : 'This access code has already reached its usage limit. Please request a new code.';
    }
    return raw || (lang === 'ar' ? 'تعذر التحقق من الكود' : 'Failed to verify access code');
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setCodeError(null);
    const cleaned = normalizeStudentCode(codeInput);
    if (!cleaned) {
      setCodeError(
        lang === 'ar'
          ? 'يرجى إدخال الكود الذي أرسلته لك المعلمة'
          : 'Please enter the access code provided by your teacher'
      );
      return;
    }

    setCodeVerifying(true);
    try {
      const record = await verifyStudentAccessCode(cleaned);
      setVerifiedCode(record.code);
      setCodeInput(record.code);
      setShowCodeModal(false);
    } catch (err) {
      setCodeError(mapCodeErrorMessage(err));
    } finally {
      setCodeVerifying(false);
    }
  };

  const handleGallerySelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setProcessingPhoto(true);
    try {
      const compressed = await compressTransparentImageFile(file);
      setPhotoURL(compressed);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : lang === 'ar'
          ? 'تعذر قراءة الصورة المختارة'
          : 'Could not process the selected image'
      );
    } finally {
      setProcessingPhoto(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifiedCode) {
      setCodeError(
        lang === 'ar'
          ? 'يرجى إدخال كود المعلمة أولاً للمتابعة'
          : 'Please verify your teacher access code first'
      );
      setShowCodeModal(true);
      return;
    }
    if (!displayName.trim()) {
      setError(lang === 'ar' ? 'يرجى كتابة اسم الطالب' : 'Please enter your name');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      await onComplete(displayName.trim(), photoURL, verifiedCode);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (
        ['INVALID_CODE_FORMAT', 'CODE_NOT_FOUND', 'CODE_DISABLED', 'CODE_EXHAUSTED'].includes(msg)
      ) {
        setVerifiedCode('');
        setCodeError(mapCodeErrorMessage(err));
        setShowCodeModal(true);
      } else {
        setError(msg || 'Registration failed');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex items-center justify-center p-5">
      <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-7 sm:p-9 shadow-sm space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-sky-600 dark:text-sky-400 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>{t(lang, 'brandName')}</span>
            </p>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'أكمل تسجيل حسابك' : 'Complete Your Student Profile'}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {lang === 'ar'
                ? 'أرفق صورتك الشخصية من معرض جهازك واكتب اسمك للبدء.'
                : 'Attach your personal photo from your gallery and confirm your name to start.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="min-h-[40px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold flex items-center gap-1.5 shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t(lang, 'signOut')}</span>
          </button>
        </div>

        {/* Access Code Status Bar */}
        <div
          className={`rounded-2xl px-4 py-3 border flex items-center justify-between gap-3 ${
            verifiedCode
              ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70'
              : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldCheck
              className={`w-5 h-5 shrink-0 ${
                verifiedCode
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {verifiedCode
                  ? lang === 'ar'
                    ? 'تم التحقق من كود الطالب بنجاح'
                    : 'Student Access Code Verified'
                  : lang === 'ar'
                  ? 'مطلوب إدخال كود المعلمة'
                  : 'Teacher Access Code Required'}
              </p>
              {verifiedCode && (
                <p
                  dir="ltr"
                  className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 tabular-nums"
                >
                  {verifiedCode}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setCodeError(null);
              setShowCodeModal(true);
            }}
            className="min-h-[36px] px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-sky-700 dark:text-sky-300 shrink-0"
          >
            {verifiedCode
              ? lang === 'ar'
                ? 'تغيير الكود'
                : 'Change Code'
              : lang === 'ar'
              ? 'إدخال الكود'
              : 'Enter Code'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Gallery Photo Upload Stage */}
          <div className="rounded-3xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/60 p-5 flex flex-col items-center text-center gap-4">
            <div className="w-28 h-28 rounded-3xl bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 p-2 flex items-center justify-center shadow-sm overflow-hidden">
              <AvatarImage
                src={photoURL}
                alt={displayName || 'Student'}
                className="w-full h-full rounded-2xl object-cover"
              />
            </div>

            <div className="space-y-2 w-full">
              <label className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors">
                <ImagePlus className="w-5 h-5" />
                <span>
                  {processingPhoto
                    ? t(lang, 'loadingText')
                    : lang === 'ar'
                    ? 'إرفاق صورة شخصية من المعرض'
                    : 'Choose Photo from Gallery'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleGallerySelect}
                  className="hidden"
                />
              </label>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar'
                  ? 'أو اختر إحدى الشخصيات الجاهزة:'
                  : 'Or pick a character avatar:'}
              </p>

              <div className="flex items-center justify-center gap-2.5 pt-1">
                {TRANSPARENT_AVATAR_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setPhotoURL(preset.url)}
                    className={`w-12 h-12 rounded-2xl p-1 border-2 transition-colors ${
                      photoURL === preset.url
                        ? 'border-sky-500 bg-white dark:bg-slate-800'
                        : 'border-transparent bg-white/70 dark:bg-slate-800/70'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.labelEn}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Student Name */}
          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              {lang === 'ar' ? 'اسم الطالب' : 'Student Full Name'}
            </label>
            <input
              type="text"
              maxLength={80}
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={lang === 'ar' ? 'اكتب اسمك هنا...' : 'Enter your name...'}
              className="w-full min-h-[48px] px-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          {error && (
            <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-4 py-3 text-sm text-rose-700 dark:text-rose-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || processingPhoto || !displayName.trim() || !verifiedCode}
            className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            {submitting ? (
              <span>{t(lang, 'loadingText')}</span>
            ) : (
              <>
                <UserCheck className="w-5 h-5" />
                <span>
                  {lang === 'ar' ? 'إتمام التسجيل والدخول للأكاديمية' : 'Finish Registration & Start'}
                </span>
                <CheckCircle2 className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* POPUP MODAL: STUDENT ACCESS CODE VERIFICATION */}
      {showCodeModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-code-modal-title"
        >
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <KeyRound className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h2
                  id="student-code-modal-title"
                  className="text-lg font-bold text-slate-900 dark:text-white"
                >
                  {lang === 'ar' ? 'كود التفعيل من المعلمة' : 'Teacher Access Code'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {lang === 'ar'
                    ? 'التسجيل متاح لطلاب الأكاديمية فقط. أدخل الكود الذي أرسلته لك المعلمة للمتابعة.'
                    : 'Registration is exclusive to academy students. Enter the access code sent by your teacher to continue.'}
                </p>
              </div>
            </div>

            <form onSubmit={handleVerifyCode} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === 'ar' ? 'كود الطالب' : 'Student Code'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    dir="ltr"
                    autoFocus
                    maxLength={32}
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value.toUpperCase());
                      if (codeError) setCodeError(null);
                    }}
                    placeholder="NRD-XXXXX"
                    className="w-full min-h-[50px] ps-10 pe-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold tracking-widest uppercase text-center text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              {codeError && (
                <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-rose-700 dark:text-rose-200">
                  {codeError}
                </div>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  disabled={codeVerifying || !codeInput.trim()}
                  className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>
                    {codeVerifying
                      ? t(lang, 'loadingText')
                      : lang === 'ar'
                      ? 'تحقق من الكود والمتابعة'
                      : 'Verify Code & Continue'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={codeVerifying}
                  onClick={onSignOut}
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>
                    {lang === 'ar' ? 'تسجيل الخروج والعودة' : 'Sign Out & Return'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
