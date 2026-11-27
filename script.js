/* =========================================
   PPI HSU — JAVASCRIPT UTAMA
========================================= */


/* =========================================
   DATA PENGURUS
========================================= */

const dataPengurus = {
    ketua: {
        jabatan: "KETUA",
        nama: "EDDY GUSFA",
        deskripsi: "Ketua Pengurus Kabupaten Purna Paskibraka Indonesia Hulu Sungai Utara periode 2026–2031.",
        instagram: "@gusfazazg",
        instagramUrl: "https://www.instagram.com/gusvazazg?hvrq=NXI2bHlsamhuY2l0"
    },

    wakil: {
        jabatan: "WAKIL KETUA",
        nama: "Nama Wakil Ketua",
        deskripsi: "Membantu Ketua dalam mengoordinasikan jalannya organisasi dan pelaksanaan program kerja."
    },

    sekretaris: {
        jabatan: "SEKRETARIS",
        nama: "Nama Sekretaris",
        deskripsi: "Bertanggung jawab atas administrasi, surat-menyurat, dokumentasi, dan tata kelola organisasi."
    },

    bendahara: {
        jabatan: "BENDAHARA",
        nama: "Nama Bendahara",
        deskripsi: "Bertanggung jawab atas pengelolaan keuangan dan administrasi keuangan organisasi."
    },

    wakilbendahara: {
        jabatan: "WAKIL BENDAHARA",
        nama: "Nama Wakil Bendahara",
        deskripsi: "Membantu Bendahara dalam pengelolaan dan administrasi keuangan organisasi."
    }
};


/* =========================================
   INFO TENTANG PENGURUS
========================================= */

window.bukaInfoPengurus = function(jabatan) {

    const data = dataPengurus[jabatan];
    const modal = document.getElementById("pengurusModal");

    if (!data || !modal) return;

    const infoJabatan = document.getElementById("infoJabatan");
    const infoNama = document.getElementById("infoNama");
    const infoDeskripsi = document.getElementById("infoDeskripsi");

    if (infoJabatan) infoJabatan.textContent = data.jabatan;
    if (infoNama) infoNama.textContent = data.nama;
    if (infoDeskripsi) infoDeskripsi.textContent = data.deskripsi;

    // Informasi Instagram
    const instagram = document.getElementById("infoInstagram");
    const instagramLink = document.getElementById("infoInstagramLink");

    if (instagram && instagramLink) {

        if (data.instagram && data.instagramUrl) {
            instagram.style.display = "flex";
            instagramLink.textContent = "KUNJUNGI INSTAGRAM ↗";
            instagramLink.href = data.instagramUrl;
        } else {
            instagram.style.display = "none";
            instagramLink.removeAttribute("href");
        }
    }

    // Tampilkan modal
    modal.classList.add("active");

};


window.tutupInfoPengurus = function() {

    const modal = document.getElementById("pengurusModal");

    if (modal) {
        modal.classList.remove("active");
    }

};


/* =========================================
   SAAT HALAMAN SIAP
========================================= */

document.addEventListener("DOMContentLoaded", function() {


    /* =====================================
       LOADING SCREEN
    ===================================== */

    const loader = document.getElementById("loader");

    if (loader) {

        setTimeout(function() {

            loader.classList.add("hide");

            setTimeout(function() {
                loader.style.display = "none";
            }, 1000);

        }, 1200);

    }


    /* =====================================
       NAVBAR SAAT SCROLL
    ===================================== */

    const header = document.querySelector(".main-header");

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "header-scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();


    /* =====================================
       MENU MOBILE
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.querySelector(".main-nav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function() {

            mainNav.classList.toggle("active");
            menuToggle.classList.toggle("active");

        });

        mainNav.querySelectorAll("a").forEach(function(link) {

            link.addEventListener("click", function() {

                mainNav.classList.remove("active");
                menuToggle.classList.remove("active");

            });

        });

    }


    /* =====================================
       ANIMASI SECTION
    ===================================== */

    const sections = document.querySelectorAll(".section");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(

            function(entries, observer) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("section-visible");
                        observer.unobserve(entry.target);

                    }

                });

            },

            { threshold: 0.12 }

        );

        sections.forEach(function(section) {
            sectionObserver.observe(section);
        });

    } else {

        sections.forEach(function(section) {
            section.classList.add("section-visible");
        });

    }


    /* =====================================
       LIGHTBOX DOKUMENTASI + CERITA
    ===================================== */

    const galleryImages = document.querySelectorAll(".gallery-item img");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    if (lightbox && lightboxImage) {

        galleryImages.forEach(function(image) {

            image.addEventListener("click", function() {

                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt;

                // Ambil cerita dari tombol foto
                const trigger = image.closest(".gallery-story-trigger");

                const title = trigger?.dataset.title || "Dokumentasi PPI HSU";
                const date = trigger?.dataset.date || "";
                const location = trigger?.dataset.location || "";
                const story = trigger?.dataset.story || "";

                const captionTitle = document.getElementById("lightboxTitle");
                const captionDate = document.getElementById("lightboxDate");
                const captionLocation = document.getElementById("lightboxLocation");
                const captionStory = document.getElementById("lightboxStory");

                if (captionTitle) captionTitle.textContent = title;
                if (captionDate) captionDate.textContent = date;
                if (captionLocation) captionLocation.textContent = location;
                if (captionStory) captionStory.textContent = story;

                lightbox.classList.add("active");
                document.body.style.overflow = "hidden";

            });

        });


        // Tutup lightbox
        function closeLightbox() {

            lightbox.classList.remove("active");
            document.body.style.overflow = "";

        }

        if (lightboxClose) {

            lightboxClose.addEventListener("click", closeLightbox);

        }

        lightbox.addEventListener("click", function(event) {

            if (event.target === lightbox) {
                closeLightbox();
            }

        });

        document.addEventListener("keydown", function(event) {

            if (event.key === "Escape") {
                closeLightbox();
            }

        });

    }


    /* =====================================
       ANIMASI KARTU PROGRAM
    ===================================== */

    const programCards = document.querySelectorAll(".program-card");

    programCards.forEach(function(card, index) {

        card.style.transitionDelay = (index * 100) + "ms";

        card.addEventListener("mouseenter", function() {
            card.style.zIndex = "2";
        });

        card.addEventListener("mouseleave", function() {
            card.style.zIndex = "1";
        });

    });


    /* =====================================
       PARALLAX BERANDA
    ===================================== */

    const hero = document.querySelector(".hero");
    const heroBg = document.querySelector(".hero-bg");

    if (hero && heroBg) {

        window.addEventListener("scroll", function() {

            const scrollPosition = window.scrollY;
            const heroHeight = hero.offsetHeight;

            if (scrollPosition <= heroHeight) {

                heroBg.style.transform =
                    `translateY(${scrollPosition * 0.25}px) scale(1.05)`;

            }

        }, { passive: true });

    }


    /* =====================================
       ANIMASI TENTANG KAMI
    ===================================== */

    const aboutElements = document.querySelectorAll(
        ".profil-sejarah, .lambang-heading, .lambang-content, .lambang-value, .unsur-card, .jejak-heading, .timeline-item, .visimisi-card"
    );

    if ("IntersectionObserver" in window && aboutElements.length > 0) {

        aboutElements.forEach(function(element) {
            element.classList.add("about-reveal");
        });

        const aboutObserver = new IntersectionObserver(

            function(entries, observer) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("about-visible");
                        observer.unobserve(entry.target);

                    }

                });

            },

            { threshold: 0.12 }

        );

        aboutElements.forEach(function(element) {
            aboutObserver.observe(element);
        });

    } else {

        aboutElements.forEach(function(element) {
            element.classList.add("about-visible");
        });

    }


    /* =====================================
       INTERAKSI LOGO PPI
    ===================================== */

    const logoPPI = document.querySelector(".logo-interaktif");

    if (logoPPI) {

        logoPPI.addEventListener("click", function() {
            this.classList.toggle("logo-aktif");
        });

    }


    /* =====================================
       ACCORDION UNSUR LAMBANG
    ===================================== */

    const unsurCards = document.querySelectorAll(".unsur-card");

    unsurCards.forEach(function(card) {

        card.addEventListener("toggle", function() {

            if (this.open) {

                unsurCards.forEach(function(otherCard) {

                    if (otherCard !== card) {
                        otherCard.open = false;
                    }

                });

            }

        });

    });


    /* =====================================
       MODAL INFO PENGURUS
    ===================================== */

    const pengurusModal = document.getElementById("pengurusModal");

    if (pengurusModal) {

        // Klik area luar modal untuk menutup
        pengurusModal.addEventListener("click", function(event) {

            if (event.target === pengurusModal) {
                window.tutupInfoPengurus();
            }

        });

        // Tombol Escape untuk menutup modal
        document.addEventListener("keydown", function(event) {

            if (event.key === "Escape") {
                window.tutupInfoPengurus();
            }

        });

    }

});