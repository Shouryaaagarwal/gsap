gsap.from("#page1 #box", {
    scale:0,
    duration:1 , 
    delay:0.5 ,
    rotate:360,
    scrollTrigger : "#page1 #box"
})
gsap.from("#page2 #box", {
    scale:0,
    duration:1 , 
    delay:0.5 ,
    rotate:360,
    // scrollTrigger : "#page2 #box"  

scrollTrigger: {
    trigger:"#page2 #box" , 
    scroll:"body"  ,
    markers:true , 
    start : "top 60%" , 
    end:"top 30%" , 
    // scrub:true , 
    scrub:5

}
})
gsap.from("#page3 #box", {
    scale:0,
    duration:1 , 
    delay:0.5 ,
    rotate:360 , 
    scrollTrigger : "#page3 #box" 
})