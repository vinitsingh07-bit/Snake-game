const accordianheader = document.querySelectorAll(".accordian-header");
const accordiancontent = document.querySelectorAll(".accordian-content");

accordianheader.forEach((header, index) => {
    header.addEventListener("click", function (e) {
        const content = accordiancontent[index];
        if (content.style.display === "none") {
            content.style.display = "block";
            content.style.height = 50 + "px";
        } else {
            content.style.display = "none";
            content.style.height = 0 + "px";
        }
    });
});