document.addEventListener("DOMContentLoaded", () => {
  // ----- Skill bars: fill and count up when scrolled into view -----
  const skills = document.querySelectorAll(".skill");

  const fillSkill = (skill) => {
    const target = Number(skill.dataset.percent);
    const bar = skill.querySelector(".skill-bar");
    const label = skill.querySelector(".skill-percent");

    bar.style.width = target + "%";

    let current = 0;
    const timer = setInterval(() => {
      current++;
      label.textContent = current + "%";
      if (current >= target) clearInterval(timer);
    }, 1000 / target);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fillSkill(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  skills.forEach((skill) => observer.observe(skill));

  // ----- Back to top button -----
  const topBtn = document.getElementById("back-to-top");

  if (topBtn) {
    window.addEventListener("scroll", () => {
      const show = window.scrollY > 400;
      topBtn.classList.toggle("opacity-0", !show);
      topBtn.classList.toggle("pointer-events-none", !show);
      topBtn.classList.toggle("translate-y-4", !show);
    });

    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});