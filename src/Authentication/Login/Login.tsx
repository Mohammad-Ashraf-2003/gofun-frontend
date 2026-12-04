import styles from "./Login.module.scss";
import LoginFormPanel from "./LoginFormPanel/LoginFormPanel";

const Login = () => (
  <main className={styles.loginPage} dir="rtl">
    <div className={styles.siteShell}>
      <header className={styles.header}>
        <a className={styles.brand} href="/" aria-label="GoFun Jordan"><span className={styles.brandMark}>G</span><span><strong>GoFun Jordan</strong><small>جو فان الأردن</small></span></a>
        <nav className={styles.nav} aria-label="التنقل الرئيسي"><a href="#trips">المسارات والرحلات</a><a href="#destinations">الوجهات السياحية</a><a href="#plan">صمم رحلتك</a></nav>
        <div className={styles.headerTools}><button className={styles.language}><b>عربي</b><i /> EN</button><span className={styles.currency}>▣ &nbsp; ( د.أ JOD )</span><a className={styles.headerLogin} href="#login">تسجيل الدخول</a><span className={styles.userIcon}>♙</span></div>
      </header>
      <section className={styles.content}>
        <div className={styles.breadcrumb}>⌂ الرئيسية <span>/</span> <b>بوابة المستكشف</b></div>
        <div className={styles.security}>● &nbsp; خوادم مؤمنة بتشفير <b>bit-256</b> &nbsp; مرخص من هيئة تنشيط السياحة</div>
        <div className={styles.columns}>
          <section className={styles.authColumn} id="login"><LoginFormPanel /></section>
          <aside className={styles.communityColumn}>
            <div className={styles.communityTop}><span>◉ مجتمع مستكشفي الأردن</span><b>+ 25,000 مغامر نشط</b></div>
            <div className={styles.stats}><span><b>120+</b> مسار موثق</span><span><b>★ 4.9</b> تقييم الأدلاء</span><span><b>0 د.أ</b> رسوم انضمام</span></div>
            <h2>عش تفاصيل وادي رم، جبال البتراء<br />وعمّان وادي الموجب.</h2>
            <blockquote><b>ر ش</b> منصة GoFun غيرت طريقتنا في استكشاف دروب عجلون ومخيمات وادي رم، كل الحجوزات والخرائط بدون إنترنت سهلت الرحلة!<footer>رزان الشامي · مستكشف معتمد 2024</footer></blockquote>
            <section className={styles.benefits}><h3>✧ مزايا عضوية حساب <b>GoFun</b></h3><div><article><b>⌁ مخطط مسارات ذكي</b><p>تخصيص كامل وفق ميزانيتك ووقتك.</p></article><article><b>☑ تذاكر بدون إنترنت</b><p>حفظ البطاقات الإلكترونية في عمق الوديان.</p></article><article><b>⌑ خصومات GoFun Pass</b><p>وفر حتى 25% على معدات التخييم.</p></article><article><b>SOS أمان ودعم ميداني</b><p>تتبع مسار الطوارئ وربط مع الأمن السياحي.</p></article></div></section>
          </aside>
        </div>
        <div className={styles.contact}><span>⌖ عمّان، شارع الرينبو • وادي رم • وادي موسى &nbsp; خدمة المسافرين: +962 6 500 0000</span><span>شركاء المغامرة: الجمعية الملكية لحماية الطبيعة، درب الأردن Jordan Trail</span></div>
      </section>
      <footer className={styles.footer}><section><div className={styles.brand}><span className={styles.brandMark}>G</span><strong>GoFun Jordan</strong></div><p>منصتكم الأولى لاستكشاف معالم الأردن الساحرة من البتراء حتى شواطئ البحر الميت والعقبة.</p><b>✧ معتمد سياحياً في الأردن</b></section><section><h3>روابط سريعة</h3><p>رحلات المغامرة والتسلق<br />المواقع الأثرية والطبيعية<br />بناء جدول سياحي</p></section><section><h3>الدعم والأمان</h3><p className={styles.emergency}>✱ طوارئ الأردن (911)</p><p>خدمة العملاء على مدار 24 ساعة<br />إرشادات السلامة في المسارات الصحراوية</p></section><section><h3>الاعتمادات والدفع</h3><p>بوابة دفع موثوقة بالدينار الأردني ومعتمدة من البنوك المحلية.</p><b className={styles.guarantee}>100% ضمان تجربة سياحية آمنة</b></section><small>© 2025 GoFun Jordan. جميع الحقوق محفوظة لهيئة السياحة والشركاء المحليين.</small></footer>
    </div>
  </main>
);

export default Login;
