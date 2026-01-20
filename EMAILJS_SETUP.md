# إعداد إرسال البريد الإلكتروني عبر Gmail

## خطوات الإعداد:

### 1. إنشاء حساب EmailJS
1. اذهب إلى: https://www.emailjs.com/
2. اضغط على "Sign Up" وأنشئ حساب مجاني
3. سجل دخولك إلى Dashboard

### 2. إضافة خدمة Gmail
1. من Dashboard، اذهب إلى "Email Services"
2. اضغط "Add New Service"
3. اختر "Gmail"
4. اتبع التعليمات لتوصيل حساب Gmail الخاص بك
5. احفظ "Service ID" (مثل: service_xxxxxxx)

### 3. إنشاء Template
1. من Dashboard، اذهب إلى "Email Templates"
2. اضغط "Create New Template"
3. استخدم هذا القالب:

**Subject:** {{subject}}

**Content:**
```
رسالة جديدة من موقع البروتوفوليو

الاسم: {{from_name}}
البريد الإلكتروني: {{from_email}}
الموضوع: {{subject}}

الرسالة:
{{message}}

---
تم الإرسال من: {{from_email}}
```

4. احفظ "Template ID" (مثل: template_xxxxxxx)

### 4. الحصول على Public Key
1. من Dashboard، اذهب إلى "Account" > "General"
2. انسخ "Public Key" (مثل: xxxxxxxxxxxxxxxx)

### 5. تحديث الكود
افتح ملف `script.js` واستبدل:

1. `YOUR_PUBLIC_KEY` بـ Public Key الخاص بك
2. `YOUR_SERVICE_ID` بـ Service ID الخاص بك
3. `YOUR_TEMPLATE_ID` بـ Template ID الخاص بك

مثال:
```javascript
emailjs.init("abc123xyz456"); // Public Key
emailjs.send('service_abc123', 'template_xyz456', {...});
```

### 6. اختبار الإرسال
1. افتح الموقع في المتصفح
2. املأ نموذج الاتصال
3. اضغط "إرسال الرسالة"
4. تحقق من بريدك الإلكتروني (adam2652009voda@gmail.com)

## ملاحظات:
- الحساب المجاني يسمح بـ 200 رسالة شهرياً
- تأكد من أن Gmail متصل بشكل صحيح
- يمكنك تخصيص Template حسب رغبتك

