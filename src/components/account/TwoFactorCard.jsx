import React from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const maskEmail = (value) => {
  const [name, domain] = String(value || '').trim().split('@');
  if (!name || !domain) return value || '';
  return `${name.slice(0, Math.min(2, name.length))}***@${domain}`;
};

const TwoFactorCard = ({ email, twoFactorEnabled = true, emailChangedPending = false }) => {
  const { language } = useLanguage();
  const isEnglish = language === 'en';
  const enabled = Boolean(twoFactorEnabled);

  return (
    <section className="overflow-hidden rounded-[18px] border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="border-b border-gray-100 px-4 py-4 dark:border-gray-800 sm:px-5">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white">
            <Mail className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-950 dark:text-white">
              {isEnglish ? 'Two-Factor Authentication' : 'المصادقة الثنائية'}
            </h3>
            <p className="mt-1 text-xs font-medium leading-5 text-gray-600 dark:text-gray-300">
              {isEnglish
                ? 'A one-time code sent to your email is required every time you sign in.'
                : 'رمز لمرة واحدة يُرسل إلى بريدك الإلكتروني مطلوب عند كل تسجيل دخول.'}
            </p>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-3 text-sm font-semibold text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            {enabled
              ? (isEnglish ? 'Enabled and required for all accounts' : 'مفعلة ومطلوبة لجميع الحسابات')
              : (isEnglish ? 'Required at your next sign in' : 'سيتم تفعيلها عند تسجيل الدخول التالي')}
          </span>
        </div>
        <p className="mt-3 text-xs text-gray-600 dark:text-gray-300">
          {isEnglish ? 'Verification codes are sent to' : 'تُرسل رموز التحقق إلى'}{' '}
          <span className="font-bold" dir="ltr">{maskEmail(email)}</span>
        </p>
        {emailChangedPending ? (
          <p className="mt-2 text-xs text-amber-700 dark:text-amber-300">
            {isEnglish
              ? 'Save your email changes before signing in again.'
              : 'احفظ تغييرات البريد الإلكتروني قبل تسجيل الدخول مرة أخرى.'}
          </p>
        ) : null}
      </div>
    </section>
  );
};

export default TwoFactorCard;
