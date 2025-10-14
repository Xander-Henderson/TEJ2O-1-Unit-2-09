/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Alexander
 * Created on: Oct 2025
 * This program plays rock, paper, scissors.
*/

// variables
let randomNumber: number = 0
let score: number = 0

// setup
basic.clearScreen()
basic.showIcon(IconNames.Happy)

// show rock, paper, or scissors
input.onGesture(Gesture.Shake, function() {
    randomNumber = randint(0, 2)
    basic.clearScreen()

    // shows paper
    if (randomNumber == 0) {
        basic.showIcon(IconNames.Square)
        pause(1000)
        basic.clearScreen()
    }

    // shows rock
    if (randomNumber == 1) {
        basic.showIcon(IconNames.SmallSquare)
        pause(1000)
        basic.clearScreen()
    }

    // shows scissors
    if (randomNumber == 2) {
        basic.showIcon(IconNames.Scissors)
        pause(1000)
        basic.clearScreen()
    }

    basic.showIcon(IconNames.Happy)
})

// adds one to the score
input.onButtonPressed(Button.A, function() {
    score = score + 1
    basic.clearScreen()
    basic.showIcon(IconNames.Yes)
    pause(500)
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
})

// shows score
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    basic.showString('Score: ' + (score).toString() )
    pause(1000)
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
})
