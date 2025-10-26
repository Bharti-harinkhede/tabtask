const cl = console.log;

const lis = [...document.querySelectorAll(".tabheading li")];

const ontabClick = (eve) => {
    let activecard = document.querySelector(".tabcontent .card.active");
     activecard.classList.remove("active");
    let activeli = document.querySelector(".tabheading li.active");
    activeli.classList.remove("active");
    eve.target.classList.add("active");
    let getid = eve.target.getAttribute("data-id");
    cl(getid);
    document.getElementById(getid).classList.add("active")   
}
lis.forEach(li =>{
    cl(li);
    li.addEventListener("click", ontabClick);
})