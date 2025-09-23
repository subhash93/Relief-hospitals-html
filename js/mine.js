// ===HEADER MOBILE MENU==========
(function () {
  init();

  var g_containerInViewport;
  function init() {
    setStickyContainersSize();
    bindEvents();
  }

  function bindEvents() {
    window.addEventListener("wheel", wheelHandler);
  }

  function setStickyContainersSize() {
    document
      .querySelectorAll(".sticky-container")
      .forEach(function (container) {
        const stikyContainerHeight =
          container.querySelector("main").scrollWidth;
        container.setAttribute(
          "style",
          "height: " + stikyContainerHeight + "px"
        );
      });
  }

  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= 0 && rect.bottom > document.documentElement.clientHeight;
  }

  function wheelHandler(evt) {
    const containerInViewPort = Array.from(
      document.querySelectorAll(".sticky-container")
    ).filter(function (container) {
      return isElementInViewport(container);
    })[0];

    if (!containerInViewPort) {
      return;
    }

    var isPlaceHolderBelowTop =
      containerInViewPort.offsetTop < document.documentElement.scrollTop;
    var isPlaceHolderBelowBottom =
      containerInViewPort.offsetTop + containerInViewPort.offsetHeight >
      document.documentElement.scrollTop;
    let g_canScrollHorizontally =
      isPlaceHolderBelowTop && isPlaceHolderBelowBottom;

    if (g_canScrollHorizontally) {
      containerInViewPort.querySelector("main").scrollLeft += evt.deltaY;
    }
  }
})();

// ===HOME BANNER SWIPER==========
var swiper1 = new Swiper(".mySwiper1", {
  spaceBetween: 30,
  loop:true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true, 
  },
  scrollbar: {
    el: ".swiper-scrollbar",
    hide: true,
  },
});

// ===HOME PAGE TEAM SWIPER==========
var swiper = new Swiper(".mySwiper2", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  pagination: {
  el: ".swiper-pagination",
  clickable: true,
  type: "custom",
  renderCustom: function (swiper, current, total) {
    let maxVisible = 4;
    let bulletHtml = '';
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;
    if (end > total) {
      end = total;
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      bulletHtml += `<span class="swiper-pagination-bullet ${i === current ? 'swiper-pagination-bullet-active' : ''}" data-index="${i - 1}"></span>`;
    }

    return bulletHtml;
  },
},
  autoplay: {
    delay: 3000,
    pauseOnMouseEnter: true,
  },
  breakpoints: {

    350: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 20,
    },

    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  },
});


// ===HOME PAGE FACILITY SWIPER==========
var swiper = new Swiper(".mySwiper3", {
  slidesPerView: 2,
  spaceBetween: 20,
  loop: true,
  pagination: {
  el: ".swiper-pagination",
  clickable: true,
  type: "custom",
  renderCustom: function (swiper, current, total) {
    let maxVisible = 4;
    let bulletHtml = '';
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;
    if (end > total) {
      end = total;
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      bulletHtml += `<span class="swiper-pagination-bullet ${i === current ? 'swiper-pagination-bullet-active' : ''}" data-index="${i - 1}"></span>`;
    }

    return bulletHtml;
  },
},
  autoplay: {
    delay: 1000,
    pauseOnMouseEnter: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 7,
      spaceBetween: 20,
    },
  },
});


// ===HOME PAGE TESTIMONIAL SWIPER==========
var swiper = new Swiper(".mySwiper4", {
  speed: 10000,
  direction: "horizontal",
  loop: true,
  slidesPerView: 1,
  spaceBetween: 20,
  freeMode: true,
  zoom: true,
  keyboard: true,
  pagination: false,
  navigation: false,
  autoplay: {
    delay: 0,
    pauseOnMouseEnter: true,
  },

  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  },
});

// ===HOME PAGE TESTIMONIAL TWO SWIPER==========
var swiper = new Swiper(".mySwiper9", {
  speed: 10000,
  direction: "horizontal",
  loop: true,
  slidesPerView: 1,
  spaceBetween: 20,
  freeMode: true,
  zoom: true,
  keyboard: true,
  pagination: false,
  navigation: false,
  autoplay: {
    delay: 0,
    pauseOnMouseEnter: true,
    reverseDirection:true,
  },

  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  },
});

