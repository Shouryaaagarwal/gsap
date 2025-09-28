 
 var tl = gsap.timeline() 
 
 tl.from("#nav img", {
    y:-100, 
    duration:0.5 , 
    opacity:0.5 ,
})   

tl.from("#nav h3 , #nav h4 , #nav button", {
x:-95 , 
duration:0.5,  
opacity:0,  
stagger:0.1

}) 

tl.from("#main h1",{
    y:100 ,
    opacity:0,
    duartion:0.5,
    stagger:0.2  

}) 
tl.from("#main>img",{
    scale:0, 
    opacity:0,
    stagger:0.7 

}) 
tl.from("h5",{
    scale:0 , 
    opacity:0 ,
}) 
tl.to   ("h5",{
    y:10, 
    repeat:-1 ,
    duration:0.5 ,
    yoyo:true 
})
