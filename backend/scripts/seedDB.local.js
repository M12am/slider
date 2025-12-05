const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/warehouse');
    console.log('✅ تم الاتصال بـ MongoDB محلياً');
  } catch (err) {
    console.error('❌ فشل الاتصال بـ MongoDB محلياً:', err.message);
    console.log('\n💡 نصيحة: تأكد من تشغيل MongoDB محلياً');
    console.log('📌 للعمل مع MongoDB Atlas، استخدم: npm run seed');
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Product.deleteMany({});

    const defaultUsers = [
      {
        name: 'مدير النظام',
        email: 'admin@warehouse.com',
        password: 'Admin@123',
        role: 'admin',
      },
      {
        name: 'مدير المخزن',
        email: 'manager@warehouse.com',
        password: 'Manager@123',
        role: 'manager',
      },
      {
        name: 'موظف المخزن',
        email: 'staff@warehouse.com',
        password: 'Staff@123',
        role: 'staff',
      },
    ];

    const defaultProducts = [
      {
        name: 'حاسوب محمول',
        sku: 'LAPTOP-001',
        description: 'حاسوب محمول عالي الأداء',
        quantity: 25,
        price: 1500,
        category: 'إلكترونيات',
        reorderLevel: 5,
      },
      {
        name: 'ماوس لاسلكي',
        sku: 'MOUSE-001',
        description: 'ماوس لاسلكي مريح',
        quantity: 150,
        price: 25,
        category: 'إكسسوارات',
        reorderLevel: 20,
      },
      {
        name: 'لوحة مفاتيح ميكانيكية',
        sku: 'KEYBOARD-001',
        description: 'لوحة مفاتيح ميكانيكية RGB',
        quantity: 8,
        price: 120,
        category: 'إكسسوارات',
        reorderLevel: 10,
      },
      {
        name: 'شاشة LED 27 بوصة',
        sku: 'MONITOR-001',
        description: 'شاشة LED 4K عالية الدقة',
        quantity: 45,
        price: 350,
        category: 'شاشات',
        reorderLevel: 5,
      },
      {
        name: 'كبل HDMI',
        sku: 'CABLE-HDMI-001',
        description: 'كبل HDMI 2.0 بطول 2 متر',
        quantity: 300,
        price: 10,
        category: 'كوابل',
        reorderLevel: 50,
      },
      {
        name: 'برج الكمبيوتر',
        sku: 'TOWER-001',
        description: 'برج الكمبيوتر الاحترافي',
        quantity: 12,
        price: 800,
        category: 'إلكترونيات',
        reorderLevel: 3,
      },
      {
        name: 'مكبر صوت بلوتوث',
        sku: 'SPEAKER-001',
        description: 'مكبر صوت لاسلكي عالي الجودة',
        quantity: 35,
        price: 80,
        category: 'إكسسوارات',
        reorderLevel: 10,
      },
      {
        name: 'كاميرا ويب HD',
        sku: 'WEBCAM-001',
        description: 'كاميرا ويب 1080p مع ميكروفون',
        quantity: 40,
        price: 60,
        category: 'إلكترونيات',
        reorderLevel: 8,
      },
      {
        name: 'ماسح ضوئي',
        sku: 'SCANNER-001',
        description: 'ماسح ضوئي سريع 600 DPI',
        quantity: 5,
        price: 150,
        category: 'أجهزة طرفية',
        reorderLevel: 3,
      },
      {
        name: 'طابعة ليزر',
        sku: 'PRINTER-001',
        description: 'طابعة ليزر متعددة الوظائف',
        quantity: 3,
        price: 400,
        category: 'أجهزة طرفية',
        reorderLevel: 2,
      },
    ];

    console.log('🔄 جاري إضافة المستخدمين الافتراضيين...');
    const createdUsers = await User.insertMany(defaultUsers);
    console.log(`✅ تم إضافة ${createdUsers.length} مستخدمين`);

    console.log('\n🔄 جاري إضافة المنتجات الافتراضية...');
    const createdProducts = await Product.insertMany(defaultProducts);
    console.log(`✅ تم إضافة ${createdProducts.length} منتج`);

    console.log('\n📊 ملخص البيانات الافتراضية:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n👥 بيانات تسجيل الدخول:');
    defaultUsers.forEach(user => {
      console.log(`  • البريد: ${user.email}`);
      console.log(`    كلمة المرور: ${user.password}`);
      console.log(`    الدور: ${user.role}`);
      console.log();
    });

    console.log('\n📦 عدد المنتجات:', createdProducts.length);
    const totalQuantity = createdProducts.reduce((sum, p) => sum + p.quantity, 0);
    const totalValue = createdProducts.reduce((sum, p) => sum + p.quantity * p.price, 0);
    console.log('📊 إجمالي الوحدات:', totalQuantity);
    console.log('💰 إجمالي القيمة:', `$${totalValue.toLocaleString()}`);

    console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✨ تم إعداد قاعدة البيانات بنجاح!');

    process.exit(0);
  } catch (err) {
    console.error('❌ خطأ أثناء إعداد قاعدة البيانات:', err.message);
    process.exit(1);
  }
};

seedDatabase();
