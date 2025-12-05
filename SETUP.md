# دليل الإعداد والتثبيت

## المتطلبات

- Node.js (v14 أو أحدث)
- MongoDB Atlas (قاعدة بيانات سحابية)
- npm أو yarn

---

## خطوات الإعداد

### 1. إعداد قاعدة البيانات (MongoDB Atlas)

1. اذهب إلى [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. أنشئ حساباً أو سجّل الدخول
3. أنشئ مشروعاً جديداً (Project)
4. أنشئ Cluster جديد
5. انقر على "Connect" وانسخ رابط الاتصال
6. استبدل `<password>` و `<username>` ببيانات المستخدم الخاص بك

---

### 2. تثبيت المتطلبات

#### Backend
```bash
cd warehouse-management/backend
npm install
```

#### Frontend
```bash
cd warehouse-management/frontend
npm install
```

---

### 3. إعداد متغيرات البيئة

#### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mernproject?appName=Cluster0
JWT_SECRET=your_jwt_secret_key_change_this
NODE_ENV=development
```

**ملاحظة مهمة:** استبدل `username` و `password` و `cluster0.xxxxx` ببيانات MongoDB الخاصة بك

---

### 4. إضافة بيانات افتراضية إلى قاعدة البيانات

```bash
cd backend
npm run seed
```

هذا سيضيف:
- **3 مستخدمين افتراضيين:**
  - مدير النظام: admin@warehouse.com / Admin@123
  - مدير المخزن: manager@warehouse.com / Manager@123
  - موظف المخزن: staff@warehouse.com / Staff@123

- **10 منتجات افتراضية** مع فئات وأسعار

---

### 5. تشغيل التطبيق

#### تشغيل Backend
```bash
cd backend
npm run dev
```
يعمل على: `http://localhost:5000`

#### تشغيل Frontend (في نافذة ترمينال جديدة)
```bash
cd frontend
npm start
```
يعمل على: `http://localhost:3000`

---

## بيانات تسجيل الدخول الافتراضية

بعد تشغيل `npm run seed`، يمكنك تسجيل الدخول باستخدام:

| البريد | كلمة المرور | الدور |
|-------|-----------|------|
| admin@warehouse.com | Admin@123 | مدير النظام |
| manager@warehouse.com | Manager@123 | مدير المخزن |
| staff@warehouse.com | Staff@123 | موظف المخزن |

---

## الميزات

✅ تسجيل الدخول والتسجيل  
✅ إدارة المنتجات  
✅ تتبع المخزون  
✅ تصدير البيانات (PDF/Excel)  
✅ لوحة تحكم متقدمة  
✅ واجهة عصرية متجاوبة  

---

## استكشاف الأخطاء

### خطأ: "MongoDB connection failed: bad auth"
- تأكد من أن بيانات الدخول صحيحة في `.env`
- تحقق من أن عنوان IP الخاص بك مسموح في MongoDB Atlas
- في MongoDB Atlas، انقر على "Network Access" وأضف عنوانك

### خطأ: "MONGODB_URI is not defined"
- تأكد من وجود ملف `.env` في مجلد backend
- تأكد من أن اسم المتغير صحيح: `MONGODB_URI`

### المنتجات لا تظهر
- تأكد من تشغيل `npm run seed` بنجاح
- تحقق من أن Backend يعمل على `http://localhost:5000`

---

## ملاحظات الأمان

⚠️ **لا تشارك بيانات الدخول مع أي شخص**  
⚠️ **لا تضع `.env` في مستودع Git**  
⚠️ **غيّر `JWT_SECRET` إلى قيمة قوية قبل النشر**

---

## الدعم والمساعدة

إذا واجهت أي مشاكل، تأكد من:
1. تثبيت جميع المتطلبات
2. صحة بيانات MongoDB
3. تشغيل كلا الـ Backend و Frontend
4. فحص console لأي رسائل خطأ
