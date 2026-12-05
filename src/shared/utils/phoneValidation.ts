/**
 * تبدیل ارقام فارسی و عربی به لاتین و حذف فاصله‌ها برای اعتبارسنجی شماره تماس
 */
export function normalizePersianPhone(raw: string): string {
  return raw
    .trim()
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
    .replace(/[\s-]/g, '');
}

const IRAN_PHONE_REGEX = /^(\+98|0)?9\d{9}$|^0\d{2,3}\d{7,8}$/;

export function isValidIranPhone(raw: string): boolean {
  const normalized = normalizePersianPhone(raw);
  return IRAN_PHONE_REGEX.test(normalized);
}
