// ปุ่มกลับขึ้นบนสุด + เผยส่วนต่าง ๆ แบบนุ่มนวล
(function(){
  const btn = document.getElementById('backToTop');
  const targets = document.querySelectorAll('.about, .work, #skills .container, #contact .container');

  // Back to top
  window.addEventListener('scroll', () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (y > 480) btn.classList.add('show'); else btn.classList.remove('show');
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal on view
  targets.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
  });
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  },{threshold:.15});
  targets.forEach(el=>io.observe(el));
})();
