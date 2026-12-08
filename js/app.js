document.querySelectorAll(".expand-card").forEach((card)=>{
  const button=card.querySelector(".expand-btn");
  button.addEventListener("click",()=>{
    card.classList.toggle("active");
    const expanded=card.classList.contains("active");
    button.setAttribute("aria-expanded",String(expanded));
    const title=card.querySelector(".expand-info h3").textContent;
    button.setAttribute("aria-label",`${expanded?"Collapse":"Expand"} ${title}`);
  });
});
