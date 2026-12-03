/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
   navToggle = document.getElementById('nav-toggle'),
   navCLose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
   navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu')
   })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navCLose) {
   navCLose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu')
   })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
   const navMenu = document.getElementById('nav-menu')
   // When we click on each nav__link, we remove the show-menu class
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== ACCORDION SKILLS ====================*/
const skillsContent = document.getElementsByClassName('skills__content'),
   skillsHeader = document.querySelectorAll('.skills__header')

function toggleSkills() {
   let itemClass = this.parentNode.className

   for (i = 0; i < skillsContent.length; i++) {
      skillsContent[i].className = 'skills__content skills__close'
   }

   if (itemClass == 'skills__content skills__close') {
      this.parentNode.className = 'skills__content skills__open'
   }
}

skillsHeader.forEach(el => {
   el.addEventListener('click', toggleSkills)
})

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll('[data-target]'),
   tabContents = document.querySelectorAll('[data-content]')

tabs.forEach(tab => {
   /* Cria um evento click em cada uma das tabs */
   tab.addEventListener('click', () => {
      /* Selecioina a lista respeciva da tab que foi clicada (#education ou #work) */
      const target = document.querySelector(tab.dataset.target)

      /* remove de todas as listas o active */
      tabContents.forEach(tabContent => {
         tabContent.classList.remove('qualification__active')
      })

      /* Adiciona na lista que foi clica o active  */
      target.classList.add('qualification__active')

      /* remove de todas as tab o active */
      tabs.forEach(tab => {
         tab.classList.remove('qualification__active')
      })

      /* Adiciona na tab clica o active */
      tab.classList.add('qualification__active')
   })
})

/*==================== SERVICES MODAL ====================*/
const modalViews =
      document.querySelectorAll('.services__modal') /* Todos os modais */,
   modalBtns =
      document.querySelectorAll(
         '.services__button'
      ) /* Todos botoes de abrir os modais */,
   modalCloses = document.querySelectorAll(
      '.services__modal-close'
   ) /* todos os botões de fechar os modais */

let modal = function (modalclick) {
   modalViews[modalclick].classList.add('active-modal')
}

modalBtns.forEach((modalBtn, i) => {
   modalBtn.addEventListener('click', () => {
      modal(i)
   })
})

modalCloses.forEach(modalCLose => {
   modalCLose.addEventListener('click', () => {
      modalViews.forEach(modalView => {
         modalView.classList.remove('active-modal')
      })
   })
})


/*==================== PORTFOLIO SWIPER ====================*/
let swiperPorfolio = new Swiper('.portfolio__container', {
    cssMode: true,
    loop: true,
    speed: 800,

    autoplay: {
        delay: 3000, // Automatically move every 3 seconds
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});


/*==================== TESTIMONIAL ====================*/
let swiperTestimonial = new Swiper('.testimonal__container', {
   loop: true,
   grabCursor: true,
   spaceBetween: 48,

   pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
   },

   breakpoints:{
      568:{
         slidesPerView: 2,
      }
   }
})


/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__menu a[href^="#"]');

function scrollActive() {
   const scrollY = window.scrollY;
   const headerHeight = document.querySelector('.header').offsetHeight;

   let currentSection = '';

   sections.forEach(section => {
      const sectionTop = section.offsetTop - headerHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
         currentSection = section.id;
      }
   });

   navLinks.forEach(link => {
      link.classList.remove('active-link');

      if (link.getAttribute('href') === `#${currentSection}`) {
         link.classList.add('active-link');
      }
   });
}

window.addEventListener('scroll', scrollActive);
window.addEventListener('load', scrollActive);
window.addEventListener('resize', scrollActive);

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader(){
   const nav = document.getElementById('header')
   // When the scroll is greater than 200 viewport height, add the scroll-header class to the header tag
   if(this.scrollY >= 80) nav.classList.add('scroll-header')
   else nav.classList.remove('scroll-header')
}

