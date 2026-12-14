// This code was taken from W3Schools, Youtube Videos, and powerpoints from the class in order to get everything working properly
// I wanted to impliment Javascript more in my website, rather than just using it in a small location

// List of fun bird facts

const birdFacts = [
    "Laughing kookaburras belong to the kingfisher family, but primarily hunt on land!",

    "Pigeons have remarkable navigation abilities and have historically been used to deliver messages.",

    "Barn owls have heart-shaped faces that help direct sound toward their ears.",

    "Shoebills communicate by clattering their enormous bills together.",

    "Kookaburras often live in family groups and defend their territory together.",

    "Pigeons can drink water by sucking it up without tilting their heads backward.",

    "Barn owls have specially adapted feathers that help them fly quietly.",

    "Shoebills can stand almost completely motionless while waiting for prey."
];


// Remember the previous fact

let previousFact = -1;


// Function to display a random bird fact

function showBirdFact() {

    let randomNumber;

    do {
        randomNumber = Math.floor(
            Math.random() * birdFacts.length
        );
    } while (randomNumber === previousFact);

    document.getElementById("bird-fact").textContent =
        birdFacts[randomNumber];

    previousFact = randomNumber;
}


// Make the button respond to clicks

document.getElementById("fact-button")
    .addEventListener("click", showBirdFact);