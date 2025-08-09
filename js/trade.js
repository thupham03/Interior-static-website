document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".custom-select").forEach((select) => {
    const options = select.querySelector(".options");
    const selectedOption = select.querySelector(".selected-option");
    const hiddenInput = select.parentElement.querySelector(
      'input[type="hidden"]'
    );

    select.addEventListener("click", function (e) {
      e.stopPropagation();
      options.style.display =
        options.style.display === "block" ? "none" : "block";
    });

    options.querySelectorAll("li").forEach((option) => {
      option.addEventListener("click", function () {
        selectedOption.textContent = this.textContent;
        hiddenInput.value = this.getAttribute("data-value");
        options.style.display = "none";
      });
    });
  });

  document.addEventListener("click", function (e) {
    document.querySelectorAll(".options").forEach((options) => {
      if (!options.closest(".custom-select").contains(e.target)) {
        options.style.display = "none";
      }
    });
  });
});

document
  .getElementById("validation-document")
  .addEventListener("change", function (e) {
    const fileName = e.target.files[0]
      ? e.target.files[0].name
      : "No file chosen";
    document.querySelector(".file-placeholder").textContent = fileName;
  });

// silder

class SmoothInfiniteSlider {
  constructor(container, options = {}) {
    this.container = container;
    this.wrapper = container.querySelector(".swiper-wrapper");
    this.slides = Array.from(container.querySelectorAll(".swiper-slide"));
    this.originalSlides = [...this.slides];
    this.currentIndex = 0;
    this.slideWidth = options.slideWidth || 700;
    this.speed = options.speed || 600;
    this.centerMode = options.centerMode !== false;

    this.isDragging = false;
    this.startX = 0;
    this.currentX = 0;
    this.initialTranslate = 0;
    this.currentTranslate = 0;
    this.isTransitioning = false;

    // Responsive properties
    this.isMobile = window.innerWidth < 768;
    this.currentSlideWidth = this.getSlideWidth();

    // Callback for pagination updates
    this.onSlideChange = null;

    this.init();
    this.setupResizeListener();
  }

  // Get slide width based on screen size
  getSlideWidth() {
    if (this.isMobile) {
      // Trên mobile, slide width = container width (do CSS set width: 100%)
      const containerRect = this.container.getBoundingClientRect();
      return containerRect.width;
    }
    return this.slideWidth;
  }

  // Check if device is mobile
  checkMobile() {
    const wasMobile = this.isMobile;
    this.isMobile = window.innerWidth < 768;

    if (wasMobile !== this.isMobile) {
      this.currentSlideWidth = this.getSlideWidth();
      this.recalculatePositions();
    }
  }

  // Recalculate positions when switching between mobile/desktop
  recalculatePositions() {
    // Cập nhật slide width trước khi tính toán
    this.currentSlideWidth = this.getSlideWidth();

    this.currentTranslate = -this.currentIndex * this.currentSlideWidth;

    if (this.centerMode && !this.isMobile) {
      const containerWidth = this.container.offsetWidth;
      const offset = (containerWidth - this.currentSlideWidth) / 2;
      this.currentTranslate += offset;
    }

    this.updateTransform(this.currentTranslate);
  }