window.addEventListener('scroll', scrollHeader)

/*==================== SHOW SCROLL UP ====================*/
function scrollUp(){
   const scrollUp = document.getElementById('scroll-up');
   //when the scholl is height than 560 viewpot height, add the show-scroll clas to the tag with the scroll-up id
   if(this.scrollY >= 560) 
      scrollUp.classList.add('show-scroll')
   else
      scrollUp.classList.remove('show-scroll')
}

window.addEventListener('scroll', scrollUp)

/*==================== DARK LIGHT THEME ====================*/
// const themeButton = document.getElementById('theme-button')
// const darkTheme = 'dark-theme'
// const iconTheme = 'uil-sun'

// //Previously selected tpic (if user selected)
// const selectedTheme = localStorage.getItem('selected-theme')
// const selectedIcon = localStorage.getItem('selected-icon')

// //We obtain the current them that the interface has by validating the dark-them class
// const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
// const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'uil-moon' : 'uil-sun'

// //we validade if the user previousl chose a topic
// if(selectedTheme){
//    //If the validadetion is fulfilled, we ask what the issue was to know if we activaed or deactivated the dark-theme
//    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
//    themeButton.classList[selectedIcon === 'uil-moon' ? 'add' : 'remove'](iconTheme)
// }

// // Activate / deactivate the theme manually with the button
// themeButton.addEventListener('click', () => {
//    //Add or remove te dark / icon theme
//    document.body.classList.toggle(darkTheme)
//    themeButton.classList.toggle(iconTheme)
//    //We save the theme and the current icon that the user chose
//    localStorage.setItem('selected-theme', getCurrentTheme())
//    localStorage.setItem('selected-icon', getCurrentIcon())

// })



/*==================== DARK / LIGHT THEME ====================*/

const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';

// Previously selected theme
const selectedTheme = localStorage.getItem('selected-theme');

// Restore saved theme; default to dark for new visitors
if (selectedTheme === 'light') {
    document.body.classList.add(darkTheme);
} else {
    document.body.classList.remove(darkTheme);
}

// Update the icon according to the current theme
function updateThemeIcon() {
    const isLightMode = document.body.classList.contains(darkTheme);

    themeButton.classList.remove('uil-sun', 'uil-moon');
    themeButton.classList.add(isLightMode ? 'uil-moon' : 'uil-sun');

    themeButton.setAttribute(
        'aria-label',
        isLightMode ? 'Switch to dark mode' : 'Switch to light mode'
    );
}

updateThemeIcon();

// Theme button click
themeButton.addEventListener('click', () => {

    // Toggle theme
    document.body.classList.toggle(darkTheme);

    // Save selected theme
    const currentTheme = document.body.classList.contains(darkTheme)
        ? 'light'
        : 'dark';

    localStorage.setItem('selected-theme', currentTheme);

    // Animate icon
    themeButton.classList.add('theme-rotate');

    updateThemeIcon();

    setTimeout(() => {
        themeButton.classList.remove('theme-rotate');
    }, 650);

});



/*==================== QUALIFICATION TIMELINE PROGRESS ====================*/

// const qualificationTimeline = document.getElementById(
//    'qualificationTimeline'
// );

// const qualificationProgress = document.getElementById(
//    'qualificationProgress'
// );

// function updateQualificationProgress() {

//    if (!qualificationTimeline || !qualificationProgress) return;

//    const rect = qualificationTimeline.getBoundingClientRect();

//    const windowHeight = window.innerHeight;

//    const progress =
//       (windowHeight - rect.top) /
//       (windowHeight + rect.height);

//    const percentage = Math.min(
//       Math.max(progress * 100, 0),
//       100
//    );

//    qualificationProgress.style.width = percentage + '%';
// }

// window.addEventListener(
//    'scroll',
//    updateQualificationProgress,
//    { passive: true }
// );

