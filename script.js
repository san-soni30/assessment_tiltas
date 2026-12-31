const p1 = document.getElementById("p1")
const p2 = document.getElementById("p2")
const p3 = document.getElementById("p3")
const p4 = document.getElementById("p4")
const p5 = document.getElementById("p5")
const con1 = document.getElementById("content1")
const con2 = document.getElementById("content2")
const con3 = document.getElementById("content3")
const con4 = document.getElementById("content4")
const con5 = document.getElementById("content5")
const img1 = document.getElementById("image1")
const img2 = document.getElementById("image2")
const img3 = document.getElementById("image3")
const img4 = document.getElementById("image4")
const img5 = document.getElementById("image5")


p1.addEventListener("click", function(event){
   con1.removeAttribute("hidden")
   img1.setAttribute("hidden", "hidden")
})

p2.addEventListener("click", function(){
   con2.removeAttribute("hidden")
    img2.setAttribute("hidden", "hidden")
})

p3.addEventListener("click", function(){
   con3.removeAttribute("hidden")
    img3.setAttribute("hidden", "hidden")
})

p4.addEventListener("click", function(){
   con4.removeAttribute("hidden")
    img4.setAttribute("hidden", "hidden")
})

p5.addEventListener("click", function(){
  con5.removeAttribute("hidden")
   img5.setAttribute("hidden", "hidden")
})