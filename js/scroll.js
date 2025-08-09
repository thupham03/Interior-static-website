document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".article-header");
  let lastScrollTop = 0;
  let scrollTimeout;
  let isScrolling = false;
  const paddingTop = 120; // Phù hợp với padding-top trong CSS

  // Đảm bảo header cố định
  header.style.position = "fixed";
  header.style.top = "0";
  header.style.transition = "transform 0.5s ease-in-out";

  window.addEventListener("scroll", () => {
    clearTimeout(scrollTimeout);
    isScrolling = true;
    scrollTimeout = setTimeout(() => {
      isScrolling = false;
    }, 150);

    const currentScroll =
      window.pageYOffset || document.documentElement.scrollTop;
    const isScrollingDown = currentScroll > lastScrollTop;
    const scrollDelta = Math.abs(currentScroll - lastScrollTop);

    if (isScrollingDown) {
      // Chỉ ẩn header nếu cuộn xuống vượt quá padding-top (120px) và cuộn hơn 100px hoặc cuộn liên tục
      if (currentScroll > paddingTop && (scrollDelta > 100 || isScrolling)) {
        header.style.transform = "translateY(-100%)";
      }
    } else {
      // Hiện header ngay khi cuộn lên
      header.style.transform = "translateY(0)";
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });
});
