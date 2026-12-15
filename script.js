(() => {
  const menuButton=document.querySelector('.menu-button');
  const nav=document.querySelector('.navigation');
  if(menuButton&&nav){
    menuButton.addEventListener('click',()=>{
      const open=menuButton.getAttribute('aria-expanded')==='true';
      menuButton.setAttribute('aria-expanded',String(!open));
      nav.classList.toggle('open',!open);
    });
    nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
      menuButton.setAttribute('aria-expanded','false');
      nav.classList.remove('open');
    }));
    document.addEventListener('click',event=>{
      if(!nav.contains(event.target)&&!menuButton.contains(event.target)){
        menuButton.setAttribute('aria-expanded','false');
        nav.classList.remove('open');
      }
    });
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'){
        menuButton.setAttribute('aria-expanded','false');
        nav.classList.remove('open');
      }
    });
  }

  const revealItems=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12,rootMargin:'0px 0px -30px 0px'});
    revealItems.forEach(item=>observer.observe(item));
  }else revealItems.forEach(item=>item.classList.add('is-visible'));

  const demoViews={
    tasks:{kicker:'مساحة المهام',title:'فرص جديدة بانتظارك.',description:'اختر إحدى المهام المتاحة، واطّلع على تفاصيلها قبل البدء.',rows:[['▶','purple','مشاهدة محتوى','مهمة حسب التوفر','نقاط'],['✳','blue','استطلاع رأي','شارك برأيك','نقاط'],['✓','mint','المهمة اليومية','افتح التطبيق يومياً','+6']]},
    wallet:{kicker:'محفظتك',title:'رصيدك واضح أمامك.',description:'تابع النقاط المتاحة والمحجوزة، وراجع سجل معاملاتك.',balance:true,rows:[['↗','blue','النقاط المتاحة','رصيدك الفعلي يظهر داخل حسابك','—'],['◷','purple','النقاط المحجوزة','في انتظار التحقق','—'],['▤','mint','سجل المعاملات','راجع سجل النقاط','عرض']]},
    topup:{kicker:'مكافأتك',title:'اقترب من تعبئة رصيد هاتفك.',description:'اختر شركة الاتصالات، وأدخل رقم الهاتف والمبلغ، ثم قدّم طلب التعبئة من التطبيق.',operators:true,rows:[['●','blue','اتصالات المغرب','اختر شركة الاتصالات',''],['●','mint','Orange','اختر شركة الاتصالات',''],['●','purple','inwi','اختر شركة الاتصالات','']]},
    invite:{kicker:'شارك التجربة',title:'شارك Reward مع أصدقائك.',description:'شارك رمز الدعوة الخاص بك، وتابع الإحالات من داخل حسابك.',invite:true,rows:[['↗','blue','كود الدعوة','الكود الحقيقي يظهر في حسابك',''],['＋','mint','الإحالات','تابع الحالات من التطبيق','—']]}
  };
  const demoContent=document.getElementById('demo-content');
  const renderDemo=key=>{
    const item=demoViews[key];
    if(!item||!demoContent)return;
    const rows=item.rows.map(row=>'<div class="preview-task"><span class="preview-icon '+row[1]+'">'+row[0]+'</span><span><b>'+row[2]+'</b><small>'+row[3]+'</small></span><strong>'+row[4]+'</strong></div>').join('');
    let extra='';
    if(item.balance)extra='<div class="preview-balance"><small>إجمالي النقاط</small><b>— — —</b><span>يظهر رصيدك الحقيقي بعد تسجيل الدخول</span></div>';
    if(item.operators)extra='<div class="operator-pills"><span>اتصالات المغرب</span><span>Orange</span><span>inwi</span></div><div class="preview-input">رقم الهاتف <b>06 XX XX XX XX</b></div>';
    if(item.invite)extra='<div class="invite-preview"><small>رمز الدعوة الخاص بك</small><b>YOUR CODE</b><span>يظهر رمزك الفعلي داخل حسابك</span></div>';
    demoContent.innerHTML='<div class="preview-kicker">'+item.kicker+'</div><h3>'+item.title+'</h3><p>'+item.description+'</p>'+extra+rows;
  };
  document.querySelectorAll('.demo-choice').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('.demo-choice').forEach(other=>{
      const active=other===button;
      other.classList.toggle('selected',active);
      other.setAttribute('aria-selected',String(active));
    });
    renderDemo(button.dataset.view);
  }));

  document.querySelectorAll('.faq-list details').forEach(detail=>detail.addEventListener('toggle',()=>{
    if(detail.open)document.querySelectorAll('.faq-list details').forEach(other=>{if(other!==detail)other.open=false;});
  }));
  const progress=document.querySelector('.scroll-progress span');
  const backTop=document.querySelector('.back-top');
  const updateScroll=()=>{
    const max=document.documentElement.scrollHeight-window.innerHeight;
    if(progress)progress.style.width=(max>0?window.scrollY/max*100:0)+'%';
    if(backTop)backTop.classList.toggle('visible',window.scrollY>450);
  };
  window.addEventListener('scroll',updateScroll,{passive:true});
  window.addEventListener('resize',updateScroll);
  updateScroll();
  backTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  const year=document.getElementById('year');
  if(year)year.textContent=new Date().getFullYear();
})();