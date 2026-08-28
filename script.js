/* ==================== script.js ==================== */
document.addEventListener('DOMContentLoaded', function() {

    // ----- DATA LAYER (localStorage) -----
    const DB_KEY = 'aloraData';
    const defaultData = {
        services: [
            { id: 's1', title: 'Luxury Suite', description: 'Spacious suite with king bed, private balcony and garden view.', price: 'R1800 / night', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=400&h=300&fit=crop' },
            { id: 's2', title: 'Standard Room', description: 'Comfortable double room with en-suite bathroom and work desk.', price: 'R1200 / night', image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&h=300&fit=crop' },
            { id: 's3', title: 'Venue Hire', description: 'Elegant event space for weddings, conferences, and private parties.', price: 'From R5000', image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=300&fit=crop' }
        ],
        gallery: [
            { id: 'g1', src: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=400&fit=crop&crop=center', caption: 'Lobby' },
            { id: 'g2', src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=400&fit=crop&crop=center', caption: 'Pool area' },
            { id: 'g3', src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=400&fit=crop&crop=center', caption: 'Dining' },
            { id: 'g4', src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop&crop=center', caption: 'Garden' }
        ],
        business: {
            name: 'ALORA COLLECTIVE',
            address: '643, 2 Festenstein Ave, Bethal 2309, Mpumalanga',
            phone: '082 821 8193',
            whatsapp: '+27 82 821 8193',
            about: 'Welcome to ALORA COLLECTIVE ACCOMMODATION AND VENUE — where comfort meets elegance. Nestled at 643, 2 Festenstein Ave, Bethal 2309, Mpumalanga, we offer a serene escape for travelers, business delegates, and event hosts. Our guest house combines modern amenities with warm South African hospitality, ensuring every stay is unforgettable.',
            logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=60&h=60&fit=crop&crop=center',
            hero: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=900&fit=crop&crop=center'
        }
    };

    function loadData() {
        const raw = localStorage.getItem(DB_KEY);
        if (raw) {
            try {
                const data = JSON.parse(raw);
                // ensure all keys exist
                for (let key in defaultData) {
                    if (!data[key]) data[key] = defaultData[key];
                }
                return data;
            } catch (e) { return JSON.parse(JSON.stringify(defaultData)); }
        }
        return JSON.parse(JSON.stringify(defaultData));
    }

    function saveData(data) {
        localStorage.setItem(DB_KEY, JSON.stringify(data));
    }

    let data = loadData();

    // Helper: generate short id
    function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

    // ----- RENDER FUNCTIONS -----

    function renderServices() {
        const grid = document.getElementById('servicesGrid');
        if (!grid) return;
        grid.innerHTML = data.services.map(s => `
            <div class="service-card" data-id="${s.id}">
                <img src="${s.image}" alt="${s.title}" loading="lazy" />
                <div class="body">
                    <h3>${s.title}</h3>
                    <div class="price">${s.price}</div>
                    <p>${s.description}</p>
                    <a href="https://wa.me/27828218193?text=Hello%20ALORA%20COLLECTIVE!%20I'm%20interested%20in%20${encodeURIComponent(s.title)}%20(${encodeURIComponent(s.price)})" target="_blank" class="btn btn-whatsapp">
                        <i class="fab fa-whatsapp"></i> Enquire via WhatsApp
                    </a>
                </div>
            </div>
        `).join('');
    }

    function renderGallery() {
        const grid = document.getElementById('galleryGrid');
        if (!grid) return;
        grid.innerHTML = data.gallery.map(g => `
            <div class="gallery-item">
                <img src="${g.src}" alt="${g.caption || 'Gallery'}" loading="lazy" />
                ${g.caption ? `<div class="caption">${g.caption}</div>` : ''}
            </div>
        `).join('');
    }

    function renderBusiness() {
        const b = data.business;
        // Nav logo
        const logoImg = document.getElementById('navLogo');
        if (logoImg) logoImg.src = b.logo || defaultData.business.logo;
        // Hero
        const hero = document.querySelector('.hero');
        if (hero) hero.style.backgroundImage = `url('${b.hero || defaultData.business.hero}')`;
        // About text
        const aboutP = document.getElementById('aboutText');
        if (aboutP) aboutP.innerHTML = b.about || defaultData.business.about;
        // Address, phone, whatsapp in about
        document.getElementById('bizAddressDisplay').textContent = b.address || defaultData.business.address;
        document.getElementById('bizPhoneDisplay').textContent = b.phone || defaultData.business.phone;
        document.getElementById('bizWhatsappDisplay').textContent = b.whatsapp || defaultData.business.whatsapp;
        // Contact
        document.getElementById('bizAddressContact').textContent = b.address || defaultData.business.address;
        const phoneLink = document.getElementById('bizPhoneContact');
        if (phoneLink) {
            phoneLink.textContent = b.phone || defaultData.business.phone;
            phoneLink.href = `tel:${(b.phone || defaultData.business.phone).replace(/\s/g,'')}`;
        }
        const waLink = document.getElementById('bizWhatsappContact');
        if (waLink) {
            waLink.textContent = b.whatsapp || defaultData.business.whatsapp;
            waLink.href = `https://wa.me/${(b.whatsapp || defaultData.business.whatsapp).replace(/[^0-9]/g,'')}`;
        }
        // Also update hero WhatsApp and Call buttons (static, but we keep them)
    }

    function renderAdminServices() {
        const tbody = document.getElementById('adminServicesBody');
        if (!tbody) return;
        tbody.innerHTML = data.services.map(s => `
            <tr>
                <td><img src="${s.image}" alt="${s.title}" /></td>
                <td>${s.title}</td>
                <td>${s.price}</td>
                <td class="actions">
                    <button class="edit-btn" data-id="${s.id}"><i class="fas fa-edit"></i></button>
                    <button class="delete-btn" data-id="${s.id}"><i class="fas fa-trash-alt"></i></button>
                </td>
            </tr>
        `).join('');
        // Attach events
        tbody.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => editService(btn.dataset.id));
        });
        tbody.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => deleteService(btn.dataset.id));
        });
    }

    function renderAdminGallery() {
        const grid = document.getElementById('adminGalleryGrid');
        if (!grid) return;
        grid.innerHTML = data.gallery.map(g => `
            <div class="admin-gallery-item">
                <img src="${g.src}" alt="${g.caption || ''}" />
                ${g.caption ? `<div class="caption-badge">${g.caption}</div>` : ''}
                <button class="remove-btn" data-id="${g.id}"><i class="fas fa-times"></i></button>
            </div>
        `).join('');
        grid.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                if (confirm('Delete this gallery image?')) {
                    data.gallery = data.gallery.filter(g => g.id !== id);
                    saveData(data);
                    renderAll();
                }
            });
        });
    }

    function renderAll() {
        renderServices();
        renderGallery();
        renderBusiness();
        renderAdminServices();
        renderAdminGallery();
        // Also update admin form fields with current business data
        const b = data.business;
        document.getElementById('bizName').value = b.name || '';
        document.getElementById('bizAddress').value = b.address || '';
        document.getElementById('bizPhone').value = b.phone || '';
        document.getElementById('bizWhatsapp').value = b.whatsapp || '';
        document.getElementById('bizAbout').value = b.about || '';
        document.getElementById('bizLogo').value = b.logo || '';
        document.getElementById('bizHero').value = b.hero || '';
    }

    // ----- ADMIN SERVICE CRUD -----

    function editService(id) {
        const s = data.services.find(serv => serv.id === id);
        if (!s) return;
        document.getElementById('serviceFormId').value = s.id;
        document.getElementById('serviceFormTitleInput').value = s.title;
        document.getElementById('serviceFormDescInput').value = s.description;
        document.getElementById('serviceFormPriceInput').value = s.price;
        document.getElementById('serviceFormImageInput').value = s.image;
        document.getElementById('serviceFormTitle').textContent = 'Edit Service';
        document.getElementById('serviceFormPanel').style.display = 'block';
        // clear file input
        document.getElementById('serviceFormImageFile').value = '';
    }

    function deleteService(id) {
        if (!confirm('Delete this service?')) return;
        data.services = data.services.filter(s => s.id !== id);
        saveData(data);
        renderAll();
    }

    // ----- EVENT LISTENERS -----

    // Nav toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
    }

    // Admin modal
    const adminLink = document.getElementById('adminLink');
    const adminModal = document.getElementById('adminModal');
    const adminClose = document.getElementById('adminModalClose');
    if (adminLink && adminModal) {
        adminLink.addEventListener('click', (e) => {
            e.preventDefault();
            adminModal.classList.add('open');
            // reset login/dashboard
            document.getElementById('adminLoginForm').style.display = 'block';
            document.getElementById('adminDashboard').style.display = 'none';
            document.getElementById('adminPassword').value = '';
        });
        adminClose.addEventListener('click', () => adminModal.classList.remove('open'));
        adminModal.addEventListener('click', (e) => {
            if (e.target === adminModal) adminModal.classList.remove('open');
        });
    }

    // Admin login
    document.getElementById('adminLoginBtn').addEventListener('click', function() {
        const pass = document.getElementById('adminPassword').value;
        if (pass === 'admin123') {
            document.getElementById('adminLoginForm').style.display = 'none';
            document.getElementById('adminDashboard').style.display = 'block';
            renderAll(); // refresh admin data
        } else {
            alert('Incorrect password. Try admin123');
        }
    });

    // Admin tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.remove('active'));
            document.getElementById(this.dataset.tab).classList.add('active');
        });
    });

    // Add service button
    document.getElementById('addServiceBtn').addEventListener('click', function() {
        document.getElementById('serviceFormId').value = '';
        document.getElementById('serviceFormTitleInput').value = '';
        document.getElementById('serviceFormDescInput').value = '';
        document.getElementById('serviceFormPriceInput').value = '';
        document.getElementById('serviceFormImageInput').value = '';
        document.getElementById('serviceFormTitle').textContent = 'Add Service';
        document.getElementById('serviceFormPanel').style.display = 'block';
        document.getElementById('serviceFormImageFile').value = '';
    });

    // Service form cancel
    document.getElementById('serviceFormCancel').addEventListener('click', function() {
        document.getElementById('serviceFormPanel').style.display = 'none';
    });

    // Service form save
    document.getElementById('serviceFormSave').addEventListener('click', function() {
        const id = document.getElementById('serviceFormId').value;
        const title = document.getElementById('serviceFormTitleInput').value.trim();
        const desc = document.getElementById('serviceFormDescInput').value.trim();
        const price = document.getElementById('serviceFormPriceInput').value.trim();
        let image = document.getElementById('serviceFormImageInput').value.trim();
        // Check if file uploaded
        const fileInput = document.getElementById('serviceFormImageFile');
        if (fileInput.files && fileInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                image = e.target.result;
                saveService(id, title, desc, price, image);
            };
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            saveService(id, title, desc, price, image);
        }
    });

    function saveService(id, title, desc, price, image) {
        if (!title || !desc || !price || !image) {
            alert('Please fill all fields and provide an image.');
            return;
        }
        if (id) {
            // edit
            const existing = data.services.find(s => s.id === id);
            if (existing) {
                existing.title = title;
                existing.description = desc;
                existing.price = price;
                existing.image = image;
            }
        } else {
            // add
            data.services.push({ id: genId(), title, description: desc, price, image });
        }
        saveData(data);
        document.getElementById('serviceFormPanel').style.display = 'none';
        renderAll();
    }

    // Gallery add
    document.getElementById('addGalleryBtn').addEventListener('click', function() {
        document.getElementById('galleryFormPanel').style.display = 'block';
        document.getElementById('galleryFormImageInput').value = '';
        document.getElementById('galleryFormCaptionInput').value = '';
        document.getElementById('galleryFormImageFile').value = '';
    });

    document.getElementById('galleryFormCancel').addEventListener('click', function() {
        document.getElementById('galleryFormPanel').style.display = 'none';
    });

    document.getElementById('galleryFormSave').addEventListener('click', function() {
        let src = document.getElementById('galleryFormImageInput').value.trim();
        const caption = document.getElementById('galleryFormCaptionInput').value.trim();
        const fileInput = document.getElementById('galleryFormImageFile');
        if (fileInput.files && fileInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                src = e.target.result;
                addGalleryItem(src, caption);
            };
            reader.readAsDataURL(fileInput.files[0]);
        } else {
            if (!src) { alert('Please provide an image URL or upload a file.'); return; }
            addGalleryItem(src, caption);
        }
    });

    function addGalleryItem(src, caption) {
        data.gallery.push({ id: genId(), src, caption });
        saveData(data);
        document.getElementById('galleryFormPanel').style.display = 'none';
        renderAll();
    }

    // Business info save
    document.getElementById('bizSaveBtn').addEventListener('click', function() {
        const biz = data.business;
        biz.name = document.getElementById('bizName').value.trim() || biz.name;
        biz.address = document.getElementById('bizAddress').value.trim() || biz.address;
        biz.phone = document.getElementById('bizPhone').value.trim() || biz.phone;
        biz.whatsapp = document.getElementById('bizWhatsapp').value.trim() || biz.whatsapp;
        biz.about = document.getElementById('bizAbout').value.trim() || biz.about;
        biz.logo = document.getElementById('bizLogo').value.trim() || biz.logo;
        biz.hero = document.getElementById('bizHero').value.trim() || biz.hero;
        // Check file uploads for logo and hero
        const logoFile = document.getElementById('bizLogoFile');
        if (logoFile.files && logoFile.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                biz.logo = e.target.result;
                saveData(data);
                renderAll();
            };
            reader.readAsDataURL(logoFile.files[0]);
        }
        const heroFile = document.getElementById('bizHeroFile');
        if (heroFile.files && heroFile.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                biz.hero = e.target.result;
                saveData(data);
                renderAll();
            };
            reader.readAsDataURL(heroFile.files[0]);
        }
        // If no files, save immediately
        if ((!logoFile.files || logoFile.files.length === 0) && (!heroFile.files || heroFile.files.length === 0)) {
            saveData(data);
            renderAll();
            alert('Business info updated!');
        } else {
            // wait for async
            setTimeout(() => { alert('Business info updated!'); }, 500);
        }
    });

    // ----- DRAG & DROP for drop zones -----
    function setupDropZone(zoneId, fileInputId, callback) {
        const zone = document.getElementById(zoneId);
        const input = document.getElementById(fileInputId);
        if (!zone || !input) return;
        zone.addEventListener('click', () => input.click());
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('dragover');
        });
        zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                input.files = e.dataTransfer.files;
                // trigger change event to update the UI if needed
                input.dispatchEvent(new Event('change'));
                if (callback) callback(e.dataTransfer.files[0]);
            }
        });
        input.addEventListener('change', () => {
            if (input.files && input.files[0]) {
                // show file name or preview
                const label = zone.querySelector('p');
                if (label) label.textContent = `Selected: ${input.files[0].name}`;
            }
        });
    }

    setupDropZone('serviceDropZone', 'serviceFormImageFile');
    setupDropZone('galleryDropZone', 'galleryFormImageFile');
    setupDropZone('logoDropZone', 'bizLogoFile');
    setupDropZone('heroDropZone', 'bizHeroFile');

    // ----- INITIAL RENDER -----
    renderAll();

    // Also handle contact form submission (just alert)
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) navMenu.classList.remove('open');
        });
    });

});