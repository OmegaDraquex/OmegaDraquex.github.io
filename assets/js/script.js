document.addEventListener('DOMContentLoaded', function() {
    // Accessible Mobile Navigation Drawer (single-source-of-truth [hidden] + aria-expanded)
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (menuToggle && mobileNav) {
        const headerNav = menuToggle.closest('.site-header nav');

        const setMenuOpen = function(isOpen, restoreFocus) {
            mobileNav.hidden = !isOpen;
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
            if (!isOpen && restoreFocus) {
                menuToggle.focus();
            }
        };

        menuToggle.addEventListener('click', function() {
            setMenuOpen(mobileNav.hidden, false);
        });

        document.addEventListener('click', function(event) {
            if (!mobileNav.hidden && !event.target.closest('.site-header nav')) {
                setMenuOpen(false, false);
            }
        });

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && !mobileNav.hidden) {
                setMenuOpen(false, true);
            }
        });

        if (headerNav) {
            headerNav.addEventListener('focusout', function(event) {
                if (!mobileNav.hidden && event.relatedTarget && !headerNav.contains(event.relatedTarget)) {
                    setMenuOpen(false, false);
                }
            });
        }

        mobileNav.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                setMenuOpen(false, false);
            });
        });

        if (window.matchMedia) {
            const desktopMq = window.matchMedia('(min-width: 769px)');
            const onDesktopChange = function(e) {
                if (e.matches && !mobileNav.hidden) {
                    setMenuOpen(false, false);
                }
            };
            if (desktopMq.addEventListener) {
                desktopMq.addEventListener('change', onDesktopChange);
            }
        }
    }

    // Theme Toggle (persists override in localStorage; respects OS default until toggled)
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        const updateLabel = function(theme) {
            const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
            themeToggle.setAttribute('aria-label', label);
            themeToggle.setAttribute('title', label);
        };

        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        updateLabel(current);

        themeToggle.addEventListener('click', function() {
            const active = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = active === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
            updateLabel(next);
        });
    }

    // Click-to-Load Accessible YouTube Facade (privacy-enhanced nocookie embed + focus handoff)
    document.querySelectorAll('.yt-facade').forEach(function(btn) {
        btn.addEventListener('click', function() {
            const videoId = btn.getAttribute('data-yt-id');
            const title = btn.getAttribute('data-yt-title') || 'YouTube project video';
            if (!videoId) return;

            const iframe = document.createElement('iframe');
            iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=1';
            iframe.title = title;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            iframe.setAttribute('tabindex', '0');

            btn.replaceWith(iframe);
            iframe.focus();
        });
    });
});
