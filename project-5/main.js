const cols = document.querySelectorAll(".clomn");

let turnX = true;

for (let i = 0; i < cols.length; i++) {

    cols[i].addEventListener("click", function () {


        
        if (this.textContent !== "") {
            return;
        }

        
        if (turnX) {
            this.textContent = "X";
            turnX = false;
        } else {
            this.textContent = "O";
            turnX = true;
        }

        checkWinner();

    });
    

}

function checkWinner() {

    for (let i = 0; i < winPattern.length; i++) {

        let pattern = winPattern[i];

        let val1 = cols[pattern[0]].textContent;
        let val2 = cols[pattern[1]].textContent;
        let val3 = cols[pattern[2]].textContent;


        if (val1 !== "" && val1 === val2 && val2 === val3) {

            alert(val1 + " Wins!");

        
            return;
        }

    }


}