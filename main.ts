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
    if (randomNumber == 0) {
        basic.showIcon(IconNames.Square)
        pause(1000)
        basic.clearScreen()
    }
    if (randomNumber == 1) {
        basic.showIcon(IconNames.SmallSquare)
        pause(1000)
        basic.clearScreen()
    }
    if (randomNumber == 2) {
        basic.showIcon(IconNames.Scissors)
        pause(1000)
        basic.clearScreen()
    }
})

// adds one to the score
input.onButtonPressed(Button.A, function() {
    score = score + 1
    basic.showIcon(IconNames.Yes)
    pause(500)
    basic.clearScreen()
})

// shows score
input.onButtonPressed(Button.B, function () {
    basic.showString('Score: ' + (score).toString() )
    pause(1000)
    basic.clearScreen()
})
