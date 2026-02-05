// Data video untuk simulasi
        const videoData = {
            video1: {
                title: "Salju di Belanda",
                description: "Hamparan salju di sekitar apartemen, menjadi saksi bisu bahwa mencari euro tidak selalu mudah",
                src: "../images/belanda1.mp4"
            },
            video2: {
                title: "Gimbul dalam AI",
                description: "Gimbul yang mletre berubah menjadi Gimbul yang gagah",
                src: "../images/gembul.mp4"
            },
            video3: {
                title: "Olaf Sang Magister",
                description: "Proficiat untuk gelar S2 nya, Shyantica Squad turut bangga",
                src: "../images/olaf.mp4"
            },
            video4: {
                title: "Member EXO yang baru",
                description: "Rekaman langsung tanah banjir pekalongan untuk EXO L semuanya",
                src: "../images/anobey.mp4"
            },
            
        };
        
        // Filter kategori video
        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', function() {
                // Hapus class active dari semua tombol
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Tambah class active ke tombol yang diklik
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                const videoItems = document.querySelectorAll('.video-item');
                
                videoItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
        
        // Modal video
        const videoModal = document.getElementById('videoModal');
        const modalVideo = document.getElementById('modal-video');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');
        const closeModal = document.getElementById('closeModal');
        
        // Buka modal ketika tombol play diklik
        document.querySelectorAll('.play-button').forEach(button => {
            button.addEventListener('click', function() {
                const videoId = this.getAttribute('data-video-id');
                const video = videoData[videoId];
                
                modalVideo.src = video.src;
                modalTitle.textContent = video.title;
                modalDescription.textContent = video.description;
                
                videoModal.style.display = 'flex';
                modalVideo.play();
            });
        });
        
        // Tutup modal
        closeModal.addEventListener('click', function() {
            videoModal.style.display = 'none';
            modalVideo.pause();
        });
        
        // Tutup modal ketika klik di luar konten
        window.addEventListener('click', function(event) {
            if (event.target === videoModal) {
                videoModal.style.display = 'none';
                modalVideo.pause();
            }
        });