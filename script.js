// ==========================
// Loading Screen
// ==========================

window.onload=function(){

    setTimeout(function(){

        document.getElementById("loading").style.opacity="0";

        setTimeout(function(){

            document.getElementById("loading").style.display="none";

        },1000);

    },2500);

}

// ==========================
// Nama Tamu
// ==========================

const url=new URLSearchParams(window.location.search);

const tamu=url.get("to");

if(tamu){

    document.getElementById("guestName").innerHTML=decodeURIComponent(tamu);

}

// ==========================
// Tombol Buka
// ==========================

document.getElementById("btnBuka").onclick=function(){

document.getElementById("cover").style.display="none";

document.getElementById("content").style.display="block";

document.getElementById("musik").play();

window.scrollTo({

top:0,

behavior:"smooth"

});

}

// ==========================
// Countdown
// ==========================

// Ganti tanggal acara di bawah ini
const targetDate = new Date("December 31, 2026 19:30:00").getTime();

const countdown = setInterval(function(){

    const now = new Date().getTime();

    const distance = targetDate - now;

    const days = Math.floor(distance / (1000*60*60*24));

    const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));

    const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));

    const seconds = Math.floor((distance % (1000*60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    if(distance < 0){

        clearInterval(countdown);

        document.querySelector(".countdown-box").innerHTML = "<h2>🎉 Acara Sedang Berlangsung</h2>";

    }

},1000);

// ==========================
// Lightbox
// ==========================

const gambar=document.querySelectorAll(".gallery img");

const lightbox=document.getElementById("lightbox");

const img=document.getElementById("lightbox-img");

gambar.forEach(foto=>{

foto.onclick=function(){

lightbox.style.display="flex";

img.src=this.src;

}

});

lightbox.onclick=function(){

lightbox.style.display="none";

}