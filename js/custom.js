jQuery(document).ready(function($) {
    "use strict";

	const bodyBg = document.querySelector('.bodyBg');
  const btnColor = document.querySelector('.btn-color_change');
  const colors = ["#0d98a8","#0da877","#185bc0","#509eac","white","black"];

  btnColor.addEventListener("click",changeColor);

  function changeColor(){
    // Create varialbe for choose random Color on Button click
    let random = Math.floor(Math.random()*colors.length);
    bodyBg.style.backgroundColor = colors[random];
  }

});
