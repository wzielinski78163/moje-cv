const statusMessage = document.querySelector("#status-message");

async function loadCVData() {
  try {
    const response = await fetch("./cv.json");
    if (!response.ok) {
      throw new Error(`Błąd HTTP: ${response.status}`);
    }

    const data = await response.json();

    renderExperience(data.doswiadczenie || []);
    renderProjects(data.projekty || []);
    renderSkills(data.umiejetnosci || { technologie: [], miekkie: [] });
    renderEducation(data.wyksztalcenie || []);

    if (statusMessage) {
      statusMessage.hidden = true;
    }
  } catch (error) {
    if (statusMessage) {
      statusMessage.textContent = "Nie udało się pobrać danych CV. Upewnij się, że strona jest uruchomiona przez serwer HTTP (np. Live Server lub GitHub Pages).";
      statusMessage.classList.add("status-error");
      statusMessage.hidden = false;
    }
    console.error("Błąd ładowania cv.json:", error);
  }
}

function renderExperience(items) {
  const container = document.querySelector("#doswiadczenie-container");
  if (!container) return;
  container.replaceChildren();

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = "job-item";

    const h3 = document.createElement("h3");
    h3.textContent = item.stanowisko;

    const pMeta = document.createElement("p");
    pMeta.className = "meta";
    const em = document.createElement("em");
    em.textContent = item.okres;
    pMeta.appendChild(em);

    const ul = document.createElement("ul");
    (item.obowiazki || []).forEach((task) => {
      const li = document.createElement("li");
      li.textContent = task;
      ul.appendChild(li);
    });

    article.append(h3, pMeta, ul);
    container.appendChild(article);
  });
}

function renderProjects(items) {
  const list = document.querySelector("#projekty-list");
  if (!list) return;
  list.replaceChildren();

  items.forEach((item) => {
    const li = document.createElement("li");

    const strong = document.createElement("strong");
    strong.textContent = item.nazwa;
    li.append(strong, document.createTextNode(` – ${item.opis}`));

    if (item.link) {
      li.appendChild(document.createTextNode(" Kod źródłowy: "));
      const a = document.createElement("a");
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.linkTekst || item.link;
      li.append(a, document.createTextNode("."));
    }

    list.appendChild(li);
  });
}

function renderSkills(skills) {
  const techList = document.querySelector("#skills-list");
  if (techList) {
    techList.replaceChildren();
    (skills.technologie || []).forEach((skill) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${skill.kategoria}: `;
      li.append(strong, document.createTextNode(skill.opis));
      techList.appendChild(li);
    });
  }

  const softList = document.querySelector("#soft-skills-list");
  if (softList) {
    softList.replaceChildren();
    (skills.miekkie || []).forEach((skillText) => {
      const li = document.createElement("li");
      li.textContent = skillText;
      softList.appendChild(li);
    });
  }
}

function renderEducation(items) {
  const list = document.querySelector("#wyksztalcenie-list");
  if (!list) return;
  list.replaceChildren();

  items.forEach((item) => {
    const li = document.createElement("li");

    const strong = document.createElement("strong");
    strong.textContent = item.szkola;
    li.append(strong, document.createTextNode(` – ${item.opis}`));

    if (item.szczegoly) {
      li.appendChild(document.createElement("br"));
      const em = document.createElement("em");
      em.textContent = item.szczegoly;
      li.appendChild(em);
    }

    list.appendChild(li);
  });
}

loadCVData();

const themeToggleBtn = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("cv-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  if (themeToggleBtn) themeToggleBtn.textContent = "Tryb jasny";
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeToggleBtn.textContent = isDark ? "Tryb jasny" : "Tryb ciemny";
    localStorage.setItem("cv-theme", isDark ? "dark" : "light");
  });
}

const toggleExtraBtn = document.querySelector("#toggle-extra");
const extraDetails = document.querySelector("#extra-details");

if (toggleExtraBtn && extraDetails) {
  toggleExtraBtn.addEventListener("click", () => {
    const isNowHidden = !extraDetails.hidden;
    extraDetails.hidden = isNowHidden;
    toggleExtraBtn.textContent = isNowHidden ? "Pokaż szczegóły" : "Ukryj szczegóły";
    toggleExtraBtn.setAttribute("aria-expanded", String(!isNowHidden));
  });
}

if (themeToggleBtn && themeToggleBtn.parentElement) {
  const printBtn = document.createElement("button");
  printBtn.type = "button";
  printBtn.textContent = "Drukuj / PDF";
  printBtn.className = "action-btn";
  printBtn.style.marginLeft = "0.5rem";

  printBtn.addEventListener("click", () => {
    window.print();
  });

  themeToggleBtn.insertAdjacentElement("afterend", printBtn);
}

const backToTopBtn = document.createElement("button");
backToTopBtn.type = "button";
backToTopBtn.textContent = "↑ Na górę";
backToTopBtn.setAttribute("aria-label", "Wróć na górę strony");
Object.assign(backToTopBtn.style, {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  padding: "0.6rem 1rem",
  borderRadius: "999px",
  border: "none",
  backgroundColor: "#2563eb",
  color: "#ffffff",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
  opacity: "0",
  pointerEvents: "none",
  transition: "opacity 0.25s ease"
});

document.body.appendChild(backToTopBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.opacity = "1";
    backToTopBtn.style.pointerEvents = "auto";
  } else {
    backToTopBtn.style.opacity = "0";
    backToTopBtn.style.pointerEvents = "none";
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const emailLink = document.querySelector('a[href^="mailto:"]');

if (emailLink) {
  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.textContent = "Kopiuj";
  Object.assign(copyBtn.style, {
    marginLeft: "0.5rem",
    padding: "0.15rem 0.55rem",
    fontSize: "0.78rem",
    borderRadius: "4px",
    border: "1px solid #93c5fd",
    backgroundColor: "transparent",
    color: "inherit",
    cursor: "pointer"
  });

  const showToast = (message) => {
    const toast = document.createElement("div");
    toast.textContent = message;
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      backgroundColor: "#0f172a",
      color: "#ffffff",
      padding: "0.6rem 1.2rem",
      borderRadius: "8px",
      fontSize: "0.9rem",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
      zIndex: "1000"
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
  };

  copyBtn.addEventListener("click", async () => {
    const email = emailLink.getAttribute("href").replace("mailto:", "");
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Skopiowano: ${email}`);
    } catch {
      showToast("Nie udało się skopiować adresu.");
    }
  });

  emailLink.insertAdjacentElement("afterend", copyBtn);
}