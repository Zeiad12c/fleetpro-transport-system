# منظومة خاصة بالنقلية — النسخة النهائية Firebase

هذه نسخة نهائية كاملة تعمل على الإنترنت عبر Firebase، مع GitHub، ومزامنة عند انقطاع الإنترنت.

## المميزات
- العنوان أعلى الموقع: **منظومة خاصة بالنقلية**
- إدارة السيارات والأشخاص
- تسجيل البنزين والزيوت والصيانة
- رفع صور الأعطال من الهاتف
- Dashboard احترافي
- تقارير طباعة PDF من المتصفح
- تحميل Excel وCSV
- ذكاء مبدئي لاكتشاف البنزين العالي وتنبيهات الزيت
- Firestore Offline Persistence للمزامنة عند رجوع الإنترنت
- جاهزة للرفع على Firebase Hosting وربط الدومين

---

## 1) إنشاء مشروع Firebase

1. ادخل: https://console.firebase.google.com
2. Create Project
3. أنشئ مشروع باسم مثل: `fleetpro-transport`
4. فعّل الخدمات:
   - Firestore Database
   - Authentication ثم Email/Password
   - Storage
   - Hosting

---

## 2) وضع إعدادات Firebase

من Firebase:
Project settings → Your apps → Web app

انسخ `firebaseConfig`.

افتح الملف:

```text
public/js/firebase-config.example.js
```

وغيّر القيم:

```js
apiKey: "PUT_API_KEY_HERE",
authDomain: "PUT_PROJECT_ID.firebaseapp.com",
projectId: "PUT_PROJECT_ID",
storageBucket: "PUT_PROJECT_ID.appspot.com",
messagingSenderId: "PUT_SENDER_ID",
appId: "PUT_APP_ID"
```

كذلك افتح:

```text
.firebaserc
```

واستبدل:

```text
PUT_YOUR_FIREBASE_PROJECT_ID
```

بـ Project ID الخاص بك.

---

## 3) التشغيل المحلي

نزّل Node.js من:

```text
https://nodejs.org
```

ثم افتح CMD داخل مجلد المشروع:

```bat
npm install -g firebase-tools
firebase login
firebase serve
```

أو:

```bat
firebase emulators:start --only hosting
```

---

## 4) النشر على Firebase

داخل مجلد المشروع:

```bat
firebase deploy
```

سيعطيك رابط مثل:

```text
https://PROJECT-ID.web.app
```

---

## 5) رفع المجلد على GitHub من الموقع الرسمي بدون أوامر

1. ادخل https://github.com
2. اضغط New Repository
3. الاسم مثل: `fleetpro-transport-system`
4. اضغط Create repository
5. اضغط Add file → Upload files
6. اسحب كل ملفات ومجلدات المشروع
7. اكتب commit message:

```text
first upload fleetpro transport system
```

8. اضغط Commit changes

---

## 6) ربط GitHub بالنشر التلقائي

بعد رفع المشروع على GitHub، افتح CMD داخل مجلد المشروع:

```bat
firebase init hosting:github
```

اختر المستودع، وبعدها أي تعديل على GitHub يتم نشره تلقائيًا.

---

## 7) إنشاء مدير أول مرة

افتح الموقع ثم اضغط:

**إنشاء مدير تجريبي**

بيانات الدخول:

```text
admin@fleetpro.local
admin123456
```

بعدها تستطيع تغييرها من Firebase Authentication.

---

## 8) ربط دومين خاص

من Firebase Console:

Hosting → Add custom domain

اكتب دومينك مثل:

```text
www.yourdomain.com
```

Firebase يعطيك سجلات DNS.

افتح لوحة شركة الدومين وأضف سجلات DNS المطلوبة.

بعدها يصبح الدخول من:

```text
https://www.yourdomain.com
```

---

## 9) ملاحظات مهمة

- لا تضع مفاتيح سرية داخل الواجهة.
- Firebase config الخاص بالويب ليس سريًا، لكن قواعد Firestore وStorage مهمة جدًا.
- القواعد الحالية تسمح للمستخدم المسجل فقط بالقراءة والكتابة.
- عند التوسع نضيف صلاحيات دقيقة للمدير والموظف.

---

## 10) التطوير القادم المقترح

- صلاحيات متقدمة لكل موظف
- إشعارات WhatsApp Cloud API
- خرائط GPS
- تقارير PDF مولدة تلقائيًا من Cloud Functions
- نسخ احتياطي تلقائي
- صفحات محاسبة ومصاريف
