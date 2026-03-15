// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

const target = document.querySelector(this.getAttribute("href"));

if(target){
e.preventDefault();
target.scrollIntoView({behavior:"smooth"});
}

});

});


// Initialize EmailJS
(function(){
emailjs.init("public-key"); // Replace with your EmailJS public key
})();


// Contact form submission
document.getElementById("contact-form")
.addEventListener("submit", function(e){

e.preventDefault();

const btn = this.querySelector("button");
btn.innerText = "Sending...";

emailjs.sendForm(
"service_ID", // Replace with your EmailJS service ID
"template_ID", // Replace with your EmailJS template ID
this
).then(function(){

btn.innerText = "Submit";
alert("Message sent successfully!");

}, function(error){

btn.innerText = "Submit";
alert("Failed to send message");

});

});