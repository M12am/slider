# 📦 نظام إدارة المخزن الذكي

نظام متكامل لإدارة المنتجات وتتبع المخزون مع واجهة عصرية وآمنة.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)

---

## ✨ الميزات الرئيسية

✅ **المصادقة الآمنة**
- تسجيل دخول وتسجيل
- دخول كزائر
- إدارة الأدوار (مدير، مدير مخزن، موظف)

✅ **إدارة المنتجات**
- إضافة وتعديل وحذف المنتجات
- معلومات شاملة لكل منتج
- تتبع الفئات والأسعار

✅ **إدارة المخزون**
- تتبع الكميات تلقائياً
- تنبيهات المخزون المنخفض
- سجل كامل للعمليات

✅ **التقارير والتصدير**
- تصدير إلى PDF
- تصدير إلى Excel
- إحصائيات فورية

✅ **الواجهة الحديثة**
- تصميم متجاوب (Responsive)
- ألوان عصرية
- تأثيرات سلسة

---

## 🛠️ المتطلبات

- **Node.js** v14+
- **npm** أو **yarn**
- **MongoDB Atlas** (قاعدة بيانات سحابية مجانية)

---

## 📖 البدء السريع

### 1️⃣ استنساخ المشروع

```bash
git clone <repository-url>
cd warehouse-management
```

### 2️⃣ تثبيت المتطلبات

```bash
# Backend
cd backend
npm install

# Frontend (في مجلد جديد)
cd ../frontend
npm install
```

### 3️⃣ إعداد MongoDB