  // Setup resize listener
  setupResizeListener() {
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.checkMobile();
        // Force update slide width after resize
        this.currentSlideWidth = this.getSlideWidth();
      }, 100);
    });
  }

  init() {
    this.setupInfiniteSlides();
    this.setupEvents();
    this.setInitialPosition();
    this.updateActiveSlide();
  }

  setupInfiniteSlides() {
    // Xóa các clone cũ nếu có
    this.wrapper
      .querySelectorAll(".swiper-slide-duplicate")
      .forEach((slide) => {
        slide.remove();
      });

    // Tạo clone set đầu tiên (3 slides cuối cùng) - để scroll về trước mượt mà
    this.originalSlides.slice(-3).forEach((slide) => {
      const clone = slide.cloneNode(true);
      clone.classList.add("swiper-slide-duplicate");
      this.wrapper.insertBefore(clone, this.wrapper.firstChild);
    });

    // Tạo clone set cuối cùng (3 slides đầu tiên) - để scroll về sau mượt mà
    this.originalSlides.slice(0, 3).forEach((slide) => {
      const clone = slide.cloneNode(true);
      clone.classList.add("swiper-slide-duplicate");
      this.wrapper.appendChild(clone);
    });

    // Cập nhật danh sách slides
    this.slides = Array.from(this.wrapper.querySelectorAll(".swiper-slide"));

    // Cập nhật slide width sau khi DOM thay đổi
    this.currentSlideWidth = this.getSlideWidth();

    // Bắt đầu từ slide thật đầu tiên
    this.currentIndex = 3; // Vì có 3 clone ở đầu
    this.currentTranslate = -this.currentIndex * this.currentSlideWidth;
  }

  setupEvents() {
    // Mouse events
    this.wrapper.addEventListener("mousedown", this.onStart.bind(this));
    this.wrapper.addEventListener("mousemove", this.onMove.bind(this));
    this.wrapper.addEventListener("mouseup", this.onEnd.bind(this));
    this.wrapper.addEventListener("mouseleave", this.onEnd.bind(this));

    // Touch events
    this.wrapper.addEventListener("touchstart", this.onStart.bind(this));
    this.wrapper.addEventListener("touchmove", this.onMove.bind(this));
    this.wrapper.addEventListener("touchend", this.onEnd.bind(this));

    // Prevent default drag behavior
    this.wrapper.addEventListener("dragstart", (e) => e.preventDefault());
  }

  onStart(e) {
    if (this.isTransitioning) return;

    this.isDragging = true;
    this.startX = this.getPositionX(e);
    this.initialTranslate = this.currentTranslate;
    this.wrapper.style.transition = "none";
  }

  onMove(e) {
    if (!this.isDragging) return;

    e.preventDefault();
    this.currentX = this.getPositionX(e);
    const deltaX = this.currentX - this.startX;
    const newTranslate = this.initialTranslate + deltaX;

    this.updateTransform(newTranslate);
  }

  onEnd(e) {
    if (!this.isDragging) return;

    this.isDragging = false;
    const deltaX = this.currentX - this.startX;
    const threshold = this.isMobile ? 30 : 50; // Smaller threshold for mobile

    if (Math.abs(deltaX) > threshold) {
      if (deltaX > 0) {
        this.prev();
      } else {
        this.next();
      }
    } else {
      this.goToSlide(this.currentIndex, true);
    }
  }

  getPositionX(e) {
    return e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
  }

  next() {
    if (this.isTransitioning) return;
    this.currentIndex++;
    this.goToSlide(this.currentIndex, true);
    this.checkInfiniteLoop();
  }

  prev() {
    if (this.isTransitioning) return;
    this.currentIndex--;
    this.goToSlide(this.currentIndex, true);
    this.checkInfiniteLoop();
  }

  goToSlide(index, withTransition = false) {
    if (withTransition) {
      this.isTransitioning = true;
      this.wrapper.style.transition = `transform ${this.speed}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`;

      setTimeout(() => {
        this.isTransitioning = false;
        // Trigger pagination update callback
        if (this.onSlideChange) {
          this.onSlideChange();
        }
      }, this.speed);
    } else {
      this.wrapper.style.transition = "none";
    }

    this.currentIndex = index;
    this.currentTranslate = -this.currentIndex * this.currentSlideWidth;

    // Only apply center mode offset on desktop
    if (this.centerMode && !this.isMobile) {
      const containerWidth = this.container.offsetWidth;
      const offset = (containerWidth - this.currentSlideWidth) / 2;
      this.currentTranslate += offset;
    }

    this.updateTransform(this.currentTranslate);
    this.updateActiveSlide();
  }

  updateTransform(translate) {
    this.wrapper.style.transform = `translateX(${translate}px)`;
  }

  setInitialPosition() {
    if (this.centerMode && !this.isMobile) {
      const containerWidth = this.container.offsetWidth;
      const offset = (containerWidth - this.currentSlideWidth) / 2;
      this.currentTranslate =
        -this.currentIndex * this.currentSlideWidth + offset;
    } else {
      this.currentTranslate = -this.currentIndex * this.currentSlideWidth;
    }

    this.updateTransform(this.currentTranslate);
  }

  checkInfiniteLoop() {
    const originalSlidesCount = this.originalSlides.length;

    if (this.currentIndex >= originalSlidesCount + 3) {
      // Đang ở vùng clone cuối - nhảy về slide thật đầu tiên
      setTimeout(() => {
        this.wrapper.style.transition = "none";
        this.currentIndex = 3;
        this.currentTranslate = -this.currentIndex * this.currentSlideWidth;

        if (this.centerMode && !this.isMobile) {
          const containerWidth = this.container.offsetWidth;
          const offset = (containerWidth - this.currentSlideWidth) / 2;
          this.currentTranslate += offset;
        }

        this.updateTransform(this.currentTranslate);
        this.updateActiveSlide();

        // Trigger pagination update after infinite loop
        if (this.onSlideChange) {
          this.onSlideChange();
        }
      }, this.speed);
    }

    if (this.currentIndex < 3) {
      // Đang ở vùng clone đầu - nhảy về slide thật cuối cùng
      setTimeout(() => {
        this.wrapper.style.transition = "none";
        this.currentIndex = originalSlidesCount + 2;
        this.currentTranslate = -this.currentIndex * this.currentSlideWidth;

        if (this.centerMode && !this.isMobile) {
          const containerWidth = this.container.offsetWidth;
          const offset = (containerWidth - this.currentSlideWidth) / 2;
          this.currentTranslate += offset;
        }

        this.updateTransform(this.currentTranslate);
        this.updateActiveSlide();

        // Trigger pagination update after infinite loop
        if (this.onSlideChange) {
          this.onSlideChange();
        }
      }, this.speed);
    }
  }

  updateActiveSlide() {
    // Remove active class from all slides
    this.slides.forEach((slide) =>
      slide.classList.remove("swiper-slide-active")
    );

    // Add active class to current slide
    if (this.slides[this.currentIndex]) {
      this.slides[this.currentIndex].classList.add("swiper-slide-active");
    }
  }

  getRealIndex() {
    return (
      (this.currentIndex - 3 + this.originalSlides.length) %
      this.originalSlides.length
    );
  }

  goToRealSlide(realIndex) {
    this.currentIndex = realIndex + 3; // +3 vì có 3 clone ở đầu
    this.goToSlide(this.currentIndex, true);
  }
}

