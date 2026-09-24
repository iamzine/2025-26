document.addEventListener("DOMContentLoaded", () => {
  const introScreen = document.getElementById("introScreen");
  const enterLogo = document.querySelector(".enter-logo");
  const leftMenu = document.getElementById("leftMenu");
  const rightMenu = document.getElementById("rightMenu");
  const leftItems = Array.from(leftMenu.querySelectorAll(".menu-item"));
  const rightItems = Array.from(rightMenu.querySelectorAll(".menu-item"));
  const poemContainer = document.getElementById("poemContainer");
  const textCenter = document.getElementById("textCenter");
  const archiveContainer = document.getElementById("archiveContainer");
  const photobookContainer = document.getElementById("photobookContainer");
  const audio = document.getElementById("track1");
  const musicPlayer = document.getElementById('musicPlayer');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const trackTitle = document.getElementById('trackTitle');

  let isPlaying = false;
  let timeouts = [];

  function openSite() {
    enterLogo.style.opacity = "0";
    setTimeout(() => {
      introScreen.style.display = "none";
      leftItems.forEach((it, i) =>
        setTimeout(() => it.classList.add("visible"), 80 + i * 120)
      );
      rightItems.forEach((it, i) =>
        setTimeout(() => it.classList.add("visible"), 380 + i * 120)
      );
    }, 700);
    setTimeout(() => musicPlayer.classList.add('visible'), 900);
  }

  introScreen.addEventListener("click", openSite);
  introScreen.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSite();
    }
  });

  function clearTextCenter() {
    textCenter.style.opacity = 0;
    timeouts.forEach(clearTimeout);
    timeouts = [];
  }

  function showTextCenter(text, duration = 4500) {
    clearTextCenter();
    textCenter.textContent = text;
    textCenter.style.opacity = 1;
    const t = setTimeout(() => { textCenter.style.opacity = 0; }, duration);
    timeouts.push(t);
  }

  function fadeAudio(audioElement, from, to, duration = 1500, callback) {
    const stepTime = 50;
    const steps = Math.max(1, Math.round(duration / stepTime));
    let currentStep = 0;
    const volumeStep = (to - from) / steps;
    audioElement.volume = from;
    const fadeInterval = setInterval(() => {
      currentStep++;
      audioElement.volume = Math.min(1, Math.max(0, from + volumeStep * currentStep));
      if (currentStep >= steps) {
        clearInterval(fadeInterval);
        if (callback) callback();
      }
    }, stepTime);
  }

  const poemText = `
I dont know what's wrong between us.
But everyday feels like a ticking time bomb.
I dont want to leave, yet i feel stuck.
When will we truly love eachother?
When will we stop putting scars on eachother? 
It hurts. 
The marks you leave on me, it hurts.
But they remind me of you.
Whenever i see them, i think of you.
Its a disgusting feeling.
But i cant help it.
I want to be with you.
I want you to desire me.
Like how i desire you.`;

  const hatePoemText = `
Ahh..
It's been a while, right?
I don't remember the last time we spoke to each other.
Though, i wouldn't be surprised if you did remember.
I really hate you you know.
You've made my life worse, but i guess all we can do is continue right?

That's what they all say.
They've never went through the struggles that i had to bear.

The struggles i had to bear with my own hands.
I hate you.`;

  function animatePoem(text = poemText) {
    if (isPlaying) return;
    isPlaying = true;
    clearTextCenter();
    poemContainer.innerHTML = "";
    const lines = text.split("\n").filter(Boolean);
    const activeLines = [];
    const lineGap = 40;

    function showLine(i) {
      if (i >= lines.length) {
        setTimeout(() => {
          activeLines.forEach((line) => {
            const words = Array.from(line.querySelectorAll("span"));
            words.forEach((word, idx) => { setTimeout(() => { word.style.opacity = "0"; }, idx * 150); });
            setTimeout(() => line.remove(), words.length * 150 + 2400);
          });
          isPlaying = false;
        }, 2200);
        return;
      }

      const text = lines[i].trim();
      const line = document.createElement("div");
      line.className = "poem-line";
      line.style.top = `${i * lineGap}px`;
      poemContainer.appendChild(line);
      activeLines.push(line);

      const words = text.split(" ");
      words.forEach((wordText) => {
        const span = document.createElement("span");
        span.className = "poem-word";
        span.textContent = wordText;
        line.appendChild(span);
      });

      requestAnimationFrame(() => {
        line.style.opacity = "1";
        line.style.transform = "translateY(0)";
      });

      const spans = line.querySelectorAll("span");
      spans.forEach((span, j) => {
        setTimeout(() => {
          span.style.opacity = "1";
          span.style.color = "rgba(0,0,0,1)";
          span.style.transform = "translateY(0)";
        }, j * 220);
      });

      if (activeLines.length > 3) {
        const oldLine = activeLines.shift();
        const oldWords = Array.from(oldLine.querySelectorAll("span"));
        oldWords.forEach((word, idx) => { setTimeout(() => { word.style.opacity = "0"; }, idx * 150); });
        setTimeout(() => oldLine.remove(), oldWords.length * 150 + 2400);
      }

      const delay = words.length * 220 + 1200;
      setTimeout(() => showLine(i + 1), delay);
    }

    showLine(0);
  }

  function showLocation() { if (isPlaying) return; isPlaying=true; clearTextCenter(); showTextCenter("Based In The Netherlands. Created at 10/21/2025."); setTimeout(()=>isPlaying=false,4500); }
  function showInspiration() { if(isPlaying)return; isPlaying=true; clearTextCenter(); showTextCenter("My inspiration is y̶̤̳͈̬̺͉̪̓̀̔̆ò̵̡̳̟̰̩̦͔͖͕͉̫̼͓͇̭̑̂̈̃̎̀̽̿̓̄̃͊̈͋̊̄͂͐̕ŭ̴̧͔̥̙͕̼̬̪͖͍̲."); setTimeout(()=>isPlaying=false,4500);}
  function showGraphic() { if(isPlaying)return; isPlaying=true; clearTextCenter(); showTextCenter("Working on it."); setTimeout(()=>isPlaying=false,4500);}
  function showZine() { if(isPlaying)return; isPlaying=true; clearTextCenter(); showTextCenter("Made by me. For you."); setTimeout(()=>isPlaying=false,4500);}

  const archiveImages = [
    "images/basil something.gif",
    "images/mari.gif",
    "images/mari something.gif",
    "images/mewo.gif",
    "images/basil.gif"
  ];

  // Add, remove, or reorder pages here. Each page needs an image path; caption and alt are optional.
  const photobookPages = [
    { image: "images/maison margiela exhibition.jpg", caption: "a room i wanted to stay in", alt: "Maison Margiela exhibition" },
    { image: "images/rick owens exhibition.jpg", caption: "the shape of a memory", alt: "Rick Owens exhibition" },
    { image: "images/rick owens furniture.jpg", caption: "somewhere quiet", alt: "Rick Owens furniture" },
    { image: "images/basil something.gif", caption: "i kept this for later", alt: "Archive image" },
    { image: "images/mari.gif", caption: "winter 2025/26", alt: "Archive image" }
  ];

  function showPhotobook() {
    const photosPerSpread = 4;
    let currentSpread = 0;
    let isOpen = false;
    photobookContainer.innerHTML = "";

    const book = document.createElement("section");
    book.className = "photobook";
    book.setAttribute("aria-label", "Photobook");
    const interior = document.createElement("div");
    interior.className = "photobook-interior";
    const pageWindow = document.createElement("div");
    pageWindow.className = "photobook-page-window";
    interior.appendChild(pageWindow);
    book.appendChild(interior);

    const cover = document.createElement("button");
    cover.type = "button";
    cover.className = "photobook-cover";
    cover.setAttribute("aria-label", "Open photobook");
    cover.innerHTML = "<span>photobook</span><small>winter 2025/26</small><i>click to open</i>";
    book.appendChild(cover);
    photobookContainer.appendChild(book);

    function makePage(spreadIndex) {
      const content = document.createElement("article");
      content.className = "photobook-page-content";
      const photos = photobookPages.slice(spreadIndex * photosPerSpread, (spreadIndex + 1) * photosPerSpread);
      photos.forEach((photo, index) => {
        const print = document.createElement("figure");
        print.className = `photobook-print print-${index + 1}`;
        const image = document.createElement("img");
        image.className = "photobook-image";
        image.src = photo.image;
        image.alt = photo.alt || "Photobook photo";
        print.appendChild(image);
        if (photo.caption) {
          const caption = document.createElement("figcaption");
          caption.className = "photobook-caption";
          caption.textContent = photo.caption;
          print.appendChild(caption);
        }
        content.appendChild(print);
      });
      return content;
    }

    function renderControls() {
      const existingControls = interior.querySelector(".photobook-controls");
      if (existingControls) existingControls.remove();
      const controls = document.createElement("div");
      controls.className = "photobook-controls";
      const previous = document.createElement("button");
      previous.type = "button";
      previous.textContent = "← previous";
      previous.setAttribute("aria-label", "Previous photo");
      previous.disabled = currentSpread === 0;
      const count = document.createElement("span");
      count.textContent = `${currentSpread + 1} / ${Math.ceil(photobookPages.length / photosPerSpread)}`;
      const next = document.createElement("button");
      next.type = "button";
      next.textContent = "next →";
      next.setAttribute("aria-label", "Next photo");
      next.disabled = currentSpread === Math.ceil(photobookPages.length / photosPerSpread) - 1;
      const close = document.createElement("button");
      close.type = "button";
      close.className = "photobook-close";
      close.textContent = "close";
      close.setAttribute("aria-label", "Close photobook");
      controls.append(previous, count, next, close);
      interior.appendChild(controls);
      previous.addEventListener("click", () => slidePage(-1));
      next.addEventListener("click", () => slidePage(1));
      close.addEventListener("click", closeBook);
    }

    function showPage() {
      pageWindow.innerHTML = "";
      const page = makePage(currentSpread);
      page.classList.add("visible");
      pageWindow.appendChild(page);
      renderControls();
    }

    function slidePage(direction) {
      const nextSpread = currentSpread + direction;
      const spreadCount = Math.ceil(photobookPages.length / photosPerSpread);
      if (nextSpread < 0 || nextSpread >= spreadCount || pageWindow.classList.contains("moving")) return;
      pageWindow.classList.add("moving");
      const oldPage = pageWindow.querySelector(".photobook-page-content");
      const incomingPage = makePage(nextSpread);
      const directionClass = direction > 0 ? "forward" : "backward";
      incomingPage.classList.add("entering", directionClass);
      pageWindow.appendChild(incomingPage);
      requestAnimationFrame(() => {
        oldPage.classList.add("leaving", directionClass);
        incomingPage.classList.add("visible");
      });
      setTimeout(() => {
        currentSpread = nextSpread;
        showPage();
        pageWindow.classList.remove("moving");
      }, 760);
    }

    function openBook() {
      if (isOpen || !photobookPages.length) return;
      isOpen = true;
      book.classList.add("open");
      showPage();
    }

    function closeBook() {
      if (!isOpen) return;
      isOpen = false;
      book.classList.remove("open");
      setTimeout(() => { pageWindow.innerHTML = ""; }, 650);
    }

    cover.addEventListener("click", openBook);
    requestAnimationFrame(() => book.classList.add("visible"));
  }

  function showArchives() {
    if (isPlaying) return; isPlaying=true; clearTextCenter(); poemContainer.innerHTML=''; archiveContainer.innerHTML=''; photobookContainer.innerHTML='';
    archiveImages.forEach((src,i)=>{
      const div=document.createElement("div");
      div.classList.add("archive-item"); const sizes=["small","medium","large"];
      div.classList.add(sizes[Math.floor(Math.random()*sizes.length)]);
      const img=document.createElement("img"); img.src=src; div.appendChild(img); archiveContainer.appendChild(div);
      setTimeout(()=>{div.style.opacity='1'; div.style.transform='translateY(0)';},i*200);
    });
    setTimeout(()=>{isPlaying=false},archiveImages.length*200+1000);
  }

  function toggleSubmenuFor(targetMenuItem){ leftItems.forEach(li=>{if(li!==targetMenuItem)li.classList.remove('active');}); targetMenuItem.classList.toggle('active'); }
  document.addEventListener("click",(e)=>{ if(!e.target.closest("#leftMenu")) leftItems.forEach(li=>li.classList.remove('active')); });

  leftMenu.addEventListener("click",(e)=>{
    const menuItemOrSub=e.target.closest(".menu-item,.submenu-item"); if(!menuItemOrSub)return; e.stopPropagation();
    if(menuItemOrSub.classList.contains("menu-item") && menuItemOrSub.dataset.target==="winter2005"){ toggleSubmenuFor(menuItemOrSub); return; }
    const data=menuItemOrSub.dataset.target; if(!data || isPlaying) return;
    leftItems.forEach(li=>li.classList.remove('active')); clearTextCenter(); poemContainer.innerHTML=''; archiveContainer.innerHTML=''; photobookContainer.innerHTML='';
    switch(data){ case "poem": animatePoem(); break; case "hate": animatePoem(hatePoemText); break; case "locations": showLocation(); break; case "inspiration": showInspiration(); break; case "graphic": showGraphic(); break; case "photobook": showPhotobook(); break; case "archives": showArchives(); break; case "zine": showZine(); break; }
  });

  playPauseBtn.addEventListener('click',()=>{
    if(audio.paused){
      audio.currentTime = 0;
      audio.play().catch(()=>{});
      fadeAudio(audio, 0, 1, 1500);
      playPauseBtn.textContent='pause';
      trackTitle.textContent='now playing: Still Unaware';
    } else {
      fadeAudio(audio, audio.volume, 0, 1500, ()=>audio.pause());
      playPauseBtn.textContent='play';
    }
  });
});

