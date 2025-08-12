document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".parallax-bg-vertical-img")) return;
  gsap.registerPlugin(ScrollTrigger);

  const parallaxImages = document.querySelectorAll(
    ".parallax-bg-vertical-img img"
  );

  parallaxImages.forEach((img) => {
    gsap.to(img, {
      yPercent: -30,
      ease: "none",
      scrollTrigger: {
        trigger: img.closest(".parallax-bg-vertical-img"),
        start: "top 50%",
        end: "bottom top",
        scrub: true,
      },
    });
  });
});
