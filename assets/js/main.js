/* Mobile menu burger toggle */
(function () {
    const navigation = document.querySelector('.gh-navigation');
    if (!navigation) return;

    const burger = navigation.querySelector('.gh-burger');
    if (!burger) return;

    const setMenuState = function (isOpen) {
        navigation.classList.toggle('is-open', isOpen);
        burger.setAttribute('aria-expanded', String(isOpen));
        burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        document.documentElement.style.overflowY = isOpen ? 'hidden' : null;
    };

    burger.addEventListener('click', function () {
        setMenuState(!navigation.classList.contains('is-open'));
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
            setMenuState(false);
            burger.focus();
        }
    });

    document.addEventListener('click', function (event) {
        if (window.innerWidth >= 768 || !navigation.classList.contains('is-open')) {
            return;
        }

        if (!navigation.contains(event.target)) {
            setMenuState(false);
        }
    });
})();

/* Convert a Customize Theme YouTube URL into a looping hero embed */
(function () {
    const iframe = document.querySelector('.gh-header-video[data-youtube-url]');
    if (!iframe) return;

    const rawUrl = iframe.dataset.youtubeUrl?.trim();
    if (!rawUrl) return;

    const getYouTubeVideoId = function (urlLike) {
        try {
            const normalizedUrl = /^https?:\/\//i.test(urlLike) ? urlLike : `https://${urlLike}`;
            const url = new URL(normalizedUrl);
            const hostname = url.hostname.replace(/^www\./, '');

            if (hostname === 'youtu.be') {
                return url.pathname.split('/').filter(Boolean)[0] || null;
            }

            if (hostname.includes('youtube.com') || hostname.includes('youtube-nocookie.com')) {
                if (url.pathname === '/watch') {
                    return url.searchParams.get('v');
                }

                const segments = url.pathname.split('/').filter(Boolean);
                if (segments.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(segments[0])) {
                    return segments[1];
                }
            }
        } catch (error) {
            if (/^[\w-]{11}$/.test(urlLike)) {
                return urlLike;
            }
        }

        return null;
    };

    const videoId = getYouTubeVideoId(rawUrl);
    if (!videoId) {
        iframe.closest('.gh-header-video-wrap')?.remove();
        return;
    }

    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&playsinline=1&rel=0`;
})();

/* Add lightbox to gallery images */
(function () {
    lightbox(
        '.kg-image-card > .kg-image[width][height], .kg-gallery-image > img'
    );
})();

/* Responsive video in post content */
(function () {
    const sources = [
        '.gh-content iframe[src*="youtube.com"]',
        '.gh-content iframe[src*="youtube-nocookie.com"]',
        '.gh-content iframe[src*="player.vimeo.com"]',
        '.gh-content iframe[src*="kickstarter.com"][src*="video.html"]',
        '.gh-content object',
        '.gh-content embed',
    ];
    reframe(document.querySelectorAll(sources.join(',')));
})();

/* Turn the main nav into dropdown menu when there are more than 5 menu items */
(function () {
    dropdown();
})();

/* Infinite scroll pagination */
(function () {
    if (!document.body.classList.contains('home-template') && !document.body.classList.contains('post-template')) {
        pagination();
    }
})();

/* Responsive HTML table */
(function () {
    const tables = document.querySelectorAll('.gh-content > table:not(.gist table)');
    
    tables.forEach(function (table) {
        const wrapper = document.createElement('div');
        wrapper.className = 'gh-table';
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
    });
})();
