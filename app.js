(() => {
  'use strict';

  /* ================================
     DEFAULT CONTENT & STARTER PHOTOS
     ================================ */
  const STORAGE_KEYS = {
    PROFILE: 'bday_profile_kavya_v1',
    WISHES: 'bday_wishes_kaviya_v2',
    HIDDEN_STARTERS: 'bday_hidden_starters_v1'
  };

  const DEFAULT_PROFILE = {
    name: 'Kaviya',
    dateText: 'Warning: Birthday Queen Rolling Through! 🚧✨',
    subtitle: 'Unstoppable energy, loud laughs, and flattening every boring moment in her path — here is to another epic year of our one and only Road Roller!',
    letterBody: 'Happy Birthday, Kaviya! We may tease you as our favorite "Road Roller" 🤣🤣, but honestly, nobody brings as much unstoppable energy, warmth, and non-stop laughter into our lives as you do. Keep rolling through every goal, flattening every obstacle, and shining brighter than ever. So lucky to have you as a friend!',
    letterSign: 'Keep rolling, Road Roller! ✨🚜'
  };

  const KU_KAVIYA_TAMIL_SONG = `என்னோடு நீ இருந்தால்
உயிரோடு நான் இருப்பேன்
என்னோடு நீ இருந்தால்
உயிரோடு நான் இருப்பேன்
என்னோடு நீ இருந்தால்
உயிரோடு நான் இருப்பேன் (இருப்பேன்)
என்னோடு நீ இருந்தால் (நீ இருந்தால்)
உயிரோடு நான் இருப்பேன் (இருப்பேன்)
என்னோடு நீ இருந்தால்
உயிரோடு நான் இருப்பேன்`;

  const KIRI_TAMIL_SONG = `நட்புக்கு வயதில்லை
என்று ஒரு ஞானி
சொன்னானே ஓ
சொன்னானே
மெய்யான நட்புகிங்கே
பிரிவில்லை என்றும்
சொன்னானே ஓ
சொன்னானே`;

  const JIL_TAMIL_SONG = `என் ஃபிரண்ட போல
யாரு மச்சான் அவன் ட்ரெண்ட
எல்லாம் மாத்தி வச்சான்
நீ எங்க போன எங்க மச்சான்
என்ன எண்ணி எண்ணி ஏங்க
வச்சான் நட்பால நம்ம நெஞ்ச
தச்சான் நம் கண்ணில் நீர
பொங்க வச்சான்`;

  const DEFAULT_WISHES = [
    {
      id: 'w-ku-kaviya',
      author: 'Ku Kaviya',
      emoji: '🎉',
      message: KU_KAVIYA_TAMIL_SONG
    },
    {
      id: 'w-kiri',
      author: 'Kiri',
      emoji: '🥂',
      message: KIRI_TAMIL_SONG
    },
    {
      id: 'w-jil',
      author: 'Jil',
      emoji: '🎵',
      message: JIL_TAMIL_SONG
    },
    {
      id: 'w-1',
      author: 'Your Bestie',
      emoji: '🚜',
      message: 'Happy Birthday Kaviya!! Make way everyone, the Road Roller is officially leveling up today 🤣🤣🎂'
    },
    {
      id: 'w-2',
      author: 'The Squad',
      emoji: '🥂',
      message: 'Cheers to our unstoppable Road Roller! Thank you for always bringing the loudest laughs and best vibes.'
    },
    {
      id: 'w-3',
      author: 'Forever Fan',
      emoji: '✨',
      message: 'May this year be as bold, joyful, and iconic as you are, Kaviya! Keep shining & rolling!'
    }
  ];

  // Crisp, artistic SVG placeholder cards so the moving gallery shines immediately
  function makeArtCard(bg1, bg2, accent, emoji, title) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </linearGradient>
        </defs>
        <rect width="600" height="450" fill="url(#g)"/>
        <circle cx="110" cy="95" r="85" fill="${accent}" opacity="0.22"/>
        <circle cx="510" cy="370" r="120" fill="#ffffff" opacity="0.16"/>
        <circle cx="480" cy="80" r="36" fill="${accent}" opacity="0.28"/>
        <text x="300" y="220" text-anchor="middle" font-size="96">${emoji}</text>
        <text x="300" y="315" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="32" font-weight="bold" opacity="0.95">${title}</text>
      </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
  }

  const STARTER_PHOTOS = [
    {
      id: 'starter-1',
      src: makeArtCard('#2d1b4e', '#f27aa8', '#f6c46c', '🚜', 'Road Roller Incoming!'),
      caption: 'Make way for Kaviya 🤣🤣',
      date: 'Legendary Nickname',
      isStarter: true
    },
    {
      id: 'starter-2',
      src: makeArtCard('#ff9a9e', '#fad0c4', '#ffffff', '🎉', 'Unforgettable Laughs'),
      caption: 'Non-stop comedy with Kaviya',
      date: 'Best Times',
      isStarter: true
    },
    {
      id: 'starter-3',
      src: makeArtCard('#41295a', '#2f0743', '#f6c46c', '👑', 'Birthday Queen'),
      caption: 'Always the main character ✨',
      date: 'Pure Magic',
      isStarter: true
    },
    {
      id: 'starter-4',
      src: makeArtCard('#f6a56c', '#e66497', '#fff2cc', '🎂', 'Cake Time!'),
      caption: 'No road roller can stop this party!',
      date: 'Celebration',
      isStarter: true
    },
    {
      id: 'starter-5',
      src: makeArtCard('#6a4bc4', '#b86bf8', '#ffd485', '📸', 'Captured Smiles'),
      caption: 'Moments we never want to forget',
      date: 'Best Friends',
      isStarter: true
    },
    {
      id: 'starter-6',
      src: makeArtCard('#1d2b64', '#f8cdda', '#f6c46c', '🌟', 'Keep Rolling Big'),
      caption: 'To all the adventures ahead, Kaviya!',
      date: 'New Chapter',
      isStarter: true
    }
  ];

  /* ================================
     INDEXEDDB FOR UPLOADED PHOTOS
     ================================ */
  const DB_NAME = 'BirthdayGalleryDB';
  const STORE_NAME = 'photos';

  function openPhotoDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getAllSavedPhotos() {
    try {
      const db = await openPhotoDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function savePhotoToDB(photo) {
    const db = await openPhotoDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(photo);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function deletePhotoFromDB(id) {
    const db = await openPhotoDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  /* ================================
     STATE
     ================================ */
  let profile = loadJSON(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE);
  let wishes = loadJSON(STORAGE_KEYS.WISHES, DEFAULT_WISHES);
  let hiddenStarters = loadJSON(STORAGE_KEYS.HIDDEN_STARTERS, []);
  let uploadedPhotos = [];
  let pendingUploads = [];
  let lightboxIndex = 0;

  // Ensure saved profile & wishes use "Kaviya" instead of "Kavya"
  (function syncKaviyaSpelling() {
    let profileChanged = false;
    for (const key of Object.keys(profile)) {
      if (typeof profile[key] === 'string' && profile[key].includes('Kavya')) {
        profile[key] = profile[key].replace(/Kavya/g, 'Kaviya');
        profileChanged = true;
      }
    }
    if (profileChanged) saveJSON(STORAGE_KEYS.PROFILE, profile);

    let wishesChanged = false;
    wishes.forEach(w => {
      if (typeof w.message === 'string' && w.message.includes('Kavya')) {
        w.message = w.message.replace(/Kavya/g, 'Kaviya');
        wishesChanged = true;
      }
    });
    if (wishesChanged) saveJSON(STORAGE_KEYS.WISHES, wishes);
  })();

  // Ensure Jil's Tamil friendship song wish is updated even if an older wish was saved in browser storage
  (function syncJilTamilSongWish() {
    let changed = false;
    const jilIndex = wishes.findIndex(w => (w.author || '').trim().toLowerCase() === 'jil');
    if (jilIndex !== -1) {
      if (wishes[jilIndex].message !== JIL_TAMIL_SONG) {
        wishes[jilIndex].message = JIL_TAMIL_SONG;
        wishes[jilIndex].emoji = '🎵';
        changed = true;
      }
    } else {
      wishes.unshift({
        id: 'w-jil',
        author: 'Jil',
        emoji: '🎵',
        message: JIL_TAMIL_SONG
      });
      changed = true;
    }
    if (changed) {
      saveJSON(STORAGE_KEYS.WISHES, wishes);
    }
  })();

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore quota errors
    }
  }

  function getActivePhotos() {
    const visibleStarters = STARTER_PHOTOS.filter(p => !hiddenStarters.includes(p.id));
    // Show user's uploaded photos first, followed by remaining starter cards
    return [...uploadedPhotos].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).concat(visibleStarters);
  }

  /* ================================
     DOM REFERENCES
     ================================ */
  const $ = (id) => document.getElementById(id);

  const navbar = $('navbar');
  const marqueeTrack1 = $('marquee-track-1');
  const marqueeTrack2 = $('marquee-track-2');
  const photoGrid = $('photo-grid');
  const marqueeView = $('marquee-view');
  const gridView = $('grid-view');
  const viewReelBtn = $('view-reel-btn');
  const viewGridBtn = $('view-grid-btn');

  const uploadModal = $('upload-modal');
  const dropzone = $('photo-dropzone');
  const fileInput = $('photo-file-input');
  const pendingUploadsWrap = $('pending-uploads');
  const pendingList = $('pending-list');
  const pendingCount = $('pending-count');
  const savePhotosBtn = $('save-photos-btn');

  const customizeModal = $('customize-modal');
  const customizeForm = $('customize-form');

  const lightbox = $('lightbox');
  const lightboxImg = $('lightbox-img');
  const lightboxCaption = $('lightbox-caption');
  const lightboxDate = $('lightbox-date');

  const toastEl = $('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  /* ================================
     RENDER PROFILE TEXT
     ================================ */
  function renderProfile() {
    const name = profile.name || DEFAULT_PROFILE.name;
    document.title = `Happy Birthday ${name} (Road Roller)! ✨`;
    const giftNameEl = $('gift-friend-name');
    if (giftNameEl) giftNameEl.textContent = name;
    $('nav-title').textContent = `${name}'s Birthday`;
    $('hero-date-text').textContent = profile.dateText || DEFAULT_PROFILE.dateText;
    $('friend-name-display').textContent = name;
    $('hero-subtitle-display').textContent = profile.subtitle || DEFAULT_PROFILE.subtitle;
    $('letter-greeting').textContent = `Dearest ${name} (Road Roller 🤣),`;
    $('letter-body-display').textContent = profile.letterBody || DEFAULT_PROFILE.letterBody;
    $('letter-sign-display').textContent = profile.letterSign || DEFAULT_PROFILE.letterSign;
    $('footer-name').textContent = name;
  }

  /* ================================
     RENDER MOVING REEL & 3D WALL
     ================================ */
  const TILTS = [-3.2, 2.4, -1.8, 3.1, -2.6, 1.9];

  function createPolaroidElement(photo, index, enable3DTilt = false) {
    const card = document.createElement('article');
    card.className = 'polaroid';
    card.style.setProperty('--tilt', `${TILTS[index % TILTS.length]}deg`);

    const imgWrap = document.createElement('div');
    imgWrap.className = 'polaroid-img-wrap';
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.caption || 'Birthday memory';
    img.loading = 'lazy';
    imgWrap.appendChild(img);

    const cap = document.createElement('p');
    cap.className = 'polaroid-caption';
    cap.textContent = photo.caption || 'Sweet Memory ✨';

    const date = document.createElement('p');
    date.className = 'polaroid-date';
    date.textContent = photo.date || '';

    card.append(imgWrap, cap, date);

    card.addEventListener('click', () => openLightbox(photo.id));

    if (enable3DTilt) {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg) translateY(-8px) scale(1.03)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    }

    return card;
  }

  function renderGallery() {
    const photos = getActivePhotos();

    // 1. Moving Marquee (ensure enough items to loop seamlessly)
    marqueeTrack1.innerHTML = '';
    marqueeTrack2.innerHTML = '';

    if (photos.length === 0) {
      marqueeTrack1.innerHTML = '<p style="padding:24px;color:#685c77;">No photos yet — click "+ Upload Photos" to add your favorite memories!</p>';
    } else {
      let rowBase = [...photos];
      while (rowBase.length < 6) {
        rowBase = rowBase.concat(photos);
      }
      // Duplicate set twice for seamless -50% CSS marquee loop
      const row1Items = [...rowBase, ...rowBase];
      const row2Base = [...rowBase].reverse();
      const row2Items = [...row2Base, ...row2Base];

      row1Items.forEach((photo, idx) => {
        marqueeTrack1.appendChild(createPolaroidElement(photo, idx, false));
      });
      row2Items.forEach((photo, idx) => {
        marqueeTrack2.appendChild(createPolaroidElement(photo, idx + 2, false));
      });
    }

    // 2. 3D Memory Wall Grid
    photoGrid.innerHTML = '';
    photos.forEach((photo, idx) => {
      photoGrid.appendChild(createPolaroidElement(photo, idx, true));
    });
  }

  async function removePhoto(photo) {
    if (photo.isStarter) {
      if (!hiddenStarters.includes(photo.id)) {
        hiddenStarters.push(photo.id);
        saveJSON(STORAGE_KEYS.HIDDEN_STARTERS, hiddenStarters);
      }
    } else {
      await deletePhotoFromDB(photo.id);
      uploadedPhotos = uploadedPhotos.filter(p => p.id !== photo.id);
    }
    renderGallery();
    showToast('Photo removed from gallery');
  }

  /* ================================
     PHOTO UPLOAD & COMPRESSION
     ================================ */
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          resolve(dataUrl);
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleSelectedFiles(fileList) {
    const files = Array.from(fileList).filter(f => f.type.startsWith('image/'));
    if (files.length === 0) {
      showToast('Please select image files (JPG, PNG, WebP)');
      return;
    }

    for (const file of files) {
      try {
        const src = await compressImageFile(file);
        const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
        pendingUploads.push({
          id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          src,
          caption: cleanName.slice(0, 48) || 'Best Memory ✨',
          date: new Date().toLocaleDateString(undefined, { month: 'short', year: 'numeric' }),
          createdAt: Date.now()
        });
      } catch {
        showToast(`Could not load ${file.name}`);
      }
    }
    renderPendingUploads();
  }

  function renderPendingUploads() {
    if (pendingUploads.length === 0) {
      pendingUploadsWrap.classList.add('hidden');
      savePhotosBtn.disabled = true;
      return;
    }

    pendingUploadsWrap.classList.remove('hidden');
    savePhotosBtn.disabled = false;
    pendingCount.textContent = `${pendingUploads.length} photo${pendingUploads.length > 1 ? 's' : ''} ready`;
    pendingList.innerHTML = '';

    pendingUploads.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'pending-item';

      const thumb = document.createElement('img');
      thumb.src = item.src;
      thumb.alt = 'Preview';

      const inputs = document.createElement('div');
      inputs.className = 'pending-item-inputs';

      const capInput = document.createElement('input');
      capInput.type = 'text';
      capInput.placeholder = 'Write a caption...';
      capInput.value = item.caption;
      capInput.maxLength = 60;
      capInput.addEventListener('input', (e) => {
        pendingUploads[idx].caption = e.target.value;
      });

      const dateInput = document.createElement('input');
      dateInput.type = 'text';
      dateInput.placeholder = 'Date or tag (e.g. Summer 2026)';
      dateInput.value = item.date;
      dateInput.maxLength = 32;
      dateInput.addEventListener('input', (e) => {
        pendingUploads[idx].date = e.target.value;
      });

      inputs.append(capInput, dateInput);
      row.append(thumb, inputs);
      pendingList.appendChild(row);
    });
  }

  /* ================================
     LIGHTBOX
     ================================ */
  function openLightbox(photoId) {
    const photos = getActivePhotos();
    const idx = photos.findIndex(p => p.id === photoId);
    if (idx === -1) return;
    lightboxIndex = idx;
    updateLightboxContent();
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function updateLightboxContent() {
    const photos = getActivePhotos();
    if (photos.length === 0) return;
    lightboxIndex = (lightboxIndex + photos.length) % photos.length;
    const photo = photos[lightboxIndex];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption || 'Birthday photo';
    lightboxCaption.textContent = photo.caption || '';
    lightboxDate.textContent = photo.date || '';
  }

  function closeLightbox() {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* ================================
     WISHES WALL
     ================================ */
  function renderWishes() {
    const grid = $('wishes-grid');
    grid.innerHTML = '';
    wishes.forEach((wish) => {
      const card = document.createElement('article');
      card.className = 'wish-card';

      const emoji = document.createElement('div');
      emoji.className = 'wish-card-emoji';
      emoji.textContent = wish.emoji || '🎉';

      const msg = document.createElement('p');
      msg.className = 'wish-card-msg';
      msg.textContent = wish.message;

      const author = document.createElement('div');
      author.className = 'wish-card-author';
      author.textContent = `— ${wish.author}`;

      card.append(emoji, msg, author);
      grid.appendChild(card);
    });
  }

  /* ================================
     INTERACTIVE CAKE & CANDLES
     ================================ */
  const candles = Array.from(document.querySelectorAll('.candle'));
  const wishReveal = $('wish-reveal');
  const blowAllBtn = $('blow-all-btn');
  const relightBtn = $('relight-btn');

  function checkAllCandlesOut() {
    const allOut = candles.every(c => c.classList.contains('out'));
    if (allOut) {
      wishReveal.classList.remove('hidden');
      relightBtn.classList.remove('hidden');
      blowAllBtn.classList.add('hidden');
      launchConfetti(140);
      showToast('✨ Wish granted! Happy Birthday!');
    }
  }

  candles.forEach(candle => {
    candle.addEventListener('click', () => {
      if (!candle.classList.contains('out')) {
        candle.classList.add('out');
        checkAllCandlesOut();
      }
    });
  });

  blowAllBtn.addEventListener('click', () => {
    candles.forEach((c, i) => {
      setTimeout(() => {
        c.classList.add('out');
        if (i === candles.length - 1) checkAllCandlesOut();
      }, i * 110);
    });
  });

  relightBtn.addEventListener('click', () => {
    candles.forEach(c => c.classList.remove('out'));
    wishReveal.classList.add('hidden');
    relightBtn.classList.add('hidden');
    blowAllBtn.classList.remove('hidden');
  });

  /* ================================
     INTERACTIVE ENVELOPE
     ================================ */
  const envelope = $('birthday-envelope');
  const envelopeHint = $('envelope-hint');

  function toggleEnvelope() {
    const isOpen = envelope.classList.toggle('open');
    envelopeHint.textContent = isOpen ? 'Tap again to tuck the letter back in' : 'Tap the envelope to open';
    if (isOpen) {
      launchConfetti(60);
    }
  }

  envelope.addEventListener('click', toggleEnvelope);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleEnvelope();
    }
  });

  /* ================================
     CONFETTI ENGINE (CANVAS)
     ================================ */
  const canvas = $('celebration-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  const CONFETTI_COLORS = ['#f6c46c', '#f27aa8', '#8c6bf8', '#ff9ec4', '#ffe599', '#7ef2d4', '#ffffff'];

  function launchConfetti(count = 100) {
    const originX = window.innerWidth * 0.5;
    const originY = window.innerHeight * 0.35;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 11;
      particles.push({
        x: originX + (Math.random() - 0.5) * 260,
        y: originY + (Math.random() - 0.5) * 120,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 5 + Math.random() * 7,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        gravity: 0.16 + Math.random() * 0.08,
        alpha: 1,
        shape: Math.random() > 0.35 ? 'rect' : 'circle'
      });
    }

    if (!animId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.alpha > 0.02 && p.y < canvas.height + 40);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.rotSpeed;
      p.alpha -= 0.0075;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      animId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      animId = null;
    }
  }

  /* ================================
     WEB AUDIO "HAPPY BIRTHDAY" MUSIC BOX
     ================================ */
  let audioCtx = null;
  let isPlayingMusic = false;
  let musicTimeout = null;

  // Notes in Hz for Happy Birthday melody
  const MELODY = [
    [261.63, 0.28], [261.63, 0.18], [293.66, 0.45], [261.63, 0.45], [349.23, 0.45], [329.63, 0.85],
    [261.63, 0.28], [261.63, 0.18], [293.66, 0.45], [261.63, 0.45], [392.00, 0.45], [349.23, 0.85],
    [261.63, 0.28], [261.63, 0.18], [523.25, 0.45], [440.00, 0.45], [349.23, 0.45], [329.63, 0.45], [293.66, 0.8],
    [466.16, 0.28], [466.16, 0.18], [440.00, 0.45], [349.23, 0.45], [392.00, 0.45], [349.23, 0.95]
  ];

  function playNote(freq, duration) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, audioCtx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration + 0.02);
  }

  function playMelodyLoop(step = 0) {
    if (!isPlayingMusic) return;
    const [freq, dur] = MELODY[step];
    playNote(freq, dur);
    const nextStep = (step + 1) % MELODY.length;
    const pause = nextStep === 0 ? 900 : dur * 1000;
    musicTimeout = setTimeout(() => playMelodyLoop(nextStep), pause);
  }

  $('music-toggle').addEventListener('click', () => {
    const btn = $('music-toggle');
    if (isPlayingMusic) {
      isPlayingMusic = false;
      clearTimeout(musicTimeout);
      btn.classList.remove('playing');
      showToast('Music paused');
    } else {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      isPlayingMusic = true;
      btn.classList.add('playing');
      playMelodyLoop(0);
      showToast('♪ Playing Happy Birthday melody');
    }
  });

  /* ================================
     MODALS & EVENT LISTENERS
     ================================ */
  function openModal(modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = $(btn.getAttribute('data-close-modal'));
      if (target) closeModal(target);
    });
  });

  [uploadModal, customizeModal].forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // Upload triggers (if present)
  ['open-upload-nav', 'open-upload-hero', 'open-upload-gallery'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('click', () => openModal(uploadModal));
  });

  $('browse-photos-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    fileInput.click();
  });

  dropzone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => {
    handleSelectedFiles(e.target.files);
    fileInput.value = '';
  });

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    handleSelectedFiles(e.dataTransfer.files);
  });

  $('clear-pending-btn').addEventListener('click', () => {
    pendingUploads = [];
    renderPendingUploads();
  });

  savePhotosBtn.addEventListener('click', async () => {
    if (pendingUploads.length === 0) return;
    for (const item of pendingUploads) {
      await savePhotoToDB(item);
      uploadedPhotos.push(item);
    }
    const count = pendingUploads.length;
    pendingUploads = [];
    renderPendingUploads();
    renderGallery();
    closeModal(uploadModal);
    launchConfetti(90);
    showToast(`Added ${count} photo${count > 1 ? 's' : ''} to the gallery! 📸`);
  });

  // View mode toggle
  viewReelBtn.addEventListener('click', () => {
    viewReelBtn.classList.add('active');
    viewGridBtn.classList.remove('active');
    viewReelBtn.setAttribute('aria-selected', 'true');
    viewGridBtn.setAttribute('aria-selected', 'false');
    marqueeView.classList.remove('hidden');
    gridView.classList.add('hidden');
  });

  viewGridBtn.addEventListener('click', () => {
    viewGridBtn.classList.add('active');
    viewReelBtn.classList.remove('active');
    viewGridBtn.setAttribute('aria-selected', 'true');
    viewReelBtn.setAttribute('aria-selected', 'false');
    gridView.classList.remove('hidden');
    marqueeView.classList.add('hidden');
  });

  // Customize Modal (if present)
  const openCustomizeBtn = $('open-customize');
  if (openCustomizeBtn) {
    openCustomizeBtn.addEventListener('click', () => {
      $('input-friend-name').value = profile.name;
      $('input-hero-date').value = profile.dateText;
      $('input-hero-subtitle').value = profile.subtitle;
      $('input-letter-body').value = profile.letterBody;
      $('input-letter-sign').value = profile.letterSign;
      openModal(customizeModal);
    });
  }

  customizeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    profile = {
      name: $('input-friend-name').value.trim() || DEFAULT_PROFILE.name,
      dateText: $('input-hero-date').value.trim() || DEFAULT_PROFILE.dateText,
      subtitle: $('input-hero-subtitle').value.trim() || DEFAULT_PROFILE.subtitle,
      letterBody: $('input-letter-body').value.trim() || DEFAULT_PROFILE.letterBody,
      letterSign: $('input-letter-sign').value.trim() || DEFAULT_PROFILE.letterSign
    };
    saveJSON(STORAGE_KEYS.PROFILE, profile);
    renderProfile();
    closeModal(customizeModal);
    launchConfetti(60);
    showToast('Birthday page updated! ✨');
  });

  $('reset-demo-btn').addEventListener('click', () => {
    profile = structuredClone(DEFAULT_PROFILE);
    hiddenStarters = [];
    saveJSON(STORAGE_KEYS.PROFILE, profile);
    saveJSON(STORAGE_KEYS.HIDDEN_STARTERS, hiddenStarters);
    renderProfile();
    renderGallery();
    closeModal(customizeModal);
    showToast('Restored default text & starter cards');
  });

  // Celebrate button
  $('celebrate-btn').addEventListener('click', () => {
    launchConfetti(140);
    showToast(`🎉 Happy Birthday, ${profile.name} — our favorite Road Roller! 🚜🤣`);
  });

  // Wishes form (if present)
  const wishForm = $('wish-form');
  if (wishForm) {
    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const author = $('wish-author').value.trim();
      const message = $('wish-message').value.trim();
      const emoji = $('wish-emoji').value;
      if (!author || !message) return;

      wishes.unshift({
        id: `w-${Date.now()}`,
        author,
        emoji,
        message
      });
      saveJSON(STORAGE_KEYS.WISHES, wishes);
      renderWishes();
      wishForm.reset();
      launchConfetti(70);
      showToast('Wish pinned to the board! 💖');
    });
  }

  // Lightbox controls
  $('lightbox-close').addEventListener('click', closeLightbox);
  $('lightbox-prev').addEventListener('click', () => { lightboxIndex--; updateLightboxContent(); });
  $('lightbox-next').addEventListener('click', () => { lightboxIndex++; updateLightboxContent(); });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') { lightboxIndex--; updateLightboxContent(); }
      if (e.key === 'ArrowRight') { lightboxIndex++; updateLightboxContent(); }
    }
  });

  // Navbar scroll & Reveal-on-scroll observer
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

  /* ================================
     GIFT BOX INTRO REVEAL
     ================================ */
  const giftIntro = $('gift-intro');
  const giftBoxBtn = $('gift-box-btn');
  const giftHint = $('gift-hint');
  let giftOpened = false;

  function playGiftOpenChime() {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        setTimeout(() => playNote(freq, 0.35), idx * 90);
      });
    } catch {
      // ignore audio restrictions
    }
  }

  if (giftBoxBtn && giftIntro) {
    giftBoxBtn.addEventListener('click', () => {
      if (giftOpened) return;
      giftOpened = true;

      giftBoxBtn.classList.add('opening');
      if (giftHint) giftHint.textContent = `Happy Birthday, ${profile.name || 'Kaviya'}! 🎉`;
      playGiftOpenChime();
      launchConfetti(170);

      setTimeout(() => {
        giftIntro.classList.add('revealed');
        document.body.classList.remove('gift-locked');
        setTimeout(() => {
          launchConfetti(90);
        }, 300);
        setTimeout(() => {
          giftIntro.classList.add('hidden');
        }, 900);
      }, 850);
    });
  }

  /* ================================
     INITIALIZE
     ================================ */
  async function init() {
    renderProfile();
    renderWishes();
    uploadedPhotos = await getAllSavedPhotos();
    renderGallery();
  }

  init();
})();
