// ==============================================
// 1. GITHUB
// Isi setelah username asli dikonfirmasi, contoh format:
// const GITHUB_URL = "https://github.com/USERNAME";
// ==============================================
const GITHUB_URL = "";

// ==============================================
// 2. DAFTAR PROYEK
// Tambah proyek: salin satu blok { ... }, lalu ubah isinya.
// Isi "link" dengan alamat proyek, atau biarkan "" jika belum ada.
// ==============================================
const projects = [
  {
    title: "Website Portofolio Pribadi",
    description: "Website responsif untuk memperkenalkan diri, keahlian, dan kontak.",
    tech: "HTML, CSS, JavaScript",
    link: ""
  },
  {
    title: "Proyek Berikutnya",
    description: "Segera hadir.",
    tech: "",
    link: ""
  }
];

const WHATSAPP = "6282321345678";
const EMAIL = "ogrgil03@gmail.com";

document.documentElement.classList.add("js");

// Pesan singkat di bawah layar
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}

// Tampilkan proyek
const list = document.getElementById("projectList");
if (list) projects.forEach((p) => {
  const card = document.createElement("article");
  card.className = "card reveal";
  const add = (tag, text, className) => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (className) el.className = className;
    card.appendChild(el);
    return el;
  };
  add("h3", p.title);
  add("p", p.description);
  if (p.tech) add("p", p.tech, "tags");
  if (p.link) {
    const a = add("a", "Lihat proyek", "btn");
    a.href = p.link;
    a.target = "_blank";
    a.rel = "noopener";
  }
  list.appendChild(card);
});

// Tautan GitHub
document.querySelectorAll(".github-link").forEach((a) => {
  if (GITHUB_URL) {
    a.href = GITHUB_URL;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Akun GitHub belum ditambahkan.");
    });
  }
});

// Menu HP
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Animasi muncul
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
}

// Formulir kontak (tanpa server: membuka WhatsApp atau aplikasi email)
document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();
  if (!nama || !pesan) {
    showToast("Nama dan pesan tidak boleh kosong.");
    return;
  }
  const isi = `Halo Andreas, saya ${nama} (${email}).\n\n${pesan}`;
  if (e.submitter && e.submitter.value === "email") {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Pesan dari " + nama)}&body=${encodeURIComponent(isi)}`;
    showToast("Membuka aplikasi email. Tekan Kirim di sana.");
  } else {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(isi)}`, "_blank", "noopener");
    showToast("Membuka WhatsApp. Tekan Kirim di sana.");
  }
});
