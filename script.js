/* ============================================
   TJKT LANDING PAGE — script.js
   Interactions, scroll animations, terminal easter egg
   ============================================ */

// ============ SCROLL REVEAL ============
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  }
);

document.querySelectorAll('.reveal, .reveal-delay').forEach((el) => {
  revealObserver.observe(el);
});

// ============ ACTIVE NAV HIGHLIGHT ============
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = '#00f5ff';
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => navObserver.observe(section));

// ============ TERMINAL EASTER EGG ============
const terminalOutput = document.getElementById('terminal-output');

const terminalLines = [
  { text: 'PING future.me (192.168.1.1): 56 bytes of data', color: '#9ca3af', delay: 600 },
  { text: '64 bytes: icmp_seq=0 ttl=64 time=0.1 ms', color: '#9ca3af', delay: 1200 },
  { text: '64 bytes: icmp_seq=1 ttl=64 time=0.1 ms', color: '#9ca3af', delay: 1800 },
  { text: '--- future.me ping statistics ---', color: '#9ca3af', delay: 2400 },
  { text: '3 packets transmitted, 3 received, 0% packet loss', color: '#9ca3af', delay: 3000 },
  { text: 'round-trip avg = 0.1 ms', color: '#9ca3af', delay: 3500 },
  { text: '', color: '', delay: 4000 },
  { text: '$ traceroute success.me', color: '#ffffff', delay: 4500 },
  { text: '1  kerja-keras.local  (10.0.0.1)  1 ms', color: '#00c8d7', delay: 5200 },
  { text: '2  belajar-terus.local  (10.0.0.2)  2 ms', color: '#00c8d7', delay: 5900 },
  { text: '3  sertifikasi.local  (10.0.0.3)  3 ms', color: '#00c8d7', delay: 6600 },
  { text: '4  karir-impian.success.me  (10.0.0.4)  4 ms ✓', color: '#28ca41', delay: 7400 },
  { text: '', color: '', delay: 8000 },
  { text: '$ echo "Kamu bisa mencapainya!"', color: '#ffffff', delay: 8500 },
  { text: 'Kamu bisa mencapainya!', color: '#ffb800', delay: 9200 },
  { text: '$ _', color: '#00f5ff', delay: 9800, cursor: true },
];

// Run terminal animation when section is visible
const motivasiSection = document.getElementById('motivasi');
let terminalStarted = false;

const terminalObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !terminalStarted) {
        terminalStarted = true;
        runTerminal();
      }
    });
  },
  { threshold: 0.3 }
);

if (motivasiSection) terminalObserver.observe(motivasiSection);

function runTerminal() {
  terminalLines.forEach((line) => {
    setTimeout(() => {
      if (!terminalOutput) return;

      if (line.text === '') {
        const spacer = document.createElement('div');
        spacer.style.height = '4px';
        terminalOutput.appendChild(spacer);
        return;
      }

      const lineEl = document.createElement('div');
      lineEl.style.color = line.color || '#9ca3af';
      lineEl.style.opacity = '0';
      lineEl.style.transform = 'translateX(-8px)';
      lineEl.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

      if (line.cursor) {
        lineEl.innerHTML = `<span style="color:#9ca3af">$ </span><span class="terminal-cursor"></span>`;
      } else {
        lineEl.textContent = line.text;
      }

      terminalOutput.appendChild(lineEl);
      terminalOutput.scrollTop = terminalOutput.scrollHeight;

      // Trigger animation
      requestAnimationFrame(() => {
        setTimeout(() => {
          lineEl.style.opacity = '1';
          lineEl.style.transform = 'translateX(0)';
        }, 20);
      });
    }, line.delay);
  });
}

// ============ NAVBAR SCROLL STYLE ============
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.style.borderBottomColor = 'rgba(0, 245, 255, 0.12)';
  } else {
    navbar.style.borderBottomColor = 'rgba(0, 245, 255, 0.08)';
  }
});

// ============ SMOOTH SCROLL FOR NAV LINKS ============
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============ MAPEL CARD HOVER SOUND (subtle visual pulse) ============
const mapelCards = document.querySelectorAll('.mapel-card');
mapelCards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    card.style.setProperty('--pulse', '1');
  });
  card.addEventListener('mouseleave', () => {
    card.style.setProperty('--pulse', '0');
  });
});

// ============ CAREER ITEM COUNTER ANIMATION ============
const careerItems = document.querySelectorAll('.career-item');
const careerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
        }, index * 80);
        careerObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

careerItems.forEach((item) => {
  item.style.opacity = '0';
  item.style.transform = 'translateX(-20px)';
  item.style.transition = 'opacity 0.5s ease, transform 0.5s ease, padding 0.25s ease, border-color 0.25s ease';
  careerObserver.observe(item);
});

// ============ FUN FACT HOVER GLOW ============
const funfactCards = document.querySelectorAll('.funfact-card');
funfactCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0, 245, 255, 0.05), rgba(5, 15, 43, 0.6))`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// ============ CHALLENGE CARD HOVER ============
const challengeCards = document.querySelectorAll('.challenge-card');
challengeCards.forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 184, 0, 0.04), rgba(9, 20, 51, 0.9))`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

// ============ TYPING EFFECT FOR HERO (optional enhancement) ============
// Subtle blinking cursor effect on hero tag
const heroTag = document.querySelector('.hero-tag');
if (heroTag) {
  setInterval(() => {
    const arrow = heroTag.querySelector('span');
    if (arrow) {
      arrow.style.opacity = arrow.style.opacity === '0' ? '1' : '0';
      arrow.style.transition = 'opacity 0.3s';
    }
  }, 800);
}

// ============ PAGE LOAD SEQUENCE ============
document.addEventListener('DOMContentLoaded', () => {
  // Stagger hero elements
  const heroElements = document.querySelectorAll('.animate-fade-up');
  heroElements.forEach((el) => {
    el.style.animationFillMode = 'forwards';
  });
});
