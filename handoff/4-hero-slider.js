// Replaces, in the footer script, everything from "const $carousel" up to $(".news-slider"),
// plus the old runCustomAOS() function. Keep it inside the same $(document).ready().
const $carousel = $(".home-slider");

$carousel.owlCarousel({
    items: 1,
    nav: true,
    navText: ["\u2039","\u203A"],
    dots: false,
    slide: false,
    loop: true,
    margin: 0,
    slideSpeed: 300,
    paginationSpeed: 400,
    /*autoHeight: true,*/
    responsiveClass: true,
    autoplay: true,
    autoplayTimeout: 7000,
    autoplayHoverPause: false,
    animateOut: "fadeOut",
    onInitialized: onHeroSlide,
    onTranslated: onHeroSlide,
});

// Click-to-pause/play overlay for the home hero slider
let isHomeSliderPaused = false;
const $sliderWrap = $(".banner-section .slider");
const $playOverlay = $('<button type="button" class="home-slider-play-overlay" aria-label="Resume slideshow"><span>\u25B6</span></button>');
$sliderWrap.append($playOverlay);

// Toggle pause/play on banner click (stage area)
$carousel.on('click', '.owl-stage-outer', function () {
    if (isHomeSliderPaused) {
        if (!$carousel.find('.owl-item.active video').length) $carousel.trigger('play.owl.autoplay', [7000]);
        $sliderWrap.removeClass('is-paused');
        // Resume active slide video if present
        const activeVideo = $carousel.find('.owl-item.active #home-video').get(0);
        if (activeVideo && activeVideo.paused) {
            try { activeVideo.play(); } catch(e) {}
        }
        isHomeSliderPaused = false;
    } else {
        $carousel.trigger('stop.owl.autoplay');
        $sliderWrap.addClass('is-paused');
        // Pause active slide video if present
        const activeVideo = $carousel.find('.owl-item.active #home-video').get(0);
        if (activeVideo && !activeVideo.paused) {
            try { activeVideo.pause(); } catch(e) {}
        }
        isHomeSliderPaused = true;
    }
});

// Resume on overlay click
$playOverlay.on('click', function (e) {
    e.stopPropagation();
    if (isHomeSliderPaused) {
        if (!$carousel.find('.owl-item.active video').length) $carousel.trigger('play.owl.autoplay', [7000]);
        $sliderWrap.removeClass('is-paused');
        // Resume active slide video if present
        const activeVideo = $carousel.find('.owl-item.active #home-video').get(0);
        if (activeVideo && activeVideo.paused) {
            try { activeVideo.play(); } catch(e) {}
        }
        isHomeSliderPaused = false;
    }
});

// Video slide stays until the video ends; image slides keep the 7s autoplay
function onHeroSlide(e) {
    runCustomAOS();
    const $slider = $(e.target);
    const video = $slider.find('.owl-item.active video').get(0);
    // setTimeout: on init Owl starts its own autoplay after this callback
    setTimeout(function () {
        $slider.find('video').not(video).each(function () { this.pause(); this.currentTime = 0; });
        $slider.trigger('stop.owl.autoplay');
        if (!video) {
            if (!isHomeSliderPaused) $slider.trigger('play.owl.autoplay', [7000]);
            return;
        }
        video.onended = function () { $slider.trigger('next.owl.carousel'); };
        video.currentTime = 0;
        if (isHomeSliderPaused) return;
        const started = video.play();
        // Autoplay blocked (e.g. iOS Low Power Mode): fall back to the timer
        if (started) started.catch(function (err) {
            if (err.name === 'NotAllowedError') $slider.trigger('play.owl.autoplay', [7000]);
        });
    }, 0);
}

function runCustomAOS() {
    // Remove animations from all items
    $(".owl-item .aos-init").removeClass("aos-animate");

    // Trigger animation only on active slide
    $(".owl-item.active .aos-init").each(function () {
        const el = $(this);
        // Timeout ensures CSS transition applies after visibility
        setTimeout(() => {
            el.addClass("aos-animate");
        }, 100);
    });
}
