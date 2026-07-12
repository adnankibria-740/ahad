// MixitUp
var mixer = mixitup('.grid-portfolio-container');
// scrollify 
$(function() {
          $.scrollify({
            section : ".example-classname",
            setHeights: false,
            updateHash: false,
            touchScroll:false,
          });
        });
// HAMBURGER MENU

function openMenu() {
    document.getElementById('nav-bar').style.height = "100vh";
}
function closeMenu() {
    document.getElementById('nav-bar').style.height = "0";
}
// Smooth Scroll 

$(function() {
    $('.menu-item a, .scroll-down a').on('click', function(){
        $('html, body').animate({
            scrollTop: $($.attr(this, 'href')).offset().top
        }, 1000);
        
        return false;
    });
});