// window.addEventListener(
//    'resize',
//    updateQualificationProgress
// );

// updateQualificationProgress();



/*==================== QUALIFICATION TIMELINE ANIMATION ====================*/

const qualificationTimeline = document.getElementById('qualificationTimeline');
const qualificationProgress = document.getElementById('qualificationProgress');

if (qualificationTimeline && qualificationProgress) {

    const timelineObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                // Animate once when the section becomes visible
                qualificationProgress.style.width = '88%';

                // Stop observing after the animation starts
                timelineObserver.unobserve(qualificationTimeline);
            }

        });

    }, {
        threshold: 0.25
    });

    timelineObserver.observe(qualificationTimeline);
}


/*==================== ABOUT COUNTER ANIMATION ====================*/

const aboutSection = document.querySelector('#about');
const counters = document.querySelectorAll('.counter-value');

let countersStarted = false;

function animateCounters() {
    if (countersStarted) return;

    countersStarted = true;

    counters.forEach(counter => {
        const target = Number(counter.dataset.target);
        const digits = Number(counter.dataset.digits) || 1;

        const duration = 1800;
        const startTime = performance.now();

        // Show the starting value immediately
        counter.textContent = String(0).padStart(digits, '0');

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Smooth ease-out animation
            const easedProgress = 1 - Math.pow(1 - progress, 4);

            const value = Math.round(easedProgress * target);

            counter.textContent = String(value).padStart(digits, '0');

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = String(target).padStart(digits, '0');
            }
        }

        requestAnimationFrame(updateCounter);
    });
}

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            aboutObserver.disconnect();
        }
    });
}, {
    threshold: 0.15
});

if (aboutSection) {
    aboutObserver.observe(aboutSection);
}




/* =====================================================
   SR DEVELOPER TERMINAL
   Independent interaction module
===================================================== */

