const progress = document.querySelector(".scroll-line");
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const maxScroll =  document.documentElement.scrollHeight - window.innerHeight;
    const percentage = (scrollTop / maxScroll) * 92;
    progress.style.height = percentage + "%";
});



const buton = document.getElementById("theme-toggle");
buton.addEventListener("click", () => {
    const temaCurenta =document.documentElement.getAttribute("data-theme");
    if (temaCurenta === "light") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", "light");
});

document.addEventListener("DOMContentLoaded", function () {
    const logo = document.getElementById("pr");

    logo.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});



document.addEventListener("DOMContentLoaded", async () => {
    const countElement = document.getElementById("visit-count");

    try {
        const counter = new Counter({
            workspace: "NUMELE_WORKSPACE-ULUI_TAU"
        });

        const result = await counter.up("page-views");

        countElement.textContent =
            result.value.toLocaleString("ro-RO");

    } catch (error) {
        console.error("Eroare contor:", error);
        countElement.textContent = "Indisponibil";
    }
});
