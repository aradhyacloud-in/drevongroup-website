document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  // Reveal on scroll (content stays visible if JavaScript is off)
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          seen.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    $$(".rise").forEach((el) => seen.observe(el));
  }

  // Scroll progress bar
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $(".progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }, { passive: true });

  // Mobile menu
  const burger = $(".burger");
  const menu = $(".menu");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));

  // Gallery arrows
  const strip = $(".strip");
  $$(".arrows button").forEach((b) => b.addEventListener("click", () => {
    const step = strip.querySelector("img").offsetWidth + 22;
    strip.scrollBy({ left: step * Number(b.dataset.dir), behavior: "smooth" });
  }));

  // Collection popup
  const modal = $(".modal");
  $$(".card").forEach((card) => card.addEventListener("click", () => {
    const title = card.querySelector("span").textContent;
    modal.querySelector("img").src = card.dataset.img;
    modal.querySelector("img").alt = title;
    modal.querySelector("h3").textContent = title;
    modal.querySelector("p").textContent = card.dataset.text;
    modal.showModal();
  }));
  $(".close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => e.target === modal && modal.close());

  // Video loads only when pressed
  const video = $(".video");
  video.addEventListener("click", () => {
    video.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/aafO6zynkIg?list=PL5l1GLT1a-S-fdvAaFdd0ONPwhwEiOtFz&autoplay=1" title="Dammenberg video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  }, { once: true });

  $("#year").textContent = new Date().getFullYear();
});
