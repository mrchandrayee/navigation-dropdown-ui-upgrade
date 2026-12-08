(() => {
  const basicItem=document.querySelector(".basic-item");
  const basicButton=document.querySelector(".basic-service");
  const basicFeedback=document.getElementById("basicFeedback");
  const premiumNav=document.getElementById("premiumNav");
  const premiumLinks=[...premiumNav.querySelectorAll("[data-tab]")];
  const servicesItem=document.getElementById("servicesItem");
  const servicesToggle=document.getElementById("servicesToggle");
  const premiumFeedback=document.getElementById("premiumFeedback");
  const serviceLinks=[...document.querySelectorAll(".service-link")];

  function closeBasic(){basicItem.classList.remove("open");basicButton.setAttribute("aria-expanded","false");}
  basicButton.addEventListener("click",()=>{
    const open=!basicItem.classList.contains("open");
    closeBasic();
    if(open){basicItem.classList.add("open");basicButton.setAttribute("aria-expanded","true");}
  });
  document.querySelectorAll("[data-basic]").forEach(link=>link.addEventListener("click",()=>{
    basicFeedback.textContent=`Basic navigation: ${link.dataset.basic}`;
    closeBasic();
  }));
  basicItem.querySelectorAll(".basic-menu a").forEach(link=>link.addEventListener("click",()=>{
    basicFeedback.textContent=`Basic services: ${link.textContent}`;
    closeBasic();
  }));

  function setActive(link){
    premiumLinks.forEach(item=>{
      const active=item===link;
      item.classList.toggle("active",active);
      if(item.tagName==="BUTTON") item.setAttribute("aria-expanded",String(active && !servicesItem.classList.contains("open")));
    });
  }
  function closeServices(){
    servicesItem.classList.remove("open");
    servicesToggle.setAttribute("aria-expanded","false");
  }
  premiumLinks.forEach(link=>link.addEventListener("click",event=>{
    event.preventDefault();
    if(link===servicesToggle){
      const shouldOpen=!servicesItem.classList.contains("open");
      closeServices();
      setActive(link);
      if(shouldOpen){servicesItem.classList.add("open");servicesToggle.setAttribute("aria-expanded","true");}
      premiumFeedback.textContent=shouldOpen?"Services menu opened.":"Services menu closed.";
    }else{
      closeServices();setActive(link);
      premiumFeedback.textContent=`Premium navigation: ${link.querySelector("span:last-child").textContent.trim()}`;
    }
  }));
  serviceLinks.forEach(link=>link.addEventListener("click",event=>{
    event.preventDefault();
    premiumFeedback.textContent=`Selected service: ${link.querySelector("b").textContent}`;
    closeServices();
  }));
  document.addEventListener("pointerdown",event=>{
    if(!basicItem.contains(event.target))closeBasic();
    if(!servicesItem.contains(event.target))closeServices();
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"){closeBasic();closeServices();}
  });
})();
