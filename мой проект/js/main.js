// Open Future - Main JavaScript

// Animated Counter with IntersectionObserver
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const animate = () => {
    start += increment;
    if (start < target) {
      el.textContent = Math.floor(start).toLocaleString();
      requestAnimationFrame(animate);
    } else {
      el.textContent = target.toLocaleString();
    }
  };
  animate();
}

// IntersectionObserver for counters and animations
const observerOptions = { threshold: 0.3, rootMargin: '0px' };

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, observerOptions);

const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 150);
    }
  });
}, observerOptions);

// Initialize observers
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));
  document.querySelectorAll('.loop-step').forEach(el => stepObserver.observe(el));

  // Toggle functionality
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  const learnerContent = document.getElementById('learner-content');
  const supporterContent = document.getElementById('supporter-content');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      if (btn.dataset.view === 'learner') {
        learnerContent?.classList.remove('hidden');
        supporterContent?.classList.add('hidden');
      } else {
        learnerContent?.classList.add('hidden');
        supporterContent?.classList.remove('hidden');
      }
    });
  });

  // Achievement feed rotation
  const achievements = [
    { name: 'Mia from Berlin', action: 'unlocked Math module', impact: 'providing a notebook!' },
    { name: 'Carlos from Madrid', action: 'completed Science quiz', impact: 'providing 2 pencils!' },
    { name: 'Yuki from Tokyo', action: 'finished Reading level', impact: 'providing a ruler!' },
    { name: 'Emma from London', action: 'earned 50 points', impact: 'providing an eraser!' }
  ];
  
  const feedEl = document.getElementById('achievement-feed');
  let achIndex = 0;
  
  if (feedEl) {
    setInterval(() => {
      const ach = achievements[achIndex];
      feedEl.innerHTML = `
        <div class="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm animate-pulse">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#A4D4C1] to-[#FFD166] flex items-center justify-center text-white font-bold">${ach.name[0]}</div>
          <div>
            <p class="font-medium text-sm">${ach.name} ${ach.action}</p>
            <p class="text-xs text-[#FF6B7E]">${ach.impact}</p>
          </div>
        </div>`;
      achIndex = (achIndex + 1) % achievements.length;
    }, 3000);
  }
});
