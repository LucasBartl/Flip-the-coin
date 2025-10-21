const ramdom = document.querySelector("button");
const coin = document.querySelector("#coin");
const type = document.querySelector("#type");


ramdom.addEventListener("click", () => {
    let img = document.querySelector("img");
    coin.classList.add("flip");
    
    let lucky = parseInt(Math.random() * (2 - 1 + 1) + 1);
    
    const animationTime = 1000;
    const halfTime = animationTime / 2;

    setTimeout(()=>{
         if(lucky === 1){
        coin.src = "assets/icons/heads.svg" ;
        type.innerText = "heads"
        
    }else{
        coin.src = "assets/icons/tails.svg";
        type.innerText = "tails"
        
    }
    })
   
     setTimeout(() => {
        coin.classList.remove("flip");
    }, animationTime);
});





