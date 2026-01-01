document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section"); // all page sections
    const navLinks = document.querySelectorAll(".navbar ul li a"); // all navbar links

    function activateLink() {
        let scrollPos = window.scrollY + 100; // offset for header height

        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;

            const id = section.getAttribute("id");
            if (scrollPos >= top && scrollPos < bottom) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", activateLink);
    activateLink(); // initialize on page load
});
