let homeScoreText = document.getElementById("home-span")
let guestScoreText = document.getElementById("guest-span")
let homeScore = 0
let guestScore = 0

homeScoreText.textContent = homeScore
guestScoreText.textContent = guestScore

function add1ToHome() {
    homeScore += 1
    homeScoreText.textContent = homeScore
}

function add2ToHome() {
    homeScore += 2
    homeScoreText.textContent = homeScore
}

function add3ToHome() {
    homeScore += 3
    homeScoreText.textContent = homeScore
}

function add1ToGuest() {
    guestScore += 1
    guestScoreText.textContent = guestScore
}

function add2ToGuest() {
    guestScore += 2
    guestScoreText.textContent = guestScore
}

function add3ToGuest() {
    guestScore += 3
    guestScoreText.textContent = guestScore
}