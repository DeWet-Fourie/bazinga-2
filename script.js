
// ==========================================================
// BAZINGA HEALTH AND FITNESS
// Shared JavaScript
// ==========================================================

document.querySelectorAll(".mobile-menu a").forEach(link=>{
  link.addEventListener("click",()=>{
    const menu=document.querySelector(".mobile-menu");
    if(menu) menu.classList.remove("open");
  });
});

function sendMail(e){
  e.preventDefault();
  const name=document.getElementById("name")?.value.trim() || "";
  const email=document.getElementById("email")?.value.trim() || "";
  const subject=document.getElementById("subject")?.value.trim() || "Website enquiry";
  const message=document.getElementById("message")?.value.trim() || "";
  const body=encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href=`mailto:info@bazingahealthandfitness.com?subject=${encodeURIComponent(subject)}&body=${body}`;
}

const revealObserver=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{threshold:.12});

document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const currentPage=location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(link=>{
  const href=link.getAttribute("href");
  if(href===currentPage || (currentPage==="" && href==="index.html")){
    link.classList.add("active");
  }
});
