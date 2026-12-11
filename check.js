
    const BUNDLED_SUMIT_PHOTOS = [{"id": "birthday-01", "name": "Sumit · 01", "caption": "the birthday boy", "src": "photos/sumit-01.jpg"}, {"id": "birthday-02", "name": "Sumit · 02", "caption": "main character energy", "src": "photos/sumit-02.jpg"}, {"id": "birthday-03", "name": "Sumit · 03", "caption": "a classic portrait", "src": "photos/sumit-03.jpg"}, {"id": "birthday-04", "name": "Sumit · 04", "caption": "good times by the water", "src": "photos/sumit-04.jpg"}, {"id": "birthday-05", "name": "Sumit · 05", "caption": "the candid collection", "src": "photos/sumit-05.jpg"}, {"id": "birthday-06", "name": "Sumit · 06", "caption": "effortlessly cool", "src": "photos/sumit-06.jpg"}, {"id": "birthday-07", "name": "Sumit · 07", "caption": "a little throwback", "src": "photos/sumit-07.jpg"}, {"id": "birthday-08", "name": "Sumit · 08", "caption": "lights, camera, Sumit", "src": "photos/sumit-08.jpg"}, {"id": "birthday-09", "name": "Sumit · 09", "caption": "moments worth keeping", "src": "photos/sumit-09.jpg"}, {"id": "birthday-10", "name": "Sumit · 10", "caption": "golden hour memories", "src": "photos/sumit-10.jpg"}, {"id": "birthday-11", "name": "Sumit · 11", "caption": "the casual side", "src": "photos/sumit-11.jpg"}, {"id": "birthday-12", "name": "Sumit · 12", "caption": "no bad angles", "src": "photos/sumit-12.jpg"}, {"id": "birthday-13", "name": "Sumit · 13", "caption": "just being iconic", "src": "photos/sumit-13.jpg"}, {"id": "birthday-14", "name": "Sumit · 14", "caption": "the formal era", "src": "photos/sumit-14.jpg"}, {"id": "birthday-15", "name": "Sumit · 15", "caption": "school-day legend", "src": "photos/sumit-15.jpg"}, {"id": "birthday-16", "name": "Sumit · 16", "caption": "a quiet moment", "src": "photos/sumit-16.jpg"}, {"id": "birthday-17", "name": "Sumit · 17", "caption": "black & white mood", "src": "photos/sumit-17.jpg"}, {"id": "birthday-18", "name": "Sumit · 18", "caption": "the signature look", "src": "photos/sumit-18.jpg"}, {"id": "birthday-19", "name": "Sumit · 19", "caption": "one for the memories", "src": "photos/sumit-19.jpg"}];
    (() => {
      'use strict';
      const stage = document.getElementById('photoStage');
      const input = document.getElementById('photoInput');
      const emptyHint = document.getElementById('emptyHint');
      const countLabel = document.getElementById('photoCount');
      const toast = document.getElementById('toast');
      const DB_NAME = 'sumitBirthdayPhotos';
      const STORE = 'photos';
      let photos = [];
      let activeDrag = null;
      let toastTimer = null;
      let db = null;

      function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
      }

      function openDatabase() {
        return new Promise((resolve, reject) => {
          if (!('indexedDB' in window)) { reject(new Error('This browser does not support local photo storage.')); return; }
          const request = indexedDB.open(DB_NAME, 1);
          request.onupgradeneeded = () => {
            const database = request.result;
            if (!database.objectStoreNames.contains(STORE)) database.createObjectStore(STORE, { keyPath: 'id' });
          };
          request.onsuccess = () => { db = request.result; resolve(db); };
          request.onerror = () => reject(request.error || new Error('Could not open photo storage.'));
        });
      }
      function storePhoto(photo) {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(photo);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error || new Error('Could not save a photo.'));
        });
      }
      function removeStoredPhoto(id) {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).delete(id);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error || new Error('Could not remove the photo.'));
        });
      }
      function readAllPhotos() {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readonly');
          const request = tx.objectStore(STORE).getAll();
          request.onsuccess = () => resolve(request.result || []);
          request.onerror = () => reject(request.error || new Error('Could not load saved photos.'));
        });
      }
      function clearStoredPhotos() {
        return new Promise((resolve, reject) => {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).clear();
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error || new Error('Could not clear saved photos.'));
        });
      }

      function getFrameSize() {
        const width = stage.clientWidth;
        return width <= 560 ? { w: Math.min(165, Math.max(128, width * .39)), h: Math.min(195, Math.max(174, width * .51)) } : { w: Math.min(205, Math.max(160, width * .20)), h: Math.min(225, Math.max(180, width * .23)) };
      }
      function layoutUnplacedFrames() {
        const frames = [...stage.querySelectorAll('.photo-frame')];
        const width = stage.clientWidth;
        const size = getFrameSize();
        const cols = width <= 560 ? 2 : width <= 850 ? 3 : 4;
        const rows = Math.max(1, Math.ceil(frames.length / cols));
        const rowGap = size.h + 30;
        const neededHeight = Math.max(480, rows * rowGap + 35);
        stage.style.height = neededHeight + 'px';
        frames.forEach((frame, index) => {
          if (frame.dataset.placed === 'true') return;
          const col = index % cols;
          const row = Math.floor(index / cols);
          frame.dataset.x = String((col + .5) / cols);
          frame.dataset.y = String(18 + row * rowGap);
          frame.dataset.placed = 'true';
          applyPosition(frame);
        });
        // A moved frame can extend beyond the previous height after adding more images.
        frames.forEach(frame => {
          const y = Number(frame.dataset.y || 0);
          if (y + size.h + 20 > neededHeight) stage.style.height = (y + size.h + 40) + 'px';
        });
      }
      function applyPosition(frame) {
        frame.style.left = (Number(frame.dataset.x) * 100) + '%';
        frame.style.top = Number(frame.dataset.y) + 'px';
      }
      function updateCount() {
        const total = stage.querySelectorAll('.photo-frame').length;
        countLabel.textContent = total === 0 ? '19 photos included' : `${total} ${total === 1 ? 'photo' : 'photos'} on the wall`;
        emptyHint.hidden = total > 0;
      }
      function makeFrame(photo, index) {
        const frame = document.createElement('div');
        frame.className = 'photo-frame';
        frame.tabIndex = 0;
        frame.setAttribute('role', 'group');
        frame.setAttribute('aria-label', photo.name ? `Movable photo frame: ${photo.name}` : 'Movable photo frame');
        frame.style.setProperty('--rot', `${[-5, 3, -2, 5, -3, 2][index % 6]}deg`);
        frame.dataset.id = photo.id;
        frame.dataset.placed = 'false';

        const picture = document.createElement('div');
        picture.className = 'frame-photo';
        if (photo.blob || photo.src) {
          const img = document.createElement('img');
          img.alt = photo.name || 'Photo of Sumit';
          img.src = photo.blob ? URL.createObjectURL(photo.blob) : photo.src;
          img.loading = 'lazy';
          picture.appendChild(img);
        } else {
          const mark = document.createElement('span');
          mark.className = 'placeholder-mark';
          mark.textContent = ['S', '✦', '★', '♡'][index % 4];
          picture.appendChild(mark);
        }
        const caption = document.createElement('div');
        caption.className = 'frame-caption';
        caption.textContent = photo.caption || (photo.name ? photo.name.replace(/\\.[^.]+$/, '').slice(0, 26) : ['the birthday boy', 'good times only', 'one for the memories', 'legend in progress'][index % 4]);
        const remove = document.createElement('button');
        remove.type = 'button'; remove.className = 'frame-remove'; remove.textContent = '×';
        remove.setAttribute('aria-label', 'Remove this photo');
        remove.addEventListener('pointerdown', event => event.stopPropagation());
        remove.addEventListener('click', async event => {
          event.stopPropagation();
          frame.remove();
          const found = photos.find(item => item.id === photo.id);
          if (found && found.blob) {
            try { await removeStoredPhoto(photo.id); } catch (error) { console.error(error); }
            photos = photos.filter(item => item.id !== photo.id);
          }
          updateCount();
          layoutUnplacedFrames();
        });
        frame.append(picture, caption, remove);
        frame.addEventListener('pointerdown', startDrag);
        frame.addEventListener('keydown', event => {
          if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
          event.preventDefault();
          const step = event.shiftKey ? 24 : 10;
          const size = getFrameSize();
          let x = Number(frame.dataset.x) * stage.clientWidth;
          let y = Number(frame.dataset.y);
          if (event.key === 'ArrowLeft') x -= step;
          if (event.key === 'ArrowRight') x += step;
          if (event.key === 'ArrowUp') y -= step;
          if (event.key === 'ArrowDown') y += step;
          x = Math.max(size.w / 2, Math.min(stage.clientWidth - size.w / 2, x));
          y = Math.max(5, Math.min(stage.clientHeight - size.h - 5, y));
          frame.dataset.x = String(x / stage.clientWidth); frame.dataset.y = String(y); applyPosition(frame);
          saveLayout();
        });
        stage.appendChild(frame);
        return frame;
      }
      function startDrag(event) {
        if (event.target.closest('.frame-remove')) return;
        const frame = event.currentTarget;
        event.preventDefault();
        const rect = stage.getBoundingClientRect();
        activeDrag = { frame, pointerId: event.pointerId, offsetX: event.clientX - rect.left - Number(frame.dataset.x) * stage.clientWidth, offsetY: event.clientY - rect.top - Number(frame.dataset.y) };
        frame.classList.add('dragging');
        frame.setPointerCapture(event.pointerId);
        frame.addEventListener('pointermove', moveDrag);
        frame.addEventListener('pointerup', endDrag, { once: true });
        frame.addEventListener('pointercancel', endDrag, { once: true });
      }
      function moveDrag(event) {
        if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
        const frame = activeDrag.frame;
        const rect = stage.getBoundingClientRect();
        const size = getFrameSize();
        let x = event.clientX - rect.left - activeDrag.offsetX;
        let y = event.clientY - rect.top - activeDrag.offsetY;
        x = Math.max(size.w / 2, Math.min(stage.clientWidth - size.w / 2, x));
        y = Math.max(5, Math.min(stage.clientHeight - size.h - 5, y));
        frame.dataset.x = String(x / stage.clientWidth);
        frame.dataset.y = String(y);
        applyPosition(frame);
      }
      function endDrag(event) {
        if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
        const frame = activeDrag.frame;
        frame.classList.remove('dragging');
        frame.removeEventListener('pointermove', moveDrag);
        activeDrag = null;
        saveLayout();
      }
      function saveLayout() {
        const positions = {};
        stage.querySelectorAll('.photo-frame').forEach(frame => positions[frame.dataset.id] = { x: Number(frame.dataset.x), y: Number(frame.dataset.y) });
        try { localStorage.setItem('sumitBirthdayLayout', JSON.stringify(positions)); } catch (error) { /* layout saving is optional */ }
      }
      function loadSavedLayout() {
        try { return JSON.parse(localStorage.getItem('sumitBirthdayLayout') || '{}'); } catch (error) { return {}; }
      }
      function addPhotoToWall(photo) {
        const frame = makeFrame(photo, stage.querySelectorAll('.photo-frame').length);
        layoutUnplacedFrames();
        const saved = loadSavedLayout()[photo.id];
        if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
          frame.dataset.x = String(Math.max(0, Math.min(1, saved.x)));
          frame.dataset.y = String(Math.max(0, saved.y));
          frame.dataset.placed = 'true';
          applyPosition(frame);
        }
        updateCount();
      }
      async function handleFiles(fileList) {
        const files = [...fileList].filter(file => file.type && file.type.startsWith('image/'));
        if (!files.length) { showToast('Choose image files to add to the wall.'); return; }
        let added = 0;
        for (const file of files) {
          if (file.size > 18 * 1024 * 1024) { showToast(`${file.name} is over 18 MB, so it was skipped.`); continue; }
          const photo = { id: `photo-${Date.now()}-${Math.random().toString(36).slice(2,8)}`, name: file.name, blob: file };
          try {
            await storePhoto(photo);
            photos.push(photo);
            addPhotoToWall(photo);
            added++;
          } catch (error) {
            console.error(error);
            showToast('Could not save a photo. Try a smaller image or another browser.');
          }
        }
        if (added) showToast(`${added} ${added === 1 ? 'photo' : 'photos'} added to the wall ✦`);
      }

      document.getElementById('addPhotosBtn').addEventListener('click', () => input.click());
      input.addEventListener('change', async event => { await handleFiles(event.target.files); input.value = ''; });
      document.getElementById('resetLayoutBtn').addEventListener('click', () => {
        try { localStorage.removeItem('sumitBirthdayLayout'); } catch (error) {}
        stage.querySelectorAll('.photo-frame').forEach(frame => frame.dataset.placed = 'false');
        layoutUnplacedFrames();
        showToast('Photo wall reset. Move the frames around again!');
      });
      document.getElementById('clearPhotosBtn').addEventListener('click', async () => {
        if (!stage.querySelector('.photo-frame')) { showToast('The photo wall is already empty.'); return; }
        if (!window.confirm('Remove all saved photos from this browser?')) return;
        try { await clearStoredPhotos(); } catch (error) { console.error(error); }
        photos = [];
        stage.querySelectorAll('.photo-frame').forEach(frame => {
          const img = frame.querySelector('img'); if (img) URL.revokeObjectURL(img.src);
          frame.remove();
        });
        try { localStorage.removeItem('sumitBirthdayLayout'); } catch (error) {}
        stage.style.height = '500px'; updateCount(); showToast('The photo wall has been cleared.');
      });
      ['dragenter','dragover'].forEach(type => stage.addEventListener(type, event => { event.preventDefault(); stage.classList.add('drag-over'); }));
      ['dragleave','drop'].forEach(type => stage.addEventListener(type, event => { event.preventDefault(); stage.classList.remove('drag-over'); }));
      stage.addEventListener('drop', event => { if (event.dataTransfer && event.dataTransfer.files) handleFiles(event.dataTransfer.files); });

      async function initPhotos() {
        try {
          await openDatabase();
          // The supplied photos are bundled with the site, so every visitor sees them.
          const bundledPhotos = BUNDLED_SUMIT_PHOTOS;
          bundledPhotos.forEach(photo => { photos.push(photo); addPhotoToWall(photo); });
          // Also restore any extra photos the site owner added in this browser.
          const savedPhotos = await readAllPhotos();
          savedPhotos.forEach(photo => { photos.push(photo); addPhotoToWall(photo); });
          updateCount();
        } catch (error) {
          console.error(error);
          // Even if browser storage is unavailable, bundled photos still render.
          if (!photos.length) {
            BUNDLED_SUMIT_PHOTOS.forEach(photo => { photos.push(photo); addPhotoToWall(photo); });
          }
          updateCount();
          showToast('Your photo wall is ready. Extra uploads may need Chrome storage access.');
        }
      }
      window.addEventListener('resize', () => {
        const size = getFrameSize();
        stage.querySelectorAll('.photo-frame').forEach(frame => {
          const x = Number(frame.dataset.x) * stage.clientWidth;
          const y = Number(frame.dataset.y);
          frame.dataset.x = String(Math.max(size.w / 2, Math.min(stage.clientWidth - size.w / 2, x)) / stage.clientWidth);
          frame.dataset.y = String(Math.max(5, Math.min(stage.clientHeight - size.h - 5, y)));
          applyPosition(frame);
        });
      });
      initPhotos();

      // Candle controls
      const candles = [...document.querySelectorAll('.candle')];
      const cakeNote = document.getElementById('cakeNote');
      function setCandles(lit) {
        candles.forEach(candle => candle.querySelector('.flame').classList.toggle('off', !lit));
        cakeNote.textContent = lit ? 'Close your eyes. Think of something good. Ready?' : 'Wish made. May it find its way to you. ✨';
      }
      candles.forEach(candle => {
        const toggle = () => {
          const flame = candle.querySelector('.flame');
          flame.classList.toggle('off');
          if (candles.every(item => item.querySelector('.flame').classList.contains('off'))) {
            cakeNote.textContent = 'Wish made. May it find its way to you. ✨';
            launchConfetti(110);
          } else {
            cakeNote.textContent = 'One candle at a time. Make that wish count.';
          }
        };
        candle.addEventListener('click', toggle);
        candle.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); } });
      });
      document.getElementById('blowBtn').addEventListener('click', () => { setCandles(false); launchConfetti(170); showToast('Happy birthday, Sumit! Make that wish count.'); });
      document.getElementById('relightBtn').addEventListener('click', () => { setCandles(true); showToast('Candles relit. You get another wish.'); });

      // Lightweight canvas confetti; no external library required.
      const canvas = document.getElementById('confetti');
      const ctx = canvas.getContext('2d');
      let particles = [];
      let animationId = 0;
      let confettiUntil = 0;
      function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        canvas.style.width = window.innerWidth + 'px';
        canvas.style.height = window.innerHeight + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      window.addEventListener('resize', resizeCanvas); resizeCanvas();
      function launchConfetti(amount) {
        const palette = ['#ffd99b','#ff9fc8','#bca7ff','#a5eedc','#fff2de','#f58faf'];
        for (let i = 0; i < amount; i++) {
          particles.push({ x: Math.random() * window.innerWidth, y: -20 - Math.random() * window.innerHeight * .35, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 4, size: 4 + Math.random() * 6, spin: Math.random() * 6, spinV: (Math.random() - .5) * .18, color: palette[Math.floor(Math.random() * palette.length)], shape: Math.random() > .5 ? 'rect' : 'circle' });
        }
        confettiUntil = performance.now() + 4800;
        if (!animationId) animationId = requestAnimationFrame(drawConfetti);
      }
      function drawConfetti(now) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        particles = particles.filter(p => p.y < window.innerHeight + 30);
        particles.forEach(p => {
          p.x += p.vx; p.y += p.vy; p.vy += .035; p.spin += p.spinV;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.spin); ctx.fillStyle = p.color;
          if (p.shape === 'rect') ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .65);
          else { ctx.beginPath(); ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2); ctx.fill(); }
          ctx.restore();
        });
        if (particles.length && now < confettiUntil) animationId = requestAnimationFrame(drawConfetti);
        else { particles = []; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); animationId = 0; }
      }
    })();
  