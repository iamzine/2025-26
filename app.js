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
Hey.
It's been a while, right?
I don't remember the last time we spoke to each other.
Though, i wouldn't be surprised if you did remember.
I really hate you you know.
You've made my life worse,
But i guess all we can do is continue right?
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

  // Add, remove, or reorder pages here.
  // Text page:  { type: "text", eyebrow: "...", title: "...", body: "..." }
  // Image page: { type: "image", src: "images/your-image.jpg", caption: "..." }
  const photobookPages = [
    { type: "text", eyebrow: "winter 2025/26", title: "for whoever finds this", body: "some things are easier to leave between pages." },
    { type: "image", src: "images/mari something.gif", caption: "a small memory, held still." },
    { type: "text", eyebrow: "page two", title: "you were here", body: "i hope the quiet was kind to you." },
    { type: "image", src: "images/basil something.gif", caption: "nothing stays untouched." }
  ];

  function showPhotobook() {
    if (isPlaying) return;
    isPlaying = true;
    let currentPage = 0;
    let isOpen = false;
    let pageIsTurning = false;
    photobookContainer.innerHTML = "";

    const book = document.createElement("section");
    book.className = "photobook";
    book.setAttribute("aria-label", "Photobook");
    book.innerHTML = `
      <button class="photobook-cover" type="button" aria-label="Open photobook">
        <span class="cover-spine" aria-hidden="true"></span>
        <span class="cover-kicker">winter 2025/26</span>
        <span class="cover-title">photobook</span>
        <small>for you <i>→</i></small>
      </button>
      <div class="photobook-open" aria-hidden="true">
        <button class="photobook-turn photobook-back" type="button" aria-label="Previous page">⟨</button>
        <div class="photobook-pages"></div>
        <button class="photobook-turn photobook-next" type="button" aria-label="Next page">⟩</button>
        <button class="photobook-close" type="button" aria-label="Close photobook">close</button>
      </div>`;
    photobookContainer.appendChild(book);

    const pages = book.querySelector(".photobook-pages");
    photobookPages.forEach((page, index) => {
      const leaf = document.createElement("article");
      leaf.className = "photobook-page";
      if (page.type === "image") {
        leaf.innerHTML = `<div class="photobook-image-frame"><img src="${page.src}" alt=""></div><p class="photobook-caption">${page.caption}</p><span class="page-number">${String(index + 1).padStart(2, "0")}</span>`;
      } else {
        leaf.innerHTML = `<p class="photobook-eyebrow">${page.eyebrow}</p><h2>${page.title}</h2><p class="photobook-copy">${page.body}</p><span class="page-number">${String(index + 1).padStart(2, "0")}</span>`;
      }
      pages.appendChild(leaf);
    });

    function renderPage(nextPage = 0, direction = "") {
      const allPages = Array.from(book.querySelectorAll(".photobook-page"));
      const previousPage = allPages[currentPage];
      const incomingPage = allPages[nextPage];
      if (!direction) incomingPage.classList.add("current");
      if (direction) {
        pageIsTurning = true;
        previousPage.classList.remove("current");
        previousPage.classList.add(direction === "next" ? "flip-out-next" : "flip-out-back");
        incomingPage.classList.add("current", direction === "next" ? "flip-in-next" : "flip-in-back");
        setTimeout(() => {
          previousPage.classList.remove("flip-out-next", "flip-out-back");
          incomingPage.classList.remove("flip-in-next", "flip-in-back");
          pageIsTurning = false;
        }, 1260);
      }
      currentPage = nextPage;
      book.querySelector(".photobook-back").classList.toggle("disabled", currentPage === 0);
      book.querySelector(".photobook-next").classList.toggle("disabled", currentPage === photobookPages.length - 1);
    }

    function openBook() {
      if (isOpen || !photobookPages.length) return;
      isOpen = true;
      photobookContainer.classList.add("photobook-open-state");
      book.classList.add("open");
      book.querySelector(".photobook-open").setAttribute("aria-hidden", "false");
      renderPage();
    }

    function closeBook() {
      if (!isOpen) return;
      isOpen = false;
      photobookContainer.classList.remove("photobook-open-state");
      book.classList.remove("open");
      book.querySelector(".photobook-open").setAttribute("aria-hidden", "true");
    }

    book.querySelector(".photobook-cover").addEventListener("click", openBook);
    book.querySelector(".photobook-next").addEventListener("click", () => {
      if (!pageIsTurning && currentPage < photobookPages.length - 1) renderPage(currentPage + 1, "next");
    });
    book.querySelector(".photobook-back").addEventListener("click", () => {
      if (!pageIsTurning && currentPage > 0) renderPage(currentPage - 1, "back");
    });
    book.querySelector(".photobook-close").addEventListener("click", closeBook);
    requestAnimationFrame(() => book.classList.add("visible"));
    setTimeout(() => { isPlaying = false; }, 1800);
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

