const random = parseInt(Math.random() *100 +1)
const submit = document.getElementById("subt")
const guesses = document.querySelector(".guesses")
const Remaning = document.querySelector("lastResult")
const result= document.getElementById("result")

let guess = [];
let attempts =10;
function gameEnd(){
      const userinput= document.getElementById("input1")
      submit.style.display="none"
      userinput.style.display="none"
}
const reset = document.getElementById("reset")
 reset.addEventListener("click", function(){
       location.reload();
 })
submit.addEventListener("click" ,function(e){
     e.preventDefault();
     const userinput= parseInt(document.getElementById("input1").value)
     if(userinput=== random ){
        result.innerHTML=`<h2>you guessed it right ${random} 🎉🎉</h2>`;
         
         gameEnd()
     }

     else if(userinput <= random ){
            result.innerHTML="try again number is higher than your guess";
            guess.push(userinput)
            guesses.innerHTML=`<br>your last guess was ${guess}` 
            attempts=attempts-1;
             if(attempts === 0){
         result.innerHTML=`<br> you Failed to Guess the Number<br> the Number was ${random}<br>`
       gameEnd()
       reset.style.display="block"
     }
     }
     else if(isNaN(userinput)){  
           result.innerHTML=`Please Enter a Valid Number`
     }
     
     else if(userinput >= random){
            result.innerHTML="try again number is lower than your guess";
            guess.push(userinput)
            guesses.innerHTML=`<br>your last guess was ${guess}` 
           attempts=attempts-1;
            if(attempts === 0){
         result.innerHTML=`<br> you Failed to Guess the Number<br> the Number was ${random}<br>  `
    gameEnd()
       reset.style.display="block"
     }
     }
    

})