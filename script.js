const form=document.getElementById("searchForm");
const nameInput=document.getElementById("name");
const result=document.getElementById("result");
const message=document.getElementById("message");
function normalize(value){return value.trim().toLowerCase().replace(/\s+/g," ");}
form.addEventListener("submit",(event)=>{
 event.preventDefault();
 const query=normalize(nameInput.value);
 result.classList.add("hidden"); message.className="message"; message.textContent="";
 if(query==="olivia janssen"){result.classList.remove("hidden");result.scrollIntoView({behavior:"smooth",block:"start"});}
 else{message.classList.add("error");message.textContent="Geen dossier gevonden. Controleer de naam en probeer opnieuw.";}
});