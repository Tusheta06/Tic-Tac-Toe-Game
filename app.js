// to select all boes i..e class we use queryselectorAll
let boxes = document.querySelectorAll('.box');
// we use get element by id class
let resetButton = document.getElementById('reset'); //no need to put # in id
let newGameButton = document.querySelector('.new-button');
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('.msg');
let balloonsAnimation = document.querySelector('.balloons img');

let turnO = true;

// to check the winning patterns
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// for clikcing the X and O
boxes.forEach((box) => {
    box.addEventListener("click", () => {
       console.log("box clicked");
       if(turnO){ //player o 
        box.innerText = "O";
        turnO = false;
         }else{ 
        box.innerText = "X";
        turnO = true;
         }
         box.disabled = true; // to disable the box after click

         checkWinner();
    });
});
// to make boxes disabled after win or draw
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true; 
    }
}

// to make boxes enabled after reset or new game
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = ""; // to clear the text in boxes after reset or new game
}
}

// winner text show
const showWinner = (winner) => {
    msg.innerHTML = `Congratulations ${winner} wins!`;
    msgContainer.classList.remove('hide');
     //this helps to visible the winner text
    disableBoxes(); //to disable boxes after win
};
// draw text show
const showDraw = () => {
    msg.innerText = "It's a draw!";
    msgContainer.classList.remove('hide');
    disableBoxes(); //to disable boxes after draw
}
// winner check function
const checkWinner = () => {
    for(let pattern of winPatterns){
        let postval1 = boxes[pattern[0]].innerText;
        let postval2 = boxes[pattern[1]].innerText;
        let postval3 = boxes[pattern[2]].innerText;
        // to check if the boxes are not empty and all three boxes have same value then we have a winner
        if(postval1 !="" && postval2 !="" && postval3 !="")
            // to check if all three boxes have same value then we have a winner
            if(postval1 === postval2 && postval2 ===    postval3){
                console.log("winner",postval1);
                showWinner(postval1);
        }       
        else{
            // to check if all boxes are filled and no winner then it's a draw
            let draw = true;
            // if we don't type this logic the even the boxes r empty it shows draw because we are checking only if the boxes r not empty but we are not checking if the boxes r empty or not so we need to add this logic to check if the boxes r empty or not
            for(let box of boxes){
                if(box.innerText === ""){
                    draw = false;
                    break;
                }
            }
            if(draw){
                msg.innerText = "It's a draw!";
                msgContainer.classList.remove('hide');
            }
        }
    } 
};

// reset game function
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add('hide'); //that winner text hidden again
    };

newGameButton.addEventListener('click', resetGame);
resetButton.addEventListener('click', resetGame);
