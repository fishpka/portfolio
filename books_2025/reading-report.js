// ====== 原本 popup (放大鏡) ======
const searchButtons = document.querySelectorAll('.search-btn');
const popup = document.getElementById('popup');
const popupClose = document.getElementById('popupClose');
const popupOk = document.getElementById('popupOk');

searchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        popup.classList.add('show');
    });
});

function closePopup() {
    popup.classList.remove('show');
}

if (popupClose) popupClose.addEventListener('click', closePopup);
if (popupOk) popupOk.addEventListener('click', closePopup);

if (popup) {
    popup.addEventListener('click', (e) => {
        if (e.target === popup) closePopup();
    });
}


// ====== 新的 popup (法律條款) ======
const termsLink = document.querySelector('.open-terms');
const termsPopup = document.getElementById('termsPopup');
const termsClose = termsPopup.querySelector('.popup-close');

// 點連結 → 打開法律條款 popup
if (termsLink) {
    termsLink.addEventListener('click', (e) => {
        e.preventDefault();
        termsPopup.classList.add('show');
    });
}

// 關閉按鈕
function closeTerms() {
    termsPopup.classList.remove('show');
    termsLink.focus();
}

termsClose.addEventListener('click', closeTerms);
termsPopup.querySelector('.popup-confirm').addEventListener('click', closeTerms);

// 點遮罩背景 → 關閉
termsPopup.addEventListener('click', (e) => {
    if (e.target === termsPopup) {
        termsPopup.classList.remove('show');
    }
});
var swiper4 = new Swiper(".prodSwiper4", {
            slidesPerView: 1,
            spaceBetween: 12,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                1024: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                1200: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            mousewheel: true,
            keyboard: true,
        });

        var swiper = new Swiper(".prodSwiper", {
            slidesPerView: 2.5,
            spaceBetween: 10,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                    slidesPerGroup: 4,
                    grid: {
                        rows: 2,
                        fill: 'row'
                    },
                },
                1200: {
                    slidesPerView: 5,
                    spaceBetween: 16,
                    slidesPerGroup: 5,
                    grid: {
                        rows: 2,
                        fill: 'row'
                    },
                },
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            mousewheel: true,
            keyboard: true,
        });

        var swiper2 = new Swiper(".prodSwiper2", {
            slidesPerView: 2.5,
            spaceBetween: 10,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
                1200: {
                    slidesPerView: 5,
                    spaceBetween: 16,
                },
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            mousewheel: true,
            keyboard: true,
        });

        var swiper3a = new Swiper(".prodSwiper3a", {
            slidesPerView: 2.5,
            spaceBetween: 10,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
                1200: {
                    slidesPerView: 5,
                    spaceBetween: 16,
                },
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            mousewheel: true,
            keyboard: true,
        });

        var swiper3b = new Swiper(".prodSwiper3b", {
            slidesPerView: 2.5,
            spaceBetween: 10,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
                1200: {
                    slidesPerView: 5,
                    spaceBetween: 16,
                },
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            mousewheel: true,
            keyboard: true,
        });

        var swiper3c = new Swiper(".prodSwiper3c", {
            slidesPerView: 2.5,
            spaceBetween: 10,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 16,
                },
                1200: {
                    slidesPerView: 5,
                    spaceBetween: 16,
                },
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            mousewheel: true,
            keyboard: true,
        });
// 1. 這三種卡片都會有右下角 share 圖示（用 :after 畫出）
const shareCards = document.querySelectorAll('.container,.bg-box, .addBooksLogo, .addBooksLogo2');

shareCards.forEach(card => {
  const menu = card.querySelector('.share-menu');
  // 如果這張卡片裡沒有 share-menu，就略過
  if (!menu) return;

  card.addEventListener('click', function (e) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;  // 點擊在卡片內的 X
    const y = e.clientY - rect.top;   // 點擊在卡片內的 Y

    // 右下角「偵測區域」大小（可微調）
    const areaWidth = 60;   // 從右邊往左數 60px
    const areaHeight = 60;  // 從下往上數 60px

    const inShareArea =
      x > rect.width  - areaWidth &&
      y > rect.height - areaHeight;

    if (inShareArea) {
      // 點到右下角 share 圖示 → 切換這張卡片自己的 menu
      const isShown = menu.style.display === 'block';

      // 先把其它卡片的 menu 關掉
      document.querySelectorAll('.share-menu').forEach(m => m.style.display = 'none');

      // 再決定這一個要不要打開
      menu.style.display = isShown ? 'none' : 'block';

      e.stopPropagation(); // 阻止事件往上，避免立刻被 document click 關掉
    }
  });
});

// 2. 點頁面其他地方 → 關閉所有分享選單
document.addEventListener('click', function () {
  document.querySelectorAll('.share-menu').forEach(menu => {
    menu.style.display = 'none';
  });
});