// ===HOME PAGE BLOG SWIPER==========
var swiper = new Swiper(".mySwiper5", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  pagination: {
  el: ".swiper-pagination",
  clickable: true,
  type: "custom",
  renderCustom: function (swiper, current, total) {
    let maxVisible = 4;
    let bulletHtml = '';
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;
    if (end > total) {
      end = total;
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      bulletHtml += `<span class="swiper-pagination-bullet ${i === current ? 'swiper-pagination-bullet-active' : ''}" data-index="${i - 1}"></span>`;
    }

    return bulletHtml;
  },
},

  autoplay: {
    delay: 1000,
    pauseOnMouseEnter: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  },
});

// ===ABOUT PAGE GOAL SWIPER==========
var swiper = new Swiper(".mySwiper6", {
  slidesPerView: 2,
  spaceBetween: 20,
  loop: true,
  pagination: {
  el: ".swiper-pagination",
  clickable: true,
  type: "custom",
  renderCustom: function (swiper, current, total) {
    let maxVisible = 4;
    let bulletHtml = '';
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;
    if (end > total) {
      end = total;
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      bulletHtml += `<span class="swiper-pagination-bullet ${i === current ? 'swiper-pagination-bullet-active' : ''}" data-index="${i - 1}"></span>`;
    }

    return bulletHtml;
  },
},
  autoplay: {
    delay: 1000,
    pauseOnMouseEnter: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  1024: {
      slidesPerView: 4,
      spaceBetween: 20,
    },

    1600: {
      slidesPerView: 5,
      spaceBetween: 20,
    },
  },
});

// ===ABOUT PAGE VALUE SWIPER==========
var swiper = new Swiper(".mySwiper7", {
  slidesPerView: 2,
  spaceBetween: 20,
  loop: true,
  pagination: {
  el: ".swiper-pagination",
  clickable: true,
  type: "custom",
  renderCustom: function (swiper, current, total) {
    let maxVisible = 4;
    let bulletHtml = '';
    let start = Math.max(1, current - Math.floor(maxVisible / 2));
    let end = start + maxVisible - 1;
    if (end > total) {
      end = total;
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      bulletHtml += `<span class="swiper-pagination-bullet ${i === current ? 'swiper-pagination-bullet-active' : ''}" data-index="${i - 1}"></span>`;
    }

    return bulletHtml;
  },
},
  autoplay: {
    delay: 1000,
    pauseOnMouseEnter: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },

    1600: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  },
});



 // FAQ
 let questions = document.querySelectorAll(".faq_question");

 questions.forEach((question) => {
   let icon = question.querySelector(".icon-shape");
 
   question.addEventListener("click", (event) => {
     const active = document.querySelector(".faq_question.active");
     const activeIcon = document.querySelector(".icon-shape.active");
 
     if (active && active !== question) {
       active.classList.toggle("active");
       activeIcon.classList.toggle("active");
       active.nextElementSibling.style.maxHeight = 0;
     }
 
     question.classList.toggle("active");
     icon.classList.toggle("active");
 
     const answer = question.nextElementSibling;
 
     if (question.classList.contains("active")) {
       answer.style.maxHeight = answer.scrollHeight + "px";
     } else {
       answer.style.maxHeight = 0;
     }
   });
 });
 
 
// ===SUCCESS STORY PAGE  SWIPER==========
var swiper = new Swiper(".mySwiper8", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 1000,
    pauseOnMouseEnter: true,
  },
  breakpoints: {
    1600: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
  },
});


// ===SWIPER ACTIVE DOTS==========
 document.querySelector('.swiper-pagination').addEventListener('click', function (e) {
  if (e.target.classList.contains('swiper-pagination-bullet')) {
    const index = parseInt(e.target.getAttribute('data-index'));
    swiper.slideTo(index);
  }
});