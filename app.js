// Theme setup: respect system then allow toggle
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
document.documentElement.classList.toggle('light', prefersLight);

document.querySelector('.theme-toggle').addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  localStorage.setItem('mk-theme', document.documentElement.classList.contains('light') ? 'light' : 'dark');
});

// Persist preference if set
const saved = localStorage.getItem('mk-theme');
if (saved) document.documentElement.classList.toggle('light', saved === 'light');

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Intersection fade-in
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e => {
    if (e.isIntersecting) e.target.style.transition = 'transform .6s cubic-bezier(.25,.8,.25,1), opacity .6s', 
      e.target.style.transform = 'translateY(0)', 
      e.target.style.opacity = '1';
  });
}, {threshold: 0.14});
document.querySelectorAll('section, .project').forEach(el => {
  el.style.opacity = '0'; el.style.transform='translateY(24px)'; io.observe(el);
});

/* ===== Scroll Reveal ===== */

const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => observer.observe(el));

// Canvas animation (parallax stars)
const canvas = document.getElementById('skyCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const stars = Array.from({length: 120}, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    z: Math.random() * 2 + 0.5,
    r: Math.random() * 1.6 + 0.2
  }));

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    // gradient sky
    const g = ctx.createLinearGradient(0,0,0,canvas.height);
    g.addColorStop(0,'#0b1226'); g.addColorStop(1,'#06080d');
    ctx.fillStyle = g; ctx.fillRect(0,0,canvas.width,canvas.height);
    // stars
    stars.forEach(s=>{
      ctx.beginPath();
      ctx.fillStyle = `rgba(200,220,255,${0.5 + s.z*0.25})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fill();
      s.x += s.z * 0.3;
      if (s.x > canvas.width + 2) s.x = -2;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ===== 3D Tilt ===== */

document.querySelectorAll('.card').forEach(card => {
  card.classList.add("tilt");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height / 2) / 25;
    const rotateY = (x - rect.width / 2) / 25;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
});
