/* Mobile nav toggle */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => navLinks.classList.toggle('show'));

/* Dropping text */
const words = Array.from(document.querySelectorAll('.dropping-texts > div'));
let i = 0;
function cycleWords() {
  words.forEach((el, idx) => {
    const active = idx === i;
    el.style.transition = 'transform .55s ease, opacity .55s ease';
    el.style.opacity = active ? '1' : '0';
    el.style.transform = active ? 'translateY(0)' : 'translateY(20px)';
    el.style.zIndex = active ? '2' : '1';
  });
  i = (i + 1) % words.length;
}
cycleWords();
setInterval(cycleWords, 1800);

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      anime({
        targets: entry.target,
        translateY:[24,0],
        opacity:[0,1],
        duration:900,
        easing:'easeOutCubic'
      });
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const canvas=document.getElementById('particles');
const ctx=canvas.getContext('2d',{alpha:true});
let w,h,stars;
function resize(){ w=canvas.width=window.innerWidth; h=canvas.height=window.innerHeight; makeStars(); }
function makeStars(){ const count=Math.min(160,Math.floor((w*h)/12000)); stars=new Array(count).fill().map(()=>({x:Math.random()*w, y:Math.random()*h, r:Math.random()*1.1+0.2, a:Math.random()*0.6+0.2, v:Math.random()*0.2+0.05})); }
function step(){
  ctx.clearRect(0,0,w,h);
  for(const s of stars){
    s.a+=(Math.random()-0.5)*0.02;
    s.a=Math.max(0.05,Math.min(0.9,s.a));
    s.y+=s.v;
    if(s.y>h+5){s.y=-5;s.x=Math.random()*w;}
    ctx.beginPath();
    ctx.globalAlpha=s.a;
    ctx.fillStyle='#ffffff';
    ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha=1;
  requestAnimationFrame(step);
}
window.addEventListener('resize',resize);
resize();
requestAnimationFrame(step);

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    const target=document.querySelector(id);
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth',block:'start'});
      target.tabIndex=-1; target.focus({preventScroll:true});
      setTimeout(()=>target.removeAttribute('tabindex'),500);
      if(navLinks.classList.contains('show')) navLinks.classList.remove('show');
    }
  });
});

emailjs.init('_7lLDHXOKtHnEIrIx'); 

const form = document.getElementById('contact-form');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = form.user_name.value.trim();
  const email = form.user_email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    alert("All fields are required!");
    return;
  }
  if (name.length > 25 || !/^[A-Za-z\s]+$/.test(name)) {
    alert("Name must be letters only and max 25 characters.");
    return;
  }
  if (message.length > 330) {
    alert("Message cannot exceed 330 characters.");
    return;
  }

  emailjs.sendForm('service_gvljujr', 'template_trc7hfr', this)
    .then(() => {
      alert('Message sent successfully! 🎉');
      form.reset();
    }, (error) => {
      console.error('FAILED...', error);
      alert('Failed to send message. Please try again later.');
    });
});