(() => {
   const trigger = document.getElementById('sr-terminal-open');
   const modal = document.getElementById('sr-terminal-modal');
   const closeButton = document.getElementById('sr-terminal-close');
   const form = document.getElementById('sr-terminal-form');
   const input = document.getElementById('sr-terminal-input');
   const output = document.getElementById('sr-terminal-output');

   if (!trigger || !modal || !closeButton || !form || !input || !output) {
      return;
   }

   let commandHistory = [];
   let historyIndex = 0;
   let previousFocus = null;
   let previousOverflow = '';

   /* Available commands */
   const commands = [
      'help',
      'whoami',
      'about',
      'skills',
      'projects',
      'blogs',
      'contact',
      'socials',
      'theme',
      'dark',
      'light',
      'date',
      'clear'
   ];

   /* =====================================================
      SAFE TERMINAL OUTPUT
   ===================================================== */

   function printLine(content, className = 'sr-terminal-response') {
      const line = document.createElement('p');

      line.className = className;
      line.textContent = content;

      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
   }

   function printCommand(command) {
      const line = document.createElement('p');
      line.className = 'sr-terminal-command';

      const prefix = document.createElement('span');
      prefix.textContent = 'visitor@sr:~$ ';

      const value = document.createElement('span');
      value.textContent = command;

      line.append(prefix, value);
      output.appendChild(line);

      output.scrollTop = output.scrollHeight;
   }

   /* =====================================================
      NAVIGATION
   ===================================================== */

   function navigateTo(section) {
      closeTerminal();

      window.location.hash = section;
   }

   /* =====================================================
      OPEN TERMINAL
   ===================================================== */

   function openTerminal() {
      previousFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      document.body.style.overflow = 'hidden';

      trigger.setAttribute('aria-expanded', 'true');

      requestAnimationFrame(() => {
         input.focus();
      });
   }

   /* =====================================================
      CLOSE TERMINAL
   ===================================================== */

   function closeTerminal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');

      document.body.style.overflow = previousOverflow;

      trigger.setAttribute('aria-expanded', 'false');

      if (previousFocus && typeof previousFocus.focus === 'function') {
         previousFocus.focus();
      } else {
         trigger.focus();
      }
   }

   /* =====================================================
      HELP COMMAND
   ===================================================== */

   function showHelp() {
      printLine('Available commands:');

      commands.forEach(command => {
         printLine('  ' + command);
      });

      printLine('');
      // printLine('Theme commands:');
      // printLine('  theme         - Show current theme');
      // printLine('  theme dark    - Switch to dark mode');
      // printLine('  theme light   - Switch to light mode');
      // printLine('  theme toggle  - Toggle current theme');
      // printLine('  dark          - Dark mode shortcut');
      // printLine('  light         - Light mode shortcut');
      printLine('  theme, theme-dark, theme-light');
      // printLine('  theme dark');
      // printLine('  theme light');
      printLine('  theme-toggle');
      // printLine('  dark');
      // printLine('  light');

      printLine('');
      printLine('Tip: Use the up/down arrow keys to browse command history.');
   }

   /* =====================================================
      THEME MANAGEMENT
      Reuses existing website theme system
   ===================================================== */

   function changeTheme(targetTheme) {

      if (!['dark', 'light'].includes(targetTheme)) {
         printLine(
            'Invalid theme. Use: theme dark | theme light | theme toggle',
            'sr-terminal-response sr-terminal-error'
         );
         return;
      }

      const isLight = targetTheme === 'light';

      // Apply existing website theme class
      document.body.classList.toggle('dark-theme', isLight);

      // Save selected theme
      localStorage.setItem(
         'selected-theme',
         isLight ? 'light' : 'dark'
      );

      // Synchronize existing theme button icon
      const themeButton = document.getElementById('theme-button');

      if (themeButton) {

         themeButton.classList.remove('uil-sun', 'uil-moon');

         themeButton.classList.add(
            isLight ? 'uil-moon' : 'uil-sun'
         );

         themeButton.setAttribute(
            'aria-label',
            isLight ? 'Switch to dark mode' : 'Switch to light mode'
         );
      }

      printLine(
         `Theme successfully switched to ${targetTheme.toUpperCase()} mode.`
      );
   }

   /* =====================================================
      COMMAND EXECUTION
   ===================================================== */

   function executeCommand(rawCommand) {

      const parts = rawCommand.trim().split(/\s+/);
      const command = (parts[0] || '').toLowerCase();

      if (!command) return;

      printCommand(rawCommand);

      switch (command) {

         /* HELP */

         case 'help':
            showHelp();
            break;

         /* VISITOR INFORMATION */

         case 'whoami':
            printLine('Visitor exploring Suryajith R\'s portfolio.');
            printLine('Session: Local portfolio terminal.');
            break;

         /* ABOUT */

         case 'about':
            printLine('Suryajith R — IT Analyst & Software Developer.');
            printLine('MCA graduate, passionate about building digital experiences.');
            navigateTo('about');
            break;

         /* SKILLS */

         case 'skills':
            printLine('Exploring technical skills...');
            printLine('MERN Stack, HTML, CSS, JavaScript, Angular, Java, Python, Django, SQL and MongoDB.');
            navigateTo('skills');
            break;

         /* PROJECTS */

         case 'projects':
         case 'portfolio':
            printLine('Loading portfolio projects...');
            navigateTo('portfolio');
            break;

         /* BLOGS */

         case 'blogs':
            printLine('Opening the blogs section...');
            navigateTo('blogs');
            break;

         /* CONTACT */

         case 'contact':
            printLine('Opening contact information...');
            navigateTo('contact');
            break;

         /* SOCIAL LINKS */

         case 'socials':
            printLine('Find me on:');
            printLine('LinkedIn: linkedin.com/in/suryajithr/');
            printLine('GitHub: github.com/SuryajithR');
            printLine('X: twitter.com/suryajith_r_');
            break;

         /* THEME COMMANDS */

         case 'theme': {

            const requestedTheme = (parts[1] || '').toLowerCase();

            if (!requestedTheme) {

               const currentTheme =
                  document.body.classList.contains('dark-theme')
                     ? 'LIGHT'
                     : 'DARK';

               printLine(`Current theme: ${currentTheme}`);
               printLine('Usage: theme dark | theme light | theme toggle');

               break;
            }

            if (requestedTheme === 'toggle') {

               const targetTheme =
                  document.body.classList.contains('dark-theme')
                     ? 'dark'
                     : 'light';

               changeTheme(targetTheme);

            } else {

               changeTheme(requestedTheme);

            }

            break;
         }

         /* DARK MODE SHORTCUT */

         case 'dark':
            changeTheme('dark');
            break;

         /* LIGHT MODE SHORTCUT */

         case 'light':
            changeTheme('light');
            break;

         /* DATE */

         case 'date':
            printLine(new Date().toLocaleString());
            break;

         /* CLEAR */

         case 'clear':
            output.replaceChildren();
            break;

         /* UNKNOWN COMMAND */

         default:
            printLine(
               `Command not found: ${command}. Type "help" for available commands.`,
               'sr-terminal-response sr-terminal-error'
            );
      }

      output.scrollTop = output.scrollHeight;
   }

   /* =====================================================
      OPEN / CLOSE EVENTS
   ===================================================== */

   trigger.addEventListener('click', openTerminal);

   closeButton.addEventListener('click', closeTerminal);

   /* Close when clicking outside terminal window */

   modal.addEventListener('click', event => {

      if (event.target === modal) {
         closeTerminal();
      }

   });

   /* =====================================================
      KEYBOARD SHORTCUTS
   ===================================================== */

   document.addEventListener('keydown', event => {

      if (!modal.classList.contains('is-open')) return;

      /* Escape to close */

      if (event.key === 'Escape') {
         event.preventDefault();
         closeTerminal();
         return;
      }

      /* Keep keyboard focus inside dialog */

      if (event.key === 'Tab') {

         const focusable = modal.querySelectorAll(
            'button:not(:disabled), input:not(:disabled)'
         );

         const first = focusable[0];
         const last = focusable[focusable.length - 1];

         if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();

         } else if (
            !event.shiftKey &&
            document.activeElement === last
         ) {
            event.preventDefault();
            first.focus();
         }
      }

   });

   /* =====================================================
      FORM SUBMISSION
   ===================================================== */

   form.addEventListener('submit', event => {

      event.preventDefault();

      const command = input.value.trim();

      if (!command) return;

      commandHistory.push(command);

      historyIndex = commandHistory.length;

      executeCommand(command);

      input.value = '';

      if (modal.classList.contains('is-open')) {
         input.focus();
      }

   });

   /* =====================================================
      COMMAND HISTORY
   ===================================================== */

   input.addEventListener('keydown', event => {

      if (event.key === 'ArrowUp') {

         event.preventDefault();

         if (historyIndex > 0) {

            historyIndex--;

            input.value = commandHistory[historyIndex];

         }

      }

      if (event.key === 'ArrowDown') {

         event.preventDefault();

         if (historyIndex < commandHistory.length - 1) {

            historyIndex++;

            input.value = commandHistory[historyIndex];

         } else {

            historyIndex = commandHistory.length;

            input.value = '';

         }

      }

   });

   /* =====================================================
      TERMINAL LAUNCHER VISIBILITY
      Visible only in Hero section
      Disappears before next section enters
   ===================================================== */

   const heroSection = document.getElementById('home');

   if (heroSection) {

      function updateTerminalVisibility() {

         const heroBottom =
            heroSection.getBoundingClientRect().bottom;

         // Adjust this value to control disappearance timing
         const hidePoint = window.innerHeight * 0.85;

         trigger.classList.toggle(
            'is-hidden',
            heroBottom <= hidePoint
         );

      }

      window.addEventListener(
         'scroll',
         updateTerminalVisibility,
         { passive: true }
      );

      window.addEventListener(
         'resize',
         updateTerminalVisibility
      );

      updateTerminalVisibility();

   } else {

      trigger.classList.add('is-hidden');

   }

})();




