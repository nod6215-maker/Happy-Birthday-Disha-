// ==========================================
// GSAP INTRO
// ==========================================

gsap.from(".title",{
    y:-80,
    opacity:0,
    duration:1.2
});

gsap.from(".subtitle",{
    opacity:0,
    delay:.5,
    duration:1
});

gsap.from(".profile",{
    scale:0,
    rotation:360,
    delay:.8,
    duration:1.5
});

// ==========================================
// ELEMENTS
// ==========================================

const hero=document.querySelector(".hero");

const slideshow=document.querySelector(".slideshow");

const envelopePage=document.querySelector(".envelope-page");

const letterPage=document.querySelector(".letter-page");

const finalPage=document.querySelector(".final-page");

const music=document.getElementById("bgMusic");

// ==========================================
// PETALS
// ==========================================

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=(5+Math.random()*5)+"s";

    petal.style.fontSize=(16+Math.random()*18)+"px";

    document.querySelector(".petals").appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },10000);

}

setInterval(createPetal,500);

// ==========================================
// START WEBSITE
// ==========================================

document.body.addEventListener("click",startJourney,{once:true});

function startJourney(){

    music.play().catch(()=>{});

    gsap.to(".hero",{

        opacity:0,

        duration:1

    });

    setTimeout(()=>{

        hero.style.display="none";

        slideshow.style.display="flex";

        startSlideshow();

    },1000);

}
// ==========================================
// SLIDESHOW
// ==========================================

const slides = document.querySelectorAll(".slide");

const progress = document.querySelector(".progress");

const caption = document.getElementById("caption");

const captions = [

    "Your beautiful smile ❤️",

    "One of my favourite memories 🌸",

    "Keep smiling always 😊",

    "Stay happy and blessed ✨",

    "Thank you for being an amazing friend 💖",

    "Wishing you success 🎂",

    "Happy Birthday ❤️",
    
    "Iam glad to see your smile 🫶",

    "Level up for the upcoming challenges 😊",

    "Hoping for your Good days ❤️",

    "Cheers to Age 🫶",

    "That Smile 🫠",

    "Gourgeous Soul 💕",

    "Loving your gratitude"

];

const effects = [

    "zoom",

    "fade",

    "slide-left",

    "rotate",

    "zoom",

    "fade",

    "slide-left"

];

let currentSlide = 0;

function startSlideshow(){

    showSlide();

}

function showSlide(){

    slides.forEach(slide=>{

        slide.classList.remove(

            "active",

            "zoom",

            "fade",

            "slide-left",

            "rotate"

        );

    });

    progress.style.transition="none";

    progress.style.width="0%";

    void progress.offsetWidth;

   progress.style.transition="width 6s linear";

    progress.style.width="100%";

    slides[currentSlide].classList.add("active");

    slides[currentSlide].classList.add(effects[currentSlide]);

    caption.innerHTML = captions[currentSlide];

    setTimeout(()=>{

        currentSlide++;

        if(currentSlide < slides.length){

            showSlide();

        }else{

            openEnvelope();

        }

    },4500);

}

// ==========================================
// SHOW ENVELOPE
// ==========================================

function openEnvelope(){

    slideshow.style.display="none";

    envelopePage.style.display="flex";

    gsap.from(".envelope",{

        y:200,

        opacity:0,

        duration:1.2,

        ease:"bounce.out"

    });

}
// ==========================================
// ENVELOPE
// ==========================================

const envelope = document.querySelector(".envelope");
const message = document.getElementById("message");

const bengaliLetter = `

💌

হেই... শোনো,

আমি আগে ছেলে-মেয়ের বন্ধুত্বে খুব একটা বিশ্বাস করতাম না। কিন্তু তোমার সঙ্গে পরিচয়ের পর সেই ভাবনাটা বদলে গেছে।

তোমার অনেক স্বপ্ন আছে। মন থেকে চাই, জীবনের প্রতিটি পথে তুমি সুখ, সাফল্য আর ভালোবাসা পাও। নিজের স্বপ্নের ওপর সবসময় বিশ্বাস রেখো, আর তোমার সুন্দর হাসিটা কখনো হারিয়ো না। ✨

আশা করি, আমার এই ছোট্ট সারপ্রাইজটা তোমার মুখে একটুখানি হাসি এনে দেবে। 💖

আবারও...
🎂 শুভ জন্মদিন! ❤️🌸

— তোমার বন্ধু,
Preetam ❤️

`;

envelope.addEventListener("click", openLetter);

function openLetter() {

    envelope.classList.add("open");

    setTimeout(() => {

        envelopePage.style.display = "none";

        letterPage.style.display = "flex";

        typeLetter();

    }, 1000);

}

// ==========================================
// TYPEWRITER EFFECT
// ==========================================

let index = 0;

function typeLetter() {

    if (index < bengaliLetter.length) {

        message.innerHTML += bengaliLetter.charAt(index);

        index++;

        setTimeout(typeLetter, 45);

    } else {

        document.getElementById("nextBtn").style.display="block";

    }

}

// ==========================================
// FINAL PAGE
// ==========================================

function showFinalPage() {

    letterPage.style.display = "none";

    finalPage.style.display = "flex";

    startFireworks();

    gsap.fromTo("#finalTitle",
    {
        opacity:0,
        y:-50
    },
    {
        opacity:1,
        y:0,
        duration:1
    });

    gsap.fromTo("#finalName",
    {
        opacity:0,
        y:30
    },
    {
        opacity:1,
        y:0,
        delay:.8,
        duration:1
    });

    gsap.fromTo(".line",
    {
        scaleX:0,
        opacity:0
    },
    {
        scaleX:1,
        opacity:1,
        delay:1.5,
        duration:.7
    });

    gsap.fromTo("#finalMessage",
    {
        opacity:0,
        y:30
    },
    {
        opacity:1,
        y:0,
        delay:2,
        duration:1.2
    });

    gsap.fromTo("#signature",
    {
        opacity:0
    },
    {
        opacity:1,
        delay:3.5,
        duration:1
    });

}

// ==========================================
// SIMPLE FIREWORKS
// ==========================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function random(min, max) {

    return Math.random() * (max - min) + min;

}

function firework() {

    const x = random(100, canvas.width - 100);
    const y = random(100, canvas.height - 200);

    for (let i = 0; i < 60; i++) {

        ctx.beginPath();

        ctx.arc(
            x + random(-80, 80),
            y + random(-80, 80),
            2,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `hsl(${Math.random() * 360},100%,60%)`;

        ctx.fill();

    }

}

function startFireworks() {

    setInterval(() => {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        firework();

    }, 700);

}

// ==========================================
// RESPONSIVE
// ==========================================

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

});
document
.getElementById("nextBtn")
.addEventListener("click",()=>{

    showFinalPage();

});