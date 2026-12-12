const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const projectTitles = {
  "zanjan-residential": "ساختمان مسکونی شهرک کارمندان | ماندگار"
};
const projectId = new URLSearchParams(window.location.search).get("id");
if (projectId && projectTitles[projectId]) {
  document.title = projectTitles[projectId];
}