// Pagination class
class SwiperPagination {
  constructor(container, swiper) {
    this.container = container;
    this.swiper = swiper;
    this.bullets = [];
    this.realSlidesCount = swiper.originalSlides.length;

    this.init();
    this.setupSlideChangeListener();
  }

  init() {
    this.createBullets();
    this.updateActive();
  }

  setupSlideChangeListener() {
    // Set up callback để update pagination khi slide thay đổi
    this.swiper.onSlideChange = () => {
      setTimeout(() => this.updateActive(), 50);
    };
  }

  createBullets() {
    this.container.innerHTML = "";

    for (let i = 0; i < this.realSlidesCount; i++) {
      const bullet = document.createElement("span");
      bullet.classList.add("swiper-pagination-bullet");
      bullet.addEventListener("click", () => {
        this.swiper.goToRealSlide(i);
        setTimeout(() => this.updateActive(), 100);
      });

      this.bullets.push(bullet);
      this.container.appendChild(bullet);
    }
  }

  updateActive() {
    this.bullets.forEach((bullet) =>
      bullet.classList.remove("swiper-pagination-bullet-active")
    );

    const realIndex = this.swiper.getRealIndex();
    if (this.bullets[realIndex]) {
      this.bullets[realIndex].classList.add("swiper-pagination-bullet-active");
    }
  }
}

// Initialize sliders when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Featured Projects Slider
  const featuredSwiper = new SmoothInfiniteSlider(
    document.querySelector(".featured-swiper"),
    {
      slideWidth: 700,
      centerMode: true,
      speed: 600,
    }
  );

  // Featured Projects Pagination
  const featuredPagination = new SwiperPagination(
    document.getElementById("featuredPagination"),
    featuredSwiper
  );

  // Featured Projects Controls
  document.getElementById("prevBtn").addEventListener("click", () => {
    featuredSwiper.prev();
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    featuredSwiper.next();
  });

  // Testimonials Slider
  const testimonialSwiper = new SmoothInfiniteSlider(
    document.querySelector(".testimonial-swiper"),
    {
      slideWidth: 700,
      centerMode: true,
      speed: 600,
    }
  );

  // Testimonials Pagination
  const testimonialPagination = new SwiperPagination(
    document.getElementById("testimonialPagination"),
    testimonialSwiper
  );

  // Testimonials Controls
  document
    .getElementById("testimonialPrevBtn")
    .addEventListener("click", () => {
      testimonialSwiper.prev();
    });

  document
    .getElementById("testimonialNextBtn")
    .addEventListener("click", () => {
      testimonialSwiper.next();
    });
});
