/* Seiteninteraktionen */
document.addEventListener('DOMContentLoaded', () => {
    // Desktop uses the dedicated menu route; mobile retains its existing home section.
    const desktopMenuQuery = window.matchMedia('(min-width: 768px)');
    document.querySelectorAll('[data-mobile-menu-href]').forEach(link => {
      const desktopHref = link.getAttribute('href');
      const updateMenuHref = () => {
        link.setAttribute('href', desktopMenuQuery.matches ? desktopHref : link.dataset.mobileMenuHref);
      };
      updateMenuHref();
      desktopMenuQuery.addEventListener('change', updateMenuHref);
    });

    // Old shared home links still reach the menu after the desktop move.
    const homeMenu = document.querySelector('.home-menu');
    function followLegacyMenuLink() {
      if (!homeMenu || !desktopMenuQuery.matches) return;
      const hash = window.location.hash;
      if (hash !== '#menu' && !homeMenu.querySelector(`[id="${CSS.escape(hash.slice(1))}"]`)) return;
      if (!hash) return;
      const target = hash.startsWith('#tab-') ? hash.replace('#tab-', '#') : '';
      window.location.replace(new URL('speisekarte/' + target, window.location.href).href);
    }
    followLegacyMenuLink();
    window.addEventListener('hashchange', followLegacyMenuLink);
    desktopMenuQuery.addEventListener('change', followLegacyMenuLink);

    // The browser handles scrolling and the CSS motion preference.
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top');

    function updateScrollState() {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
      const revealPoint = Math.min(window.innerHeight * 0.65, 620);
      backToTopBtn?.classList.toggle('is-visible', desktopMenuQuery.matches && window.scrollY > revealPoint);
    }

    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    updateScrollState();

    backToTopBtn?.addEventListener('click', () => {
      document.getElementById('main-content')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    });

    // Mobile hamburger navigation
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    function closeMobileMenu() {
      if (!navbar || !mobileMenuToggle) return;
      navbar.classList.remove('mobile-menu-open');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileMenuToggle.setAttribute('aria-label', 'Menü öffnen');
    }

    function toggleMobileMenu() {
      if (!navbar || !mobileMenuToggle) return;
      const isOpen = navbar.classList.toggle('mobile-menu-open');
      mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
    }

    if (mobileMenuToggle && mobileMenu) {
      mobileMenuToggle.addEventListener('click', toggleMobileMenu);
      mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
      });
      function closeOutsideMenu(event) {
        if (navbar.classList.contains('mobile-menu-open')
            && !mobileMenu.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
          closeMobileMenu();
        }
      }
      document.addEventListener('click', closeOutsideMenu);
      document.addEventListener('focusin', closeOutsideMenu);
      desktopMenuQuery.addEventListener('change', closeMobileMenu);
    }

    // Gallery focus weighting
    // The centered image is highlighted automatically. Neighboring cards scale
    // continuously according to their distance from the carousel center.
    const galleryTrack = document.querySelector('#gallery .gallery-mobile-carousel');

    if (galleryTrack) {
      const galleryItems = [...galleryTrack.querySelectorAll(':scope > .gallery-item')];
      const galleryIndicator = document.querySelector('#gallery .gallery-scroll-indicator');
      const nativeGalleryMarkersSupported = typeof CSS !== 'undefined'
        && typeof CSS.supports === 'function'
        && CSS.supports('selector(::scroll-marker)');
      const galleryIndicatorDots = !nativeGalleryMarkersSupported
        && galleryIndicator
        && galleryItems.length > 1
        ? galleryItems.map((_, index) => {
            const dot = document.createElement('span');
            dot.className = 'gallery-scroll-indicator__dot';
            dot.dataset.galleryIndex = String(index);
            galleryIndicator.appendChild(dot);
            return dot;
          })
        : [];
      let galleryFrame = 0;
      let galleryFocusInitialized = false;
      let closestIndex = 0;

      function markGalleryImageReady(item, image) {
        let finished = false;

        const reveal = () => {
          if (finished) return;
          finished = true;

          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              item.classList.add('is-image-ready');
              requestGalleryFocusUpdate();
            });
          });
        };

        const decodeThenReveal = () => {
          if (typeof image.decode === 'function') {
            image.decode().then(reveal).catch(reveal);
          } else {
            reveal();
          }
        };

        if (image.complete && image.naturalWidth > 0) {
          decodeThenReveal();
        } else {
          image.addEventListener('load', decodeThenReveal, { once: true });
          image.addEventListener('error', reveal, { once: true });
        }
      }

      function updateGalleryFocus() {
        galleryFrame = 0;

        const trackRect = galleryTrack.getBoundingClientRect();
        const trackCenter = trackRect.left + (trackRect.width / 2);
        const firstWidth = galleryItems[0]?.getBoundingClientRect().width || trackRect.width;
        const influenceDistance = Math.max(firstWidth * 1.15, trackRect.width * 0.58);

        let closestItem = null;
        let closestDistance = Number.POSITIVE_INFINITY;

        galleryItems.forEach((item, index) => {
          const rect = item.getBoundingClientRect();
          const itemCenter = rect.left + (rect.width / 2);
          const distance = Math.abs(itemCenter - trackCenter);
          const linearFocus = Math.max(0, Math.min(1, 1 - (distance / influenceDistance)));
          const smoothFocus = linearFocus * linearFocus * (3 - (2 * linearFocus));

          item.style.setProperty('--gallery-focus', smoothFocus.toFixed(4));

          if (distance < closestDistance) {
            closestDistance = distance;
            closestItem = item;
            closestIndex = index;
          }
        });

        galleryItems.forEach(item => {
          item.classList.toggle('is-gallery-focus', item === closestItem);
        });

        galleryIndicatorDots.forEach((dot, index) => {
          dot.classList.toggle('is-active', index === closestIndex);
        });

        if (!galleryFocusInitialized) {
          galleryFocusInitialized = true;
          galleryTrack.classList.add('is-gallery-focus-ready');
        }
      }

      function requestGalleryFocusUpdate() {
        if (galleryFrame) return;
        galleryFrame = window.requestAnimationFrame(updateGalleryFocus);
      }

      galleryTrack.addEventListener('scroll', requestGalleryFocusUpdate, { passive: true });
      window.addEventListener('resize', requestGalleryFocusUpdate, { passive: true });
      window.addEventListener('orientationchange', requestGalleryFocusUpdate, { passive: true });

      if ('ResizeObserver' in window) {
        const galleryResizeObserver = new ResizeObserver(requestGalleryFocusUpdate);
        galleryResizeObserver.observe(galleryTrack);
        galleryItems.forEach(item => galleryResizeObserver.observe(item));
      }

      galleryItems.forEach(item => {
        const image = item.querySelector('img');
        if (image) markGalleryImageReady(item, image);
      });

      requestGalleryFocusUpdate();

      const galleryToggle = document.querySelector('#gallery .gallery-toggle');
      if (galleryToggle && galleryItems.length > 1 && 'IntersectionObserver' in window) {
        let visible = false;
        let paused = false;
        let timer;

        function advanceGallery() {
          const next = (closestIndex + 1) % galleryItems.length;
          // Scroll only the strip. Skip the long reverse animation on wraparound.
          galleryTrack.scrollTo({
            left: galleryItems[next].offsetLeft - galleryItems[0].offsetLeft,
            behavior: next === 0 ? 'instant' : 'auto'
          });
        }

        function scheduleGallery() {
          clearTimeout(timer);
          if (visible && !paused && !document.hidden) {
            timer = setTimeout(advanceGallery, 4000);
          }
        }

        const galleryObserver = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          scheduleGallery();
        });
        galleryObserver.observe(galleryTrack);

        // A swipe, arrow or marker selection gives the new image a full interval.
        galleryTrack.addEventListener('scroll', scheduleGallery, { passive: true });
        document.addEventListener('visibilitychange', scheduleGallery);
        galleryToggle.hidden = false;
        galleryToggle.addEventListener('click', () => {
          paused = !paused;
          galleryToggle.classList.toggle('is-playing', !paused);
          galleryToggle.setAttribute('aria-label', paused ? 'Bildwechsel starten' : 'Bildwechsel pausieren');
          scheduleGallery();
        });
      }
    }

    // Menu tabs
    const tabButtons = [...document.querySelectorAll('.tab-btn')];
    const tabPanels = [...document.querySelectorAll('.tab-content')];

    function activateTab(button, { focus = false } = {}) {
      if (!button) return;
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;

      tabButtons.forEach(tab => {
        const active = tab === button;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      tabPanels.forEach(candidate => {
        candidate.hidden = candidate !== panel;
        candidate.classList.toggle('hidden', candidate.hidden);
      });
      if (focus) button.focus();
    }

    tabButtons.forEach((button, index) => {
      button.addEventListener('click', () => activateTab(button));
      button.addEventListener('keydown', event => {
        let nextIndex = null;

        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabButtons.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabButtons.length - 1;
        if (nextIndex === null) return;

        event.preventDefault();
        activateTab(tabButtons[nextIndex], { focus: true });
      });
    });

    // Menu tabs: Swipe-Geste links/rechts wechselt Tab
    if (homeMenu) {
      const tabOrder = tabButtons.map(button => button.dataset.tab);
      let touchStartX = 0, touchStartY = 0, touchActive = false;
      homeMenu.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchActive = true;
      }, { passive: true });
      homeMenu.addEventListener('touchend', (e) => {
        if (!touchActive) return;
        touchActive = false;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        const curr = document.querySelector('.tab-btn.active')?.dataset.tab;
        if (!curr) return;
        const i = tabOrder.indexOf(curr);
        const next = i + (dx < 0 ? 1 : -1);
        if (next < 0 || next >= tabOrder.length) return;
        activateTab(tabButtons[next]);
      }, { passive: true });
    }

    document.querySelectorAll('[data-open-menu-tab]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const targetButton = tabButtons.find(button => button.dataset.tab === trigger.dataset.openMenuTab);
        activateTab(targetButton);
        targetButton?.focus({ preventScroll: true });
        homeMenu?.scrollIntoView();
      });
    });

    // Modals
    const modalIds = ['modal-impressum', 'modal-datenschutz'];
    let activeModal = null;
    let modalOpener = null;
    let previousBodyOverflow = '';

    function setPageInert(isInert) {
      [...document.body.children].forEach(element => {
        if (element.getAttribute('role') !== 'dialog') element.inert = isInert;
      });
    }

    function getModalFocusables(modal) {
      return [...modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )].filter(element => !element.hidden && element.getClientRects().length > 0);
    }

    function closeModal(id, { restoreFocus = true } = {}) {
      const modal = document.getElementById(id);
      if (!modal || modal.hidden) return;

      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.setAttribute('aria-hidden', 'true');
      modal.removeAttribute('aria-modal');
      modal.hidden = true;

      if (activeModal === modal) {
        activeModal = null;
        if (modal.matches(':target') || modal.querySelector(':target')) {
          history.replaceState(history.state, '', location.pathname + location.search);
        }
        setPageInert(false);
        document.body.style.overflow = previousBodyOverflow;

        const opener = modalOpener;
        modalOpener = null;
        if (restoreFocus && opener instanceof HTMLElement) {
          window.requestAnimationFrame(() => opener.focus());
        }
      }
    }

    function openModal(id, opener) {
      const modal = document.getElementById(id);
      if (!modal || activeModal === modal) return;

      if (activeModal) {
        closeModal(activeModal.id, { restoreFocus: false });
      }

      modalOpener = opener || document.activeElement;
      previousBodyOverflow = document.body.style.overflow;
      activeModal = modal;
      modal.hidden = false;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      modal.setAttribute('aria-hidden', 'false');
      modal.setAttribute('aria-modal', 'true');
      document.body.style.overflow = 'hidden';
      modal.querySelector('.overflow-y-auto').scrollTop = 0;
      setPageInert(true);

      window.requestAnimationFrame(() => {
        const focusTarget = getModalFocusables(modal)[0] || modal;
        focusTarget.focus();
      });
    }

    document.getElementById('open-impressum')?.addEventListener('click', event => {
      event.preventDefault();
      openModal('modal-impressum', event.currentTarget);
    });
    document.getElementById('open-datenschutz')?.addEventListener('click', event => {
      event.preventDefault();
      openModal('modal-datenschutz', event.currentTarget);
    });

    // Legal links from subpages open the matching modal after returning home.
    function openModalFromHash() {
      const modalByHash = {
        '#impressum': 'modal-impressum',
        '#datenschutz': 'modal-datenschutz',
        '#modal-datenschutz': 'modal-datenschutz'
      };
      const modalId = modalByHash[window.location.hash.toLowerCase()];
      if (modalId) openModal(modalId);
      else if (activeModal) closeModal(activeModal.id);
    }

    window.addEventListener('hashchange', openModalFromHash);
    openModalFromHash();

    modalIds.forEach(id => {
      document.getElementById(id + '-close')?.addEventListener('click', event => {
        event.preventDefault();
        closeModal(id);
      });
      document.getElementById(id + '-backdrop')?.addEventListener('click', () => closeModal(id));
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if (activeModal) closeModal(activeModal.id);
        else if (navbar.classList.contains('mobile-menu-open')) {
          closeMobileMenu();
          mobileMenuToggle.focus();
        }
        return;
      }

      if (event.key !== 'Tab' || !activeModal) return;
      const focusables = getModalFocusables(activeModal);
      if (!focusables.length) {
        event.preventDefault();
        activeModal.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Load the matching hero source and defer the Calzone poster until it is near the viewport.
    (function () {
      const videos = [...document.querySelectorAll('video[data-autoplay-video]')];
      if (!videos.length) return;
      const mobileQuery = window.matchMedia('(max-width: 767px)');
      const responsiveVideos = videos.filter(video => video.dataset.src);
      const lazyVideos = videos.filter(video => !video.dataset.src);
      const onscreenVideos = new Set();
      const loadedLazyVideos = new WeakSet();
      const manuallyPaused = new Set();

      function updatePlayback(video) {
        if (manuallyPaused.has(video) || document.hidden || !onscreenVideos.has(video) || video.classList.contains('is-video-fallback')) {
          if (!video.paused) video.pause();
        } else if (video.paused) {
          // Browsers may block autoplay. The play button remains available for a retry.
          video.play().catch(() => {});
        }
      }

      function showPosterFallback(video) {
        video.classList.add('is-video-fallback');
        const poster = video.getAttribute('poster') || video.dataset.poster;
        const parent = video.parentElement;
        if (poster && parent) {
          parent.style.backgroundImage = `url("${poster}")`;
          parent.style.backgroundSize = 'cover';
          parent.style.backgroundPosition = getComputedStyle(video).objectPosition || 'center center';
        }
      }

      videos.forEach(video => {
        const button = document.querySelector(`.video-toggle[aria-controls="${video.id}"]`);
        const nativeAutoplay = video.autoplay;
        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.playsInline = true;

        function syncButton() {
          if (!button) return;
          const failed = video.classList.contains('is-video-fallback');
          const playing = !failed && !video.paused && !video.ended;
          button.hidden = failed;
          button.classList.toggle('is-playing', playing);
          button.setAttribute('aria-label', playing ? 'Video pausieren' : 'Video abspielen');
        }

        button?.addEventListener('click', () => {
          if (video.paused) manuallyPaused.delete(video);
          else manuallyPaused.add(video);
          // A source change must not let native autoplay override a manual pause.
          if (nativeAutoplay) video.autoplay = !manuallyPaused.has(video);
          updatePlayback(video);
        });
        ['loadstart', 'play', 'pause', 'ended'].forEach(event => video.addEventListener(event, syncButton));
        // Recheck visibility and manual pauses if the browser autostarts a new source.
        video.addEventListener('play', () => updatePlayback(video));
        video.addEventListener('canplay', () => updatePlayback(video));
        // Capture errors from a nested <source> as well as a direct video src.
        video.addEventListener('error', () => {
          showPosterFallback(video);
          syncButton();
        }, true);
        syncButton();
      });

      function applyResponsiveSource(video) {
        const wanted = (mobileQuery.matches && video.dataset.srcMobile)
          ? video.dataset.srcMobile
          : video.dataset.src;
        const wantedPoster = (mobileQuery.matches && video.dataset.posterMobile)
          ? video.dataset.posterMobile
          : video.dataset.poster;
        if (wantedPoster && video.getAttribute('poster') !== wantedPoster) {
          video.setAttribute('poster', wantedPoster);
        }
        if (video.getAttribute('src') === wanted) return;
        video.classList.remove('is-video-fallback');
        video.setAttribute('src', wanted);
        video.load();
        updatePlayback(video);
      }

      responsiveVideos.forEach(applyResponsiveSource);
      mobileQuery.addEventListener('change', () => responsiveVideos.forEach(applyResponsiveSource));

      function loadLazyVideo(video) {
        if (loadedLazyVideos.has(video)) return;
        loadedLazyVideos.add(video);
        if (!video.getAttribute('poster') && video.dataset.poster) {
          video.setAttribute('poster', video.dataset.poster);
        }
        video.load();
      }

      if ('IntersectionObserver' in window) {
        const preloadObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            loadLazyVideo(entry.target);
            preloadObserver.unobserve(entry.target);
          });
        }, { rootMargin: '200px 0px' });

        const playbackObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            const video = entry.target;
            if (entry.isIntersecting && entry.intersectionRatio > 0) {
              onscreenVideos.add(video);
              if (lazyVideos.includes(video)) loadLazyVideo(video);
            } else {
              onscreenVideos.delete(video);
            }
            updatePlayback(video);
          });
        }, { threshold: 0.01 });

        lazyVideos.forEach(video => preloadObserver.observe(video));
        videos.forEach(video => playbackObserver.observe(video));
      } else {
        videos.forEach(video => onscreenVideos.add(video));
        lazyVideos.forEach(loadLazyVideo);
        videos.forEach(updatePlayback);
      }

      const updateAll = () => videos.forEach(updatePlayback);
      document.addEventListener('visibilitychange', updateAll);
      ['touchstart', 'click'].forEach(eventName => {
        window.addEventListener(eventName, event => {
          if (!event.target.closest?.('.video-toggle')) updateAll();
        }, { once: true, passive: true });
      });
    })();
});
