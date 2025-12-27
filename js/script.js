$(document).ready(function() {
    const diceImages = [
        "img/dice1.png",
        "img/dice2.png",
        "img/dice3.png",
        "img/dice4.png",
        "img/dice5.png",
        "img/dice6.png"
    ];

    const $player1Dice = $('#player1-dice');
    const $player2Dice = $('#player2-dice');
    const $resultDisplay = $('#result');
    const $rollButton = $('#roll-button');
    const $rollSound = $('#roll-sound');

    function removeShakeAnimation() {
        $player1Dice.removeClass('shake');
        $player2Dice.removeClass('shake');
    }

    // Roll Dice function
    function rollDice() {
        $rollSound[0].play();

        $player1Dice.addClass('shake');
        $player2Dice.addClass('shake');

        setTimeout(removeShakeAnimation, 500);
 
        const player1Roll = Math.floor(Math.random() * 6);
        const player2Roll = Math.floor(Math.random() * 6);

        $player1Dice.attr('src', diceImages[player1Roll]);
        $player2Dice.attr('src', diceImages[player2Roll]);

        if (player1Roll > player2Roll) {
            $resultDisplay.text("Player 1 Wins!");
        } else if (player2Roll > player1Roll) {
            $resultDisplay.text("Player 2 Wins!");
        } else {
            $resultDisplay.text("It's a Tie!");
        }
    }
    $rollButton.on('click', rollDice);
});
