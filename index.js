// استيراد مكتبة Express
const express = require('express');
const path = require('path');

// إنشاء تطبيق Express
const app = express();
const PORT = process.env.PORT || 3000; // Render يحدد المنفذ تلقائياً

// إعدادات middleware
app.use(express.json()); // لقراءة بيانات JSON
app.use(express.urlencoded({ extended: true })); // لقراءة بيانات النماذج

// خدمة الملفات الثابتة (CSS, JS, صور) من المجلد الحالي
app.use(express.static(path.join(__dirname)));

// نقطة النهاية الرئيسية - عرض صفحة index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// مثال على نقطة نهاية API (واجهة برمجية) تعيد بيانات JSON
app.get('/api/data', (req, res) => {
    res.json({
        message: 'مرحباً من الخادم!',
        timestamp: new Date().toISOString(),
        status: 'success'
    });
});

// مثال على نقطة نهاية POST لاستقبال بيانات
app.post('/api/submit', (req, res) => {
    const { name, email } = req.body;
    console.log('بيانات مستلمة:', { name, email });
    
    res.json({
        message: 'تم استلام البيانات بنجاح!',
        received: { name, email }
    });
});

// معالجة الأخطاء 404 (صفحة غير موجودة)
app.use((req, res) => {
    res.status(404).send('الصفحة غير موجودة - 404');
});

// معالجة الأخطاء العامة
app.use((err, req, res, next) => {
    console.error('خطأ في الخادم:', err);
    res.status(500).json({
        error: 'حدث خطأ في الخادم',
        message: err.message
    });
});

// تشغيل الخادم
app.listen(PORT, () => {
    console.log(`✅ الخادم يعمل على المنفذ ${PORT}`);
    console.log(`🌐 افتح الرابط: http://localhost:${PORT}`);
    console.log(`📡 نقاط النهاية المتاحة:`);
    console.log(`   - GET  /        (عرض الصفحة)`);
    console.log(`   - GET  /api/data (بيانات JSON)`);
    console.log(`   - POST /api/submit (إرسال بيانات)`);
});
