// Nav burger
const burger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    burger.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  });
  // Close menu after clicking a link (mobile UX)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      burger.querySelector('i').className = 'fa-solid fa-bars';
    });
  });
}

// FAQ accordion with accessibility (aria-expanded / aria-hidden)
function toggleFaq(btn) {
  const ans = btn.nextElementSibling;
  const isOpen = ans.classList.contains('open');

  document.querySelectorAll('.faq-answer.open').forEach(a => {
    a.classList.remove('open');
    a.setAttribute('aria-hidden', 'true');
  });
  document.querySelectorAll('.faq-btn.open').forEach(b => {
    b.classList.remove('open');
    b.setAttribute('aria-expanded', 'false');
  });

  if (!isOpen) {
    ans.classList.add('open');
    ans.setAttribute('aria-hidden', 'false');
    btn.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

/* Animated progress bars on scroll into view */
(function () {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.stat-bar-fill').forEach(b => {
          b.style.width = b.dataset.w;
        });
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  const box = document.getElementById('statBox');
  if (box) observer.observe(box);
})();

/* Hover highlight on benefit cards */
document.querySelectorAll('.ben-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    document.querySelectorAll('.ben-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
  });
});

(function () {
  var selectedStar = 0;

  /* Public: submit review */
  window.revSubmit = function () {
    var el = document.getElementById('revWriteText');
    var txt = el ? el.value.trim() : '';
    if (!selectedStar) { alert('Please pick a star rating first!'); return; }
    if (!txt) { alert('Please write a short review!'); return; }
    alert('Thank you! Your review will appear after verification.');
    if (el) el.value = '';
    selectedStar = 0;
  };

  /* Animated rating bars — triggers on scroll into view */
  function initBarAnimation() {
    var bar = document.getElementById('revSummaryBar');
    if (!bar || !window.IntersectionObserver) {
      if (bar) {
        var fills = bar.querySelectorAll('.rev-bar-fill');
        for (var i = 0; i < fills.length; i++) {
          fills[i].style.width = fills[i].getAttribute('data-w');
        }
      }
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var fills = e.target.querySelectorAll('.rev-bar-fill');
          for (var i = 0; i < fills.length; i++) {
            fills[i].style.width = fills[i].getAttribute('data-w');
          }
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    obs.observe(bar);
  }

  initBarAnimation();
})();