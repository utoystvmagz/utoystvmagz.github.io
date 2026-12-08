(function () {
  const THEME_KEY = "utoystvmagz_theme";
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (themeBtn) themeBtn.textContent = "Dark Mode";
    } else {
      root.removeAttribute("data-theme");
      if (themeBtn) themeBtn.textContent = "Light Mode";
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  // Highlight active navigation link
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href").replace("./", "");
    if (href === currentPath || (currentPath === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  // Live category pill & search filtering
  const pills = document.querySelectorAll(".pill[data-filter]");
  const searchInput = document.getElementById("filter-search");
  const filterItems = document.querySelectorAll("[data-category]");
  const emptyState = document.getElementById("empty-state");

  let activeCategory = "all";

  function filterContent() {
    if (!filterItems.length) return;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    filterItems.forEach((item) => {
      const cat = (item.getAttribute("data-category") || "").toLowerCase();
      const text = item.textContent.toLowerCase();
      const matchesCat = activeCategory === "all" || cat === activeCategory;
      const matchesSearch = !query || text.includes(query);

      if (matchesCat && matchesSearch) {
        item.style.display = "";
        visibleCount++;
      } else {
        item.style.display = "none";
      }
    });

    if (emptyState) {
      emptyState.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeCategory = pill.getAttribute("data-filter").toLowerCase();
      filterContent();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterContent);
  }
})();
