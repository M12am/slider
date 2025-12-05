# ⚡ البدء السريع (5 دقائق)

## الخطوة 1: جهز قاعدة البيانات

1. اذهب إلى: https://www.mongodb.com/cloud/atlas
2. أنشئ حساباً أو سجّل الدخول
3. أنشئ Cluster مجاني جديد
4. انقر "Connect" وانسخ رابط الاتصال

## الخطوة 2: حدّث .env

ضع الرابط في `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/mernproject?appName=Cluster0
JWT_SECRET=my_super_secret_key_12345
NODE_ENV=development
```

**ملاحظة**: استبدل USERNAME و PASSWORD و xxxxx

## الخطوة 3: أضف البيانات

```bash
cd backend
npm install
npm run seed
```

## الخطوة 4: شغّل التطبيق

**Backend (نافذة 1):**
```bash
cd backend
npm run dev
```

**Frontend (نافذة 2):**
```bash
cd frontend
npm install
npm start
```

## ✅ جاهز!

- التطبيق: http://localhost:3000
- API: http://localhost:5000

### بيانات الدخول:
```
Email: admin@warehouse.com
Password: Admin@123
```

---

## 🆘 إذا حدثت مشاكل

### "bad auth" error
1. تحقق من البيانات في .env
2. أضف IP في MongoDB Atlas
3. جرّب الاتصال مرة أخرى

### "Cannot find module"
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm run seed
```

### لا تظهر المنتجات
```bash
cd backend
npm run seed
```

---

**للمزيد من التفاصيل**: اقرأ [README_AR.md](./README_AR.md)
