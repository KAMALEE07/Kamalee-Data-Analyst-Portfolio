const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));
const zone=document.getElementById("interaction-zone");
const note=document.getElementById("cursor-note");
if(zone&&note){
  zone.addEventListener("mousemove",event=>{
    const bounds=zone.getBoundingClientRect();
    const position=(event.clientX-bounds.left)/bounds.width;
    note.textContent=position<.33?"Hello from the left!":position>.67?"Hello from the right!":"Hey, it's you! Hiiii!";
  });
  zone.addEventListener("mouseenter",()=>{note.textContent="Hiiii! Welcome to my portfolio.";});
  zone.addEventListener("mouseleave",()=>{note.textContent="She is waving hello!";});
}
const sections=[...document.querySelectorAll("main section[id]")];
const links=[...document.querySelectorAll(".nav a")];
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting)links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
}),{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section=>observer.observe(section));