/* =========================================
   PORTFOLIO EASTER EGGS
========================================= */

(() => {
    const messages = {
        konami: {
            title: 'Secret unlocked!',
            text: 'You found the hidden developer achievement. Curiosity looks good on you.',
            icon: '✦'
        },
        availability: {
            title: 'Achievement unlocked!',
            text: 'You discovered a little secret. Thanks for exploring my portfolio!',
            icon: '🏆'
        },
        profile: {
            title: 'A little more about me',
            text: 'Behind every line of code is a curious mind and a lot of coffee.',
            icon: '☕'
        },
        footer: {
            title: 'You found the hidden note!',
            text: 'Thanks for making it all the way down here. Keep exploring and stay curious.',
            icon: '✦'
        }
    };

    let toast;
    let hideTimer;
    let availabilityClicks = 0;
    let footerClicks = 0;

    function showSecret(type) {
        const message = messages[type];
        if (!message) return;

        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'sr-secret-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }

        toast.innerHTML = `
            <span class="sr-secret-icon">${message.icon}</span>
            <strong>${message.title}</strong>
            <p>${message.text}</p>
        `;

        toast.classList.add('is-visible');

        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 4000);
    }

    // 1. Konami code: ↑ ↑ ↓ ↓ ← → ← → B A
    const konamiSequence = [
        'ArrowUp', 'ArrowUp',
        'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight',
        'ArrowLeft', 'ArrowRight',
    ];

    let konamiPosition = 0;

    document.addEventListener('keydown', (event) => {
        // Don't trigger while typing in an input or terminal.
        if (
            event.target.matches('input, textarea, select') ||
            event.target.isContentEditable
        ) return;

        const key = event.key.length === 1
            ? event.key.toLowerCase()
            : event.key;

        if (key === konamiSequence[konamiPosition]) {
            konamiPosition++;

            if (konamiPosition === konamiSequence.length) {
                showSecret('konami');
                konamiPosition = 0;
            }
        } else {
            konamiPosition = key === konamiSequence[0] ? 1 : 0;
        }
    });

    // 2. Click the hero availability indicator five times.
    const availability = document.querySelector('#home .home__status-dot');

    availability?.addEventListener('click', () => {
        availabilityClicks++;

        if (availabilityClicks >= 5) {
            showSecret('availability');
            availabilityClicks = 0;
        }
    });

    // 3. Double-click the profile card.
    const profileCard = document.querySelector('.hero__image-frame');

    profileCard?.addEventListener('dblclick', () => {
        showSecret('profile');
    });

    // 4. Click the footer copyright five times.
    const copyright = document.querySelector('.footer__copy');

    copyright?.addEventListener('click', () => {
        footerClicks++;

        if (footerClicks >= 5) {
            showSecret('footer');
            footerClicks = 0;
        }
    });
})();



