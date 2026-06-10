const themeBtn =
document.getElementById("themeBtn");

if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark");
}

themeBtn.addEventListener(
  "click",
  () => {

    document.body.classList.toggle("dark");

    if(
      document.body.classList.contains("dark")
    ){

      localStorage.setItem(
        "theme",
        "dark"
      );

    }else{

      localStorage.setItem(
        "theme",
        "light"
      );

    }

  }
);

const text =
"Frontend Developer | React Developer | Python Learner";

let index = 0;

function typeEffect(){

  if(index < text.length){

    document.getElementById("typing")
      .innerHTML += text.charAt(index);

    index++;

    setTimeout(typeEffect,80);
  }

}

window.onload = typeEffect;