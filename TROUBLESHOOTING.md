# حل المشاكل الشائعة

## 🔴 مشكلة: MongoDB connection failed - bad auth

### السبب
بيانات دخول MongoDB غير صحيحة أو عنوان IP غير مسموح

### الحل

#### الخطوة 1: تحقق من بيانات الدخول
- اذهب إلى [MongoDB Atlas](https://cloud.mongodb.com/)
- انقر على "Database" ثم "Clusters"
- انقر على "Connect"
- انسخ رابط الاتصال الكامل

#### الخطوة 2: تحديث .env
ضع الرابط في `backend/.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/mernproject?appName=Cluster0
```

**ملاحظة:** استبدل:
- `username` باسم المستخدم
- `password` بكلمة المرور
- `cluster.xxxxx` باسم الـ cluster الخاص بك

#### الخطوة 3: أضف عنوان IP
1. في MongoDB Atlas، انقر على "Network Access"
2. انقر على "Add IP Address"
3. اختر "Allow Access from Anywhere" (للتطوير فقط)
4. أو أضف عنوانك IP المحدد

#### الخطوة 4: جرّب مجدداً
```bash
npm run seed
```

---

## 🔴 مشكلة: Cannot find module 'scripts/seedDB.js'

### السبب
السكريبت في مكان خاطئ أو لم يتم إنشاؤه

### الحل
```bash
# تحقق من وجود المجلد والملف
ls backend/scripts/seedDB.js

# إذا لم يكن موجوداً، انسخ المسار الصحيح:
# يجب أن يكون في: warehouse-management/backend/scripts/seedDB.js
```

---

## 🔴 مشكلة: npm run seed أو npm run dev لا تعمل

### السبب
لم يتم تثبيت المتطلبات

### الحل
```bash
cd backend
npm install
npm run seed
```

---

## 🔴 مشكلة: البيانات الافتراضية لم تُضاف

### الخطوات للتحقق:
1. تأكد من أن MongoDB متصلة
2. تحقق من عدم وجود أخطاء في الـ console
3. جرّب مجدداً مع مسح قاعدة البيانات السابقة

### مسح قاعدة البيانات
إذا كنت تريد إعادة تشغيل `seed`:
```bash
# ستحذف جميع البيانات الحالية
npm run seed
```

---

## 🔴 مشكلة: Frontend لا يتصل بـ Backend

### السبب
Backend غير مشغل أو في بورت مختلف

### الحل
```bash
# تأكد من تشغيل Backend
cd backend
npm run dev
# يجب أن تراه يعمل على: http://localhost:5000

# في نافذة ترمينال أخرى، شغّل Frontend
cd frontend
npm start
# يجب أن يفتح على: http://localhost:3000
```

---

## 🔴 مشكلة: خطأ في المنتجات

### لا توجد منتجات
```bash
# أعد تشغيل السكريبت
cd backend
npm run seed
```

### المنتجات موجودة لكن بدون صور
هذا طبيعي - النظام الحالي يعمل بدون صور، فقط البيانات النصية

---

## 🔴 مشكلة: تسجيل الدخول غير عامل

### تجربة البيانات الافتراضية:
```
البريد: admin@warehouse.com
كلمة المرور: Admin@123
```

إذا لم تعمل:
1. تأكد من تشغيل `npm run seed`
2. تأكد من أن MongoDB متصلة
3. مسح الـ localStorage: اضغط F12 → Console → `localStorage.clear()`

---

## 🔴 مشكلة: خطأ CORS

### السبب
Backend و Frontend على بورتات مختلفة

### الحل
في `backend/server.js`:
```javascript
app.use(cors());
```
هذا موجود بالفعل، لكن تأكد من تشغيل Backend قبل Frontend

---

## 💡 نصائح مهمة

1. **شغّل كليهما**: دائماً شغّل Backend و Frontend معاً
2. **تحقق من الأخطاء**: افتح Developer Console (F12) للبحث عن الأخطاء
3. **أعد التحديث**: اضغط Ctrl+Shift+R لتحديث الصفحة بدون cache
4. **الأمان**: لا تشارك ملف `.env` مع أحد
5. **المنتجات**: إذا حذفت منتجاً، استخدم `npm run seed` لاستعادة البيانات

---

## 🆘 مشاكل أخرى؟

إذا واجهت مشكلة لم تُحل، جرّب:
1. حذف `node_modules` و `package-lock.json`
2. إعادة تشغيل `npm install`
3. إعادة تشغيل الكمبيوتر
4. فحص الاتصال بالإنترنت (لـ MongoDB Atlas)