/* =====================================================
   SEASONAL GREETING + TERMINAL VISIBILITY
   Both disappear together when scrolling past the hero.
===================================================== */

(() => {
    const heroSection = document.getElementById('home');
    const terminalButton = document.getElementById('sr-terminal-open');
    const seasonalGreeting = document.querySelector('.seasonal-greeting');

    if (!heroSection || !terminalButton) return;

    function updateFloatingVisibility() {

        const heroBottom = heroSection.getBoundingClientRect().bottom;
        const hidePoint = window.innerHeight * 0.85;

        const shouldHide = heroBottom <= hidePoint;

        // Hide/show terminal button
        terminalButton.classList.toggle('is-hidden', shouldHide);

        // Hide/show seasonal greeting at exactly the same time
        if (seasonalGreeting) {
            seasonalGreeting.classList.toggle('is-hidden', shouldHide);
        }
    }

    // Check immediately when page loads
    updateFloatingVisibility();

    // Update while scrolling or resizing
    window.addEventListener('scroll', updateFloatingVisibility, {
        passive: true
    });

    window.addEventListener('resize', updateFloatingVisibility);

})();




/* FESTIVAL GREETING ANIMATIONS */

// (() => {
//   const greeting = document.querySelector('.seasonal-greeting');
//   if (!greeting) return;

