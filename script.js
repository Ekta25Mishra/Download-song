let btn=document.querySelector("button");
let percent=document.querySelector("#percent");
let growth=document.querySelector("#growth");
let grow=0;

btn.addEventListener('click', function(){
 let per= setInterval(function(){
    grow++;
    percent.innerHTML = grow + "%";
    growth.style.width=grow+"%";
  },100);

  setTimeout(function(){
    clearInterval(per);
    btn.innerHTML="Downloaded";
    btn.style.opacity=0.5;
    grow=0;
  },10000);

});