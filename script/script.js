const btn1 = document.getElementById("btn1");
let btn1isClicked = false;
const btn2 = document.getElementById("btn2");
let btn2isClicked = false;
const btn3 = document.getElementById("btn3");
let btn3isClicked = false;
const btn4 = document.getElementById("btn4");
let btn4isClicked = false;
const btn5 = document.getElementById("btn5");
let btn5isClicked = false;
const btn6 = document.getElementById("btn6");
let btn6isClicked = false;
const btn7 = document.getElementById("btn7");
let btn7isClicked = false;
const btn8 = document.getElementById("btn8");
let btn8isClicked = false;
const btn9 = document.getElementById("btn9");
let btn9isClicked = false;

let pointX = document.getElementById("pointX");
let pointO = document.getElementById("pointO");

let score = document.getElementById("scoreRefresh");

let add = document.getElementById("clickadd");

score.addEventListener("click", function(){
    reset_score();
});
add.addEventListener("click", function(){
        let body = document.getElementById("body");
        body.style.display = "none";
        let register = document.getElementById("register");
        register.style.display = "flex";
        register.style.justifyContent = "center";
        register.style.marginTop = "150px"
});

function add_name(){
let input1 = document.getElementById("playerX").value;
let input2 = document.getElementById("playerO").value;
let player1 = document.getElementById("player1");
let player2 = document.getElementById("player2");
if(input1 == "" && input2 == ""){
    player1.innerText = "Player X";
    player2.innerText = "Player O";
}
else{
player1.innerText = input1;
player2.innerText = input2;
}
}

let submit = document.getElementById("add-button");
submit.addEventListener("click", function(){
    register.style.display = "none";
    body.style.display = "block";
    add_name();
    reset_game();
    reset_score();
})

let chance = "X";

function change_chance() {
    if (chance == "X") {
        chance = "O";
    } 
    else {
        chance = "X";
    }
}
function check_win(){
    if(btn1.innerText == btn2.innerText && btn1.innerText == btn3.innerText && btn1.innerText != ""){
        if(btn1.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn1.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    } else if(btn4.innerText == btn5.innerText && btn4.innerText == btn6.innerText && btn4.innerText != ""){
        if(btn4.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn4.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    }
    else if(btn7.innerText == btn8.innerText && btn7.innerText == btn9.innerText && btn7.innerText != ""){
        if(btn7.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn7.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    }
    else if(btn1.innerText == btn4.innerText && btn1.innerText == btn7.innerText && btn1.innerText != ""){
        if(btn1.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn1.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    }
    else if(btn2.innerText == btn5.innerText && btn2.innerText == btn8.innerText && btn2.innerText != ""){
        if(btn2.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn2.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    }
    else if(btn3.innerText == btn6.innerText && btn3.innerText == btn9.innerText && btn3.innerText != ""){
        if(btn3.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn3.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    }
    else if(btn1.innerText == btn5.innerText && btn1.innerText == btn9.innerText && btn1.innerHTML != ""){
        if(btn1.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn1.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    }
    else if(btn3.innerText == btn5.innerText && btn3.innerText == btn7.innerText && btn3.innerText != ""){
        if(btn3.innerText == "X"){
            alert(player1.innerText + " is win the match");
            parseInt(pointX.innerText ++);
        }
        else if(btn3.innerText == "O"){
            alert(player2.innerText + " is win the match");
            parseInt(pointO.innerText ++);
        }
    }
    else if(
      btn1.innerText != "" && btn2.innerText != "" && btn3.innerText != "" &&
         btn4.innerText != "" && btn5.innerText != "" && btn6.innerText != "" && 
         btn7.innerText != "" && btn8.innerText != "" && btn9.innerText != "") { 
            alert("The Match Is Draw");
        }
}

function reset_game(){
    btn1.innerText = "";
    btn2.innerText = "";
    btn3.innerText = "";
    btn4.innerText = "";
    btn5.innerText = "";
    btn6.innerText = "";
    btn7.innerText = "";
    btn8.innerText = "";
    btn9.innerText = "";
    chance = "X";
     btn1isClicked = false;
     btn2isClicked = false;
     btn3isClicked = false;
     btn4isClicked = false;
     btn5isClicked = false;
     btn6isClicked = false;
     btn7isClicked = false;
     btn8isClicked = false;
     btn9isClicked = false;
}

function reset_score(){
    pointX.innerText = "0";
    pointO.innerText = "0";
}

btn1.addEventListener("click", function(){
    
    if(!btn1isClicked){
    btn1.innerText = chance;
    btn1isClicked = true;
    change_chance();
    check_win();
    }
   
});
btn2.addEventListener("click", function(){
    if(!btn2isClicked){
    btn2.innerText = chance;
    btn2isClicked = true;
    change_chance();
    check_win();
    }
});
btn3.addEventListener("click", function(){
    if(!btn3isClicked){
    btn3.innerText = chance;
    btn3isClicked = true;
    change_chance();
    check_win()
    }
});
btn4.addEventListener("click", function(){
    if(!btn4isClicked){
    btn4.innerText = chance;
    btn4isClicked = true;
    change_chance();
    check_win();
    }
});
btn5.addEventListener("click", function(){
    if(!btn5isClicked){
    btn5.innerText = chance;
    btn5isClicked = true;
    change_chance();
    check_win();
    }
});
btn6.addEventListener("click", function(){
    if(!btn6isClicked){
    btn6.innerText = chance;
    btn6isClicked = true;
    change_chance();
    check_win();
    }
});
btn7.addEventListener("click", function(){
    if(!btn7isClicked){
    btn7.innerText = chance;
    btn7isClicked = true;
    change_chance();
    check_win();
    }
});
btn8.addEventListener("click", function(){
    if(!btn8isClicked){
    btn8.innerText = chance;
    btn8isClicked = true;
    change_chance();
    check_win();
    }
});
btn9.addEventListener("click", function(){
    if(!btn9isClicked){
    btn9.innerText = chance;
    btn9isClicked = true;
    change_chance();
    check_win();
    }
});
function resetbtn(){
    let btn = document.getElementById("resetbtn");
    btn.style.color = "#000"
    reset_game();
}