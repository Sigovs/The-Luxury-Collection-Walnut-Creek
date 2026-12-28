// ** Preloader (if the #preloader div exists)
$(window).on('load', function () {
    if ($('#preloader').length) {
        $('#preloader').delay(150).fadeOut('slow', function () {
            $(this).remove();
        });
    }
});

// !! Initiate the wowjs animation library
// AOS.init({
//     duration: 1200,
// })
AOS.init({
    once: true, // Optional: only animate once
    duration: 800,
    useClassNames: true,
});
// AOS.init({ disable: 'mobile' });

$(document).on('scroll', function () {
    if ($(document).scrollTop() > 1) {
        $('header').addClass('shrink');
    } else {
        $('header').removeClass('shrink');
    }
});

$(document).ready(function(){
    $(".navbar-toggler").click(function(){
        $(".navbar-collapse").toggleClass('show', 100, "easeOutSine");
        if($(".toggle-open").hasClass('d-none')){
            $(".toggle-close").addClass('d-none');
            $(".toggle-open").removeClass('d-none');
        }else{
            $(".toggle-open").addClass('d-none');
            $(".toggle-close").removeClass('d-none');
        }
        return false;
    });
});

