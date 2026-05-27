    const header = document.getElementById('header');
    const menuBtn = document.getElementById('menuBtn');
    const links = document.getElementById('links');
    const backTop = document.getElementById('backTop');
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');
    const counters = document.querySelectorAll('[data-count]');
    const revealElements = document.querySelectorAll('.reveal');

    menuBtn.addEventListener('click', () => {
      links.classList.toggle('open');
      menuBtn.textContent = links.classList.contains('open') ? '×' : '☰';
    });

    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        menuBtn.textContent = '☰';
      });
    });

    let countersStarted = false;

    function animateCounters() {
      if (countersStarted || counters.length === 0) return;
      if (counters[0].getBoundingClientRect().top > window.innerHeight - 120) return;

      countersStarted = true;

      counters.forEach(counter => {
        const target = Number(counter.dataset.count);
        let current = 0;
        const increment = target / 70;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current);
          }
        }, 20);
      });
    }

    function revealOnScroll() {
      revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 90) {
          element.classList.add('active');
        }
      });
    }

    function handleScroll() {
      header.classList.toggle('scrolled', window.scrollY > 40);
      backTop.classList.toggle('show', window.scrollY > 500);
      revealOnScroll();
      animateCounters();
    }

    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    bookingForm.addEventListener('submit', event => {
      event.preventDefault();

      const formData = new FormData(bookingForm);
      const payload = Object.fromEntries(formData.entries());

      console.log('English Class Booking:', payload);

      formMessage.classList.add('show');
      bookingForm.reset();

      setTimeout(() => {
        formMessage.classList.remove('show');
      }, 4500);
    });

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('load', handleScroll);