1. اذهب إلى [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. أنشأ حساباً مجانياً
3. أنشئ Cluster جديد
4. احصل على رابط الاتصال

### 4️⃣ تكوين البيانات

قم بإنشاء ملف `.env` في `backend/`:

```bash
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/mernproject?appName=Cluster0
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```

**⚠️ استبدل:**
- `username` اسم مستخدم MongoDB
- `password` كلمة مرور MongoDB
- `cluster.xxxxx` اسم الـ cluster الخاص بك

### 5️⃣ إضافة البيانات الافتراضية

```bash
cd backend
npm run seed
```

سيضيف هذا:
- 3 مستخدمين افتراضيين
- 10 منتجات تجريبية

### 6️⃣ تشغيل التطبيق

**Backend:**
```bash
cd backend
npm run dev
```
الخادم سيعمل على: `http://localhost:5000`

**Frontend (في نافذة ترمينال جديدة):**
```bash
cd frontend
npm start
```
التطبيق سيفتح على: `http://localhost:3000`

---

## 🔐 بيانات تسجيل الدخول

بعد تشغيل `npm run seed`:

| البريد | كلمة المرور | الدور |
|-------|-----------|------|
| `admin@warehouse.com` | `Admin@123` | مدير النظام (Full Access) |
| `manager@warehouse.com` | `Manager@123` | مدير المخزن |
| `staff@warehouse.com` | `Staff@123` | موظف المخزن |

---

## 📁 هيكل المشروع

```
warehouse-management/
├── backend/
│   ├── config/
│   │   └── db.js              # إعدادات قاعدة البيانات
│   ├── models/
│   │   ├── User.js            # نموذج المستخدم
│   │   ├── Product.js         # نموذج المنتج
│   │   └── Inventory.js       # نموذج المخزون
│   ├── routes/
│   │   ├── auth.js            # مسارات المصادقة
│   │   ├── products.js        # مسارات المنتجات
│   │   └── inventory.js       # مسارات المخزون
│   ├── middleware/
│   │   └── auth.js            # التحقق من التوكن
│   ├── scripts/
│   │   ├── seedDB.js          # إضافة بيانات
│   │   └── seedDB.local.js    # للـ MongoDB محلي
│   ├── server.js              # الخادم الرئيسي
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.js        # الصفحة الرئيسية
│   │   │   ├── Login.js       # تسجيل الدخول
│   │   │   ├── Register.js    # التسجيل
│   │   │   └── Dashboard.js   # لوحة التحكم
│   │   ├── components/
│   │   │   ├── ProductList.js
│   │   │   ├── AddProduct.js
│   │   │   └── InventoryLog.js
│   │   ├── services/
│   │   │   ├── api.js         # API calls
│   │   │   └── exportUtils.js # تصدير البيانات
│   │   ├── context/
│   │   │   └── AuthContext.js # إدارة المصادقة
│   │   └── App.js             # التطبيق الرئيسي
│   └── package.json
│
├── SETUP.md                   # دليل الإعداد
├── TROUBLESHOOTING.md         # حل المشاكل
└── README_AR.md              # هذا الملف
```

---

## 🚀 الأوامر المتاحة

### Backend

```bash
npm run dev      # تشغيل الخادم مع nodemon
npm start        # تشغيل الخادم
npm run seed     # إضافة بيانات افتراضية
```

### Frontend

```bash
npm start        # تشغيل التطبيق
npm run build    # بناء الإنتاج
npm run test     # تشغيل الاختبارات
```

---

## 🛡️ الأمان

- ✅ التشفير (bcryptjs) لكلمات المرور
- ✅ التوكن (JWT) للمصادقة
- ✅ التحقق من الصلاحيات
- ✅ حماية CORS

⚠️ **ملاحظات الأمان:**
- لا تشارك ملف `.env`
- غيّر `JWT_SECRET` في الإنتاج
- استخدم HTTPS في الإنتاج
- قم بتحديث المكتبات بانتظام

---

## 📊 الإحصائيات

- **المستخدمون**: 3 أنواع من الأدوار
- **المنتجات**: دعم غير محدود
- **الفئات**: مرنة وقابلة للتخصيص
- **العمليات**: تتبع كامل للمخزون

---

## 🐛 استكشاف الأخطاء الشائعة

### "MongoDB connection failed: bad auth"

```bash
✅ الحل:
1. تأكد من صحة البيانات في .env
2. أضف عنوان IP في MongoDB Atlas → Network Access
3. جرّب الاتصال مجدداً
```

### "Cannot connect to localhost:5000"

```bash
✅ الحل:
1. تأكد من تشغيل Backend (npm run dev)
2. تحقق من البورت المستخدم
3. أعد تشغيل الخادم
```

### "منتجات لا تظهر"

```bash
✅ الحل:
1. تأكد من تشغيل npm run seed
2. تحقق من اتصال MongoDB
3. أعد تحميل الصفحة
```

لمزيد من المعلومات، انظر [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

## 📝 الترخيص

هذا المشروع مرخص تحت ISC License

---

## 👨‍💻 التطوير

هذا المشروع مبني باستخدام:

- **Backend**: Node.js + Express + MongoDB + Mongoose
- **Frontend**: React + React Router + Axios
- **أمان**: bcryptjs + JWT
- **تصدير**: jsPDF + XLSX

---

## 💡 نصائح للاستخدام

1. **البيانات الافتراضية**: استخدم بيانات الدخول الافتراضية للاختبار
2. **التصدير**: استخدم أزرار PDF و Excel لتصدير البيانات
3. **المنتجات**: أضف منتجاتك وعديلها حسب احتياجاتك
4. **المخزون**: اتبع حركات المخزون من خلال السجلات

---

## 📞 الدعم

إذا واجهت أي مشاكل أو لديك اقتراحات:

1. تحقق من [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. فتّش الـ console للأخطاء
3. تأكد من تشغيل Backend و Frontend معاً

---

## 🎉 شكراً لاستخدامك نظام إدارة المخزن!

**ابدأ الآن:**
```bash
npm run seed    # إضافة البيانات
npm run dev     # تشغيل Backend
npm start       # تشغيل Frontend
```

---

**آخر تحديث**: ديسمبر 2025
**الإصدار**: 1.0.0
