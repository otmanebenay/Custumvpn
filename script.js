(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    }));
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
        menuButton.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      }
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const backToTop = document.querySelector('.back-to-top');
  const updateTopButton = () => backToTop?.classList.toggle('visible', window.scrollY > 500);
  window.addEventListener('scroll', updateTopButton, { passive: true });
  updateTopButton();
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.querySelectorAll('.faq-list details').forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        document.querySelectorAll('.faq-list details').forEach(other => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });

  const progressBar = document.querySelector('.reading-progress span');
  const updateReadingProgress = () => {
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = progress + '%';
  };
  window.addEventListener('scroll', updateReadingProgress, { passive: true });
  window.addEventListener('resize', updateReadingProgress);
  updateReadingProgress();

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton && nav) {
      menuButton.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      menuButton.focus();
    }
  });

  const demoContent = {
    tasks: { label:'01 / اكتشف الفرص', title:'كل يوم، فرصة جديدة.', description:'تصفح المهام المتاحة، اقرأ تفاصيلها، واختر ما يناسبك. تختلف النقاط حسب المهمة وشروطها.', note:'لا تُعتمد النقاط إلا بعد التحقق من إنجاز المهمة.', screen:'<div class="demo-greeting">المهام المتاحة <small>اكتشف فرصك</small></div><div class="demo-task-row"><span class="demo-task-icon blue">▶</span><span><b>مشاهدة فيديو</b><small>مهمة حسب التوفر</small></span><strong>نقاط</strong></div><div class="demo-task-row"><span class="demo-task-icon violet">✦</span><span><b>استطلاع رأي</b><small>شارك بوجهة نظرك</small></span><strong>نقاط</strong></div><div class="demo-task-row"><span class="demo-task-icon cyan">✓</span><span><b>المهمة اليومية</b><small>افتح التطبيق يومياً</small></span><strong>+6</strong></div><div class="demo-screen-foot">تختلف المهام حسب التوفر والأهلية</div>' },
    wallet: { label:'02 / تابع رصيدك', title:'كل شيء واضح أمامك.', description:'شاهد النقاط المتاحة والمحجوزة، وتابع سجل المعاملات لمعرفة حركة رصيدك.', note:'الأرقام في هذه المعاينة توضيحية وليست بيانات حساب حقيقي.', screen:'<div class="demo-greeting">محفظتي <small>ملخص النقاط</small></div><div class="demo-balance-card"><small>النقاط المتاحة</small><b>— — —</b><span>يظهر رصيدك الحقيقي بعد تسجيل الدخول</span></div><div class="demo-wallet-line"><span>النقاط المحجوزة</span><b>—</b></div><div class="demo-wallet-line"><span>سجل النقاط</span><b>عرض السجل ←</b></div><div class="demo-screen-foot">رصيدك وسجلك في مكان واحد</div>' },
    topup: { label:'03 / استبدل نقاطك', title:'قرّب المكافأة إليك.', description:'عندما يكون لديك رصيد كافٍ، يمكنك تقديم طلب تعبئة للهاتف واختيار شركة الاتصالات والمبلغ ورقم الهاتف.', note:'طلبات التعبئة تتم معالجتها وفق الإجراءات المتاحة داخل التطبيق.', screen:'<div class="demo-greeting">تعبئة رصيد الهاتف <small>اختر شركة الاتصالات</small></div><div class="demo-operators"><span>اتصالات المغرب</span><span>Orange</span><span>inwi</span></div><div class="demo-form-line"><small>رقم الهاتف</small><b>06 XX XX XX XX</b></div><div class="demo-form-line"><small>مبلغ التعبئة</small><b>ابتداءً من 5 دراهم</b></div><div class="demo-fake-button">متابعة الطلب <span>←</span></div><div class="demo-screen-foot">معاينة توضيحية — لا يتم إرسال طلب</div>' },
    invite: { label:'04 / شارك الفرصة', title:'خلي أصحابك يكتشفوا Reward.', description:'من حسابك يمكنك مشاركة كود الدعوة الخاص بك مع الأصدقاء، ومتابعة الإحالات من داخل التطبيق.', note:'أي مكافأة إحالة تخضع لشروط البرنامج المعتمدة داخل التطبيق.', screen:'<div class="demo-greeting">دعوة الأصدقاء <small>شارك تجربتك</small></div><div class="demo-invite-card"><span>كود الدعوة الخاص بك</span><b>YOUR CODE</b><small>يظهر كودك الحقيقي داخل حسابك</small></div><div class="demo-invite-stats"><div><b>—</b><small>إجمالي الإحالات</small></div><div><b>—</b><small>الحالات المكتملة</small></div></div><div class="demo-fake-button">مشاركة الدعوة <span>↗</span></div><div class="demo-screen-foot">تابع إحالاتك من حسابك</div>' }
  };
  document.querySelectorAll('.demo-tab').forEach(button => button.addEventListener('click', () => {
    const item = demoContent[button.dataset.demo];
    if (!item) return;
    document.querySelectorAll('.demo-tab').forEach(tab => {
      const active = tab === button;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.getElementById('demo-label').textContent = item.label;
    document.getElementById('demo-title').textContent = item.title;
    document.getElementById('demo-description').textContent = item.description;
    document.getElementById('demo-note').textContent = item.note;
    document.getElementById('demo-screen-body').innerHTML = item.screen;
  }));

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();