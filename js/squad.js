document.addEventListener('DOMContentLoaded', function() {
    // Data gambar
    const galleryItemsData = [
        {
            src: "../images/gembul.jpeg",
            alt: "punggawa",
            category: "punggawa",
            title: "Gembul el klemer",
            description: "Kirik yg digadang-gadang bisa menjaga rumah, malah dia yang dijaga rumah. Hadeh"
        },
        {
            src: "../images/keluarga.jpeg",
            alt: "keluarga",
            category: "keluarga",
            title: "La Famiglia",
            description: "Keluarga full team + cucu, senyum pura-pura tanggal muda :)"
        },
        {
            src: "../images/kinkin1.jpeg",
            alt: "cucu",
            category: "cucu",
            title: "Kindara",
            description: "Gue kece dari lahir"
        },
        {
            src: "../images/aga1.jpeg",
            alt: "anak",
            category: "anak",
            title: "Akhiles el Alien",
            description: "Anak bontot yang mengabdi untuk nagari di tanah Kalimantan"
        },
        {
            src: "../images/neko2.jpeg",
            alt: "punggawa",
            category: "punggawa",
            title: "Koneng",
            description: "Anak dari Queen Fatin"
        },
        {
            src: "../images/cucu1.jpeg",
            alt: "cucu",
            category: "cucu",
            title: "Agas Kinkin",
            description: "Jatah preman, saat cucu jadi penguasa rumah"
        },
        {
            src: "../images/olaf1.jpeg",
            alt: "anak",
            category: "anak",
            title: "Olaf el Gulma",
            description: "Anak pertama yang menyabet gelar S2, meskipun harus berdarah-darah"
        },
        {
            src: "../images/pico.jpeg",
            alt: "punggawa",
            category: "punggawa",
            title: "Pico el Gonggong",
            description: "Kirik yang digadang-gadang tumbuh garang dan keren tapi ternyata isinya hanya mbadog dan mbadog"
        },
        {
            src: "../images/agas1.jpeg",
            alt: "cucu",
            category: "cucu",
            title: "Agastya",
            description: "Pada saat masih suka nangis dengan teriakan 'Bundaaa Bundaa :('"
        },
        {
            src: "../images/bapak1.jpeg",
            alt: "orangtua",
            category: "orangtua",
            title: "Gudono el Padre",
            description: "Mejeng di depan mobil kesayangan"
        },
        {
            src: "../images/ibu1.jpeg",
            alt: "orangtua",
            category: "orangtua",
            title: "Murtini el Madre",
            description: "Eksis di depan patung Paus John 2 setelah tugas koor di Goa Maria Kaliori"
        },
        {
            src: "../images/keluarga2.jpeg",
            alt: "keluarga",
            category: "keluarga",
            title: "Santap malam untuk memperkuat jiwa raga",
            description: "Kenangan di rumah peninggalan belanda"
        },
        {
            src: "../images/anobey1.jpeg",
            alt: "anak",
            category: "anak",
            title: "Anobey el Setrong",
            description: "Anak ke 4 kesayangan Bunda Maria"
        },
        {
            src: "../images/neko1.jpeg",
            alt: "punggawa",
            category: "punggawa",
            title: "Lulu",
            description: "Anak dari Queen Fatin yang bulunya paling panjang"
        },
        {
            src: "../images/ulangtahun.jpeg",
            alt: "keluarga",
            category: "keluarga",
            title: "Guido's Birthday",
            description: "Ulang tahun Guido tahun 2025"
        }
    ];

    // Variabel global
    const gallery = document.getElementById('gallery');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const pageStatus = document.getElementById('page-status');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const pageNumbers = document.getElementById('page-numbers');
    
    const itemsPerPage = 6;
    let currentPage = 1;
    let currentFilter = 'all';
    let filteredItems = [...galleryItemsData];
    
    // Inisialisasi gallery
    function initializeGallery() {
        renderGallery();
        updatePagination();
    }
    
    // Render gallery items
    function renderGallery() {
        gallery.innerHTML = '';
        
        // Hitung indeks untuk pagination
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const itemsToShow = filteredItems.slice(startIndex, endIndex);
        
        // Update status halaman
        const totalItems = filteredItems.length;
        const startItem = totalItems > 0 ? startIndex + 1 : 0;
        const endItem = Math.min(endIndex, totalItems);
        pageStatus.textContent = `Menampilkan ${startItem}-${endItem} dari ${totalItems} foto`;
        
        // Render setiap item
        itemsToShow.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-category', item.category);
            galleryItem.setAttribute('data-index', startIndex + index);
            
            galleryItem.innerHTML = `
                <img src="${item.src}" alt="${item.alt}" loading="lazy">
                <div class="image-info">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <span class="image-category">${getCategoryName(item.category)}</span>
                </div>
            `;
            
            gallery.appendChild(galleryItem);
        });
        
        // Set event listeners untuk lightbox
        attachLightboxListeners();
    }
    
    // Get category name for display
    function getCategoryName(category) {
        const categoryNames = {
            'all': 'Semua',
            'keluarga': 'Keluarga',
            'orangtua': 'Orang Tua',
            'anak': 'Anak',
            'cucu': 'Cucu',
            'punggawa': 'Punggawa'
        };
        return categoryNames[category] || category;
    }
    
    // Update pagination controls
    function updatePagination() {
        const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
        
        // Update tombol previous/next
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
        
        // Update nomor halaman
        pageNumbers.innerHTML = '';
        
        // Tampilkan maksimal 5 nomor halaman
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, startPage + 4);
        
        // Sesuaikan jika tidak cukup halaman
        if (endPage - startPage < 4) {
            startPage = Math.max(1, endPage - 4);
        }
        
        for (let i = startPage; i <= endPage; i++) {
            const pageNumber = document.createElement('div');
            pageNumber.className = `page-number ${i === currentPage ? 'active' : ''}`;
            pageNumber.textContent = i;
            pageNumber.addEventListener('click', () => {
                if (i !== currentPage) {
                    currentPage = i;
                    renderGallery();
                    updatePagination();
                }
            });
            pageNumbers.appendChild(pageNumber);
        }
    }
    
    // Filter items berdasarkan kategori
    function filterItems(category) {
        currentFilter = category;
        currentPage = 1; // Reset ke halaman pertama saat filter berubah
        
        if (category === 'all') {
            filteredItems = [...galleryItemsData];
        } else {
            filteredItems = galleryItemsData.filter(item => item.category === category);
        }
        
        renderGallery();
        updatePagination();
    }
    
    // Event listeners untuk filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Hapus kelas active dari semua tombol
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Tambah kelas active ke tombol yang diklik
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            filterItems(filterValue);
        });
    });
    
    // Event listeners untuk pagination
    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderGallery();
            updatePagination();
            window.scrollTo({ top: gallery.offsetTop - 100, behavior: 'smooth' });
        }
    });
    
    nextPageBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderGallery();
            updatePagination();
            window.scrollTo({ top: gallery.offsetTop - 100, behavior: 'smooth' });
        }
    });
    
    // Lightbox functionality
    function attachLightboxListeners() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        const lightboxCaption = document.getElementById('lightbox-caption');
        const closeLightbox = document.getElementById('close-lightbox');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        let currentImageIndex = 0;
        
        // Fungsi untuk membuka lightbox
        function openLightbox(index) {
            const item = filteredItems[index];
            
            lightboxImg.src = item.src;
            lightboxImg.alt = item.alt;
            lightboxCaption.textContent = item.title;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            currentImageIndex = index;
        }
        
        // Event listener untuk setiap item galeri
        document.querySelectorAll('.gallery-item').forEach((item, index) => {
            // Hitung indeks global berdasarkan halaman dan posisi
            const pageIndex = (currentPage - 1) * itemsPerPage;
            const globalIndex = pageIndex + index;
            
            item.addEventListener('click', () => {
                openLightbox(globalIndex);
            });
        });
        
        // Event listener untuk menutup lightbox
        closeLightbox.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        // Event listener untuk klik di luar gambar lightbox
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
        
        // Event listener untuk tombol navigasi lightbox
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentImageIndex = (currentImageIndex - 1 + filteredItems.length) % filteredItems.length;
            openLightbox(currentImageIndex);
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentImageIndex = (currentImageIndex + 1) % filteredItems.length;
            openLightbox(currentImageIndex);
        });
        
        // Navigasi dengan keyboard
        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            
            if (e.key === 'Escape') {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                currentImageIndex = (currentImageIndex - 1 + filteredItems.length) % filteredItems.length;
                openLightbox(currentImageIndex);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                currentImageIndex = (currentImageIndex + 1) % filteredItems.length;
                openLightbox(currentImageIndex);
            }
        });
    }
    
    // Inisialisasi gallery
    initializeGallery();
});