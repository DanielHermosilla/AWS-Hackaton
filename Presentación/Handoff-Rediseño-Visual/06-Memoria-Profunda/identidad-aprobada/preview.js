const demo=document.querySelector("#app-demo");
const button=document.querySelector("#theme");
button.addEventListener("click",()=>{
  const dark=demo.classList.toggle("is-dark");
  button.setAttribute("aria-pressed",String(dark));
  button.textContent=dark?"Ver sobre claro":"Ver sobre oscuro";
  demo.querySelector(".zmd-brand__logo").src=dark?"svg/logo-inverse.svg":"svg/logo.svg";
  demo.querySelector(".zmd-brand__symbol").src=dark?"svg/symbol-mint.svg":"svg/symbol.svg";
});