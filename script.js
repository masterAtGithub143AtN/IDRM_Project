// to enable smooth scrolling for anchor links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior:"smooth"
});

});

});

// Initialize EmailJS
(function(){
emailjs.init("PUBLIC_KEY");
})();

document.getElementById("contact-form")
.addEventListener("submit", function(e){

e.preventDefault();

emailjs.sendForm(
"SERVICE_ID",
"TEMPLATE_ID",
this
).then(function(){

alert("Message sent successfully!");

}, function(error){

alert("Failed to send message");

});

});

//we need to replace PUBLIC_KEY, SERVICE_ID, and TEMPLATE_ID with actual values from EmailJS dashboard for the contact form to work.