document.addEventListener("DOMContentLoaded", () => {

  const spotifyCards =
  document.querySelectorAll(".spotify-card");

  spotifyCards.forEach(card => {

    const iframe =
    card.querySelector(".spotify-iframe");

    iframe.onload = () => {
      card.classList.add("loaded");
    };

    setTimeout(() => {
      card.classList.remove("loaded");
    }, 100);

  });

});

// LANGUAGE
function setLanguage(language){
  const body = document.body;
  const buttons = document.querySelectorAll(".lang-btn");

  buttons.forEach(btn => {
    btn.classList.remove("active-lang");
  });

  if(language === "en"){
    body.classList.add("english");
    buttons[1].classList.add("active-lang");
  } else {
    body.classList.remove("english");
    buttons[0].classList.add("active-lang");
  }
}

// MUSIC
function toggleMusic(){
  const music = document.getElementById("pianoMusic");

  if(!music) return;

  if(music.paused){
    music.play().catch(() => {
      console.log("Music is ready. Press play manually.");
    });
  } else {
    music.pause();
  }
}

// FILTER VIDEOS
function filterVideos(category, button){
  const cards = document.querySelectorAll(".video-card");
  const buttons = document.querySelectorAll(".category-btn");

  buttons.forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  cards.forEach(card => {
    if(category === "all" || card.dataset.category === category){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// OPEN VIDEO MODAL
function openVideo(src){
  const modal = document.getElementById("videoModal");
  const video = document.getElementById("modalVideo");

  if(!modal || !video) return;

  modal.style.display = "flex";
  video.src = src;
  video.load();

  video.play().catch(() => {
    console.log("Video is ready. Press play manually.");
  });
}

// CLOSE VIDEO MODAL
function closeVideo(){
  const modal = document.getElementById("videoModal");
  const video = document.getElementById("modalVideo");

  if(!modal || !video) return;

  video.pause();
  video.removeAttribute("src");
  video.load();
  modal.style.display = "none";
}

// CLOSE MODAL WHEN CLICKING OUTSIDE VIDEO
const videoModal = document.getElementById("videoModal");

if(videoModal){
  videoModal.addEventListener("click", function(e){
    if(e.target === videoModal){
      closeVideo();
    }
  });
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if(contactForm){
  contactForm.addEventListener("submit", async function(e){
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const successMessage = document.getElementById("successMessage");

    try{
      const response = await fetch(form.action, {
        method:"POST",
        body:formData,
        headers:{
          "Accept":"application/json"
        }
      });

      if(response.ok){
        form.reset();
        if(successMessage){
          successMessage.style.display = "block";
        }
      } else {
        alert("Error sending form. Please try again.");
      }
    } catch(error){
      alert("Error sending form. Please try again.");
    }
  });
}


