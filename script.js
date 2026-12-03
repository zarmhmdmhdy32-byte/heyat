window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader")?.classList.add("done"),850));
const ham=document.querySelector(".hamb"),links=document.querySelector(".links");if(ham)ham.onclick=()=>links.classList.toggle("open");
