const menuBtn=document.querySelector(".menu-btn")
const navLinks=document.querySelector(".nav-links")
menuBtn.addEventListener("click",function () {
    navLinks.classList.toggle("active");
    
});
document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener("click",function(e){
        const target=document.querySelector(this.getAttribute("href"));
    if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:"smooth"});
    }
});
});
emailjs.init({
    publicKey:"1BhbGwbR9j-vdcZth"
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    console.log("Contact form connected");
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();

        emailjs.sendForm(
            "service_ku5riwd",
            "template_cydh33r",
            this
        ).then(() => {
            alert("Message sent successfully!");
            contactForm.reset();
        }).catch((error) => {
            alert("Message failed to send!");
            console.log(error);
        });
    });
}
const year=document.querySelector("#year");
if(year){
    year.textContent=new Date().getFullYear();
}
