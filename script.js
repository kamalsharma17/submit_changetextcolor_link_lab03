function btnText(){

    let text = String (document.getElementById("text").value)
    let paraText = document.getElementById("paraText")
    paraText.innerHTML = text
}

let isClicked = true;
function btnColor(){
    let paraText = document.getElementById("paraText")
     if(isClicked){
        paraText.style.color = "red"
        paraText.style.backgroundColor="yellow"
        isClicked = false;
     }

     else{
        paraText.style.color = "blue"
        paraText.style.backgroundColor="pink"
        isClicked = true;
     }

}