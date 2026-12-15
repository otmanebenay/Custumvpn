# Reward Website

واجهة تعريفية عربية متجاوبة لتطبيق Reward، مبنية بـ HTML وCSS وJavaScript دون إطار عمل أو خادم خلفي.

## الملفات
- `index.html`: الصفحة الرئيسية.
- `styles.css`: التصميم المتجاوب والحركات والانتقالات.
- `script.js`: قائمة الهاتف، ظهور العناصر عند التمرير، الأسئلة الشائعة والعودة للأعلى.
- `privacy.html` و`terms.html`: صفحات السياسات الأولية.
- `favicon.svg` و`og-image.svg`: الهوية المصغرة وصورة مشاركة الرابط.

## النشر
يمكن نشر الموقع عبر GitHub Pages من إعدادات المستودع، ثم ربط النطاق `rewardapp.online` من إعدادات Pages وإضافة سجلات DNS التي يعرضها GitHub. لا يحتوي هذا المستودع على أسرار أو مفاتيح Supabase.

## قبل الإطلاق
1. أضف رابط تنزيل التطبيق الفعلي عند توفره.
2. أضف وسيلة تواصل رسمية للدعم.
3. راجع سياسة الخصوصية وشروط الاستخدام قانونياً وحدّثهما وفق مزودي العروض والكيان المشغّل.
4. تحقق من إعدادات DNS وHTTPS والنطاق المخصص بعد النشر.

Website deployment is automated through GitHub Actions on pushes to `main`.

Mobile layout refinements were added for compact screens, touch targets, safe areas, and reduced hover behavior.