//   const festival = {
//     symbols: ['✦', '✧', '✺'],
//     colors: ['#a995ff', '#ffd166', '#ffffff', '#8b7cff'],
//     interval: 7000
//   };

//   let fireworksTimer = null;

//   function isGreetingVisible() {
//     const style = window.getComputedStyle(greeting);
//     const rect = greeting.getBoundingClientRect();

//     return (
//       !greeting.classList.contains('is-hidden') &&
//       style.display !== 'none' &&
//       style.visibility !== 'hidden' &&
//       Number(style.opacity) > 0.1 &&
//       rect.width > 0 &&
//       rect.height > 0 &&
//       rect.bottom > 0 &&
//       rect.top < window.innerHeight
//     );
//   }

//   function stopFireworks() {
//     if (fireworksTimer !== null) {
//       clearInterval(fireworksTimer);
//       fireworksTimer = null;
//     }

//     document.querySelectorAll('.festival-particle').forEach(particle => {
//       particle.remove();
//     });
//   }

//   function launchCelebration() {
//     if (!isGreetingVisible()) {
//       stopFireworks();
//       return;
//     }

//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

//     const rect = greeting.getBoundingClientRect();

//     const positions = [
//       { x: rect.left + rect.width * 0.25, y: rect.top - 8 },
//       { x: rect.left + rect.width * 0.5, y: rect.top - 22 },
//       { x: rect.left + rect.width * 0.75, y: rect.top - 8 }
//     ];

//     positions.forEach((position, burstIndex) => {
//       for (let i = 0; i < 20; i++) {
//         const particle = document.createElement('span');
//         particle.className = 'festival-particle';

//         const angle = (Math.PI * 2 * i) / 20;
//         const distance = 45 + Math.random() * 45;

//         particle.textContent =
//           festival.symbols[i % festival.symbols.length];

//         particle.style.left = `${position.x}px`;
//         particle.style.top = `${position.y}px`;

//         particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
//         particle.style.setProperty('--y', `${Math.sin(angle) * distance}px`);
//         particle.style.setProperty(
//           '--particle-color',
//           festival.colors[(i + burstIndex) % festival.colors.length]
//         );

//         document.body.appendChild(particle);

//         particle.addEventListener('animationend', () => {
//           particle.remove();
//         }, { once: true });
//       }
//     });
//   }

//   function startFireworks() {
//     if (!isGreetingVisible() || fireworksTimer !== null) return;

//     launchCelebration();
//     fireworksTimer = setInterval(launchCelebration, festival.interval);
//   }

//   function syncFireworks() {
//     if (isGreetingVisible()) {
//       startFireworks();
//     } else {
//       stopFireworks();
//     }
//   }

//   // Watch for card visibility changes
//   const observer = new MutationObserver(syncFireworks);

//   observer.observe(greeting, {
//     attributes: true,
//     attributeFilter: ['class', 'style']
//   });

//   // Check whenever the user scrolls or resizes the page
//   window.addEventListener('scroll', syncFireworks, { passive: true });
//   window.addEventListener('resize', syncFireworks);

//   // Check after CSS visibility transitions finish
//   greeting.addEventListener('transitionend', syncFireworks);

//   // Initial check
//   syncFireworks();
// })();
