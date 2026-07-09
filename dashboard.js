/* ======================================
   STUDENTS STUDY PLANNER
   DASHBOARD V2
====================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       ACTIVE SIDEBAR MENU
    ========================== */

    const menuItems = document.querySelectorAll(".sidebar ul li");

    menuItems.forEach(item => {

        item.addEventListener("click", () => {

            menuItems.forEach(i => i.classList.remove("active"));

            item.classList.add("active");

        });

    });

    /* ==========================
       CARD HOVER EFFECT
    ========================== */

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

    /* ==========================
       WELCOME MESSAGE
    ========================== */

    const hour = new Date().getHours();

    const title = document.querySelector(".topbar h2");

    if(hour < 12){

        title.textContent = "Good Morning";

    }else if(hour < 18){

        title.textContent = "Good Afternoon";

    }else{

        title.textContent = "Good Evening";

    }

});

/* ==========================
   DARK MODE
========================== */

const moonBtn = document.querySelector(".fa-moon");

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark");

    if(moonBtn){

        moonBtn.classList.remove("fa-moon");

        moonBtn.classList.add("fa-sun");

    }

}

if(moonBtn){

    moonBtn.addEventListener("click",()=>{

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){

            localStorage.setItem("theme","dark");

            moonBtn.classList.remove("fa-moon");

            moonBtn.classList.add("fa-sun");

        }else{

            localStorage.setItem("theme","light");

            moonBtn.classList.remove("fa-sun");

            moonBtn.classList.add("fa-moon");

        }

    });

}

/* ==========================
   NOTIFICATION
========================== */

const bell=document.querySelector(".fa-bell");

if(bell){

    bell.addEventListener("click",()=>{

        alert("You have no new notifications.");

    });

}
/* ==========================
   LIVE DATE & TIME
========================== */

function updateDateTime(){

    const now = new Date();

    const options = {
        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"
    };

    const fullDate = now.toLocaleDateString("en-US", options);

    const time = now.toLocaleTimeString("en-US",{
        hour:"2-digit",
        minute:"2-digit"
    });

    const dateElement = document.getElementById("live-date");

    if(dateElement){

        dateElement.textContent = `${fullDate} • ${time}`;

    }

}

updateDateTime();

setInterval(updateDateTime,1000);

/* ==========================
   START STUDY BUTTON
========================== */

document.querySelectorAll(".study-btn").forEach(button=>{

    button.addEventListener("click",()=>{

        alert("Your study session has started. Stay focused and good luck!");

    });

});