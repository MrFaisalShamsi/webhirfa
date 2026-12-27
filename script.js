// const scroll = new LocomotiveScroll({
//     el: document.querySelector('#main'),
//     smooth: true
// });


function page3Animation() {
    var elemC = document.querySelector("#elem-container")
    var fixed = document.querySelector("#fixed-image")

    elemC.addEventListener("mouseenter", function (e) {
        fixed.style.display = "block" ;
        fixed.style.zIndex = 999999 ;
    })

    elemC.addEventListener("mouseleave", function () {
        fixed.style.display = "none";
    });

    var elems = document.querySelectorAll(".elem");
    elems.forEach(function (e) {
        e.addEventListener("mouseenter", function () {
            var image = e.getAttribute("data-image");
            fixed.style.backgroundImage = `url(${image})`;
        })
    })
}

function swiperAnimation() {
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: 100,
    });
}

function menuAnimation() {
    var menu = document.querySelector("nav h3")
    var full = document.querySelector("#full-scr")
    var navImg = document.querySelector("nav img")
    var flag = 0
    menu.addEventListener("click", function () {
        if (flag == 0) {
            full.style.top = 0;
            navImg.style.opacity = 0;
            flag = 1 ;
        } else {
            full.style.top = "-100%";
            navImg.style.opacity = 1;
            flag = 0 ;
        }
    })
}

function menuHeadAnimation() {
    var menu = document.querySelectorAll("#full-div1 h1");
    var full = document.querySelector("#full-scr");
    var navImg = document.querySelector("nav img");
    menu.forEach( link => {
        link.addEventListener('click',function(e) {
            e.preventDefault();
            full.style.top = "-100%" ;
            navImg.style.opacity = 1 ;

        });
    });
}

function loaderAnimation() {
    var loader = document.querySelector("#loader");
    setTimeout(function () {
        loader.style.top = "-110%";
    }, 4200);
}

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScrolling('.scroll-link', 50); // Adjust offset as needed
});

function initSmoothScrolling(selector, offset = 0) {
    const links = document.querySelectorAll(selector);

    if (links.length === 0) {
        console.warn(`No elements found for selector: '${selector}'`);
        return;
    }

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1); // Get the ID (excluding #)
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const targetPosition = targetElement.offsetTop - offset;

                // Smooth scrolling
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            } else {
                console.error(`Element with ID '${targetId}' not found.`);
            }
        });
    });
}


    


swiperAnimation();
page3Animation();
menuAnimation();
loaderAnimation();
menuHeadAnimation();
initSmoothScrolling('.scroll-link', 50 );


