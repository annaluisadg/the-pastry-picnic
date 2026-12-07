const rsvpForm = document.getElementById("rsvp-form");
const rsvpMessage = document.getElementById("rsvp-message");

rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const rsvpInputs = rsvpForm.querySelectorAll("input");
    let containsErrors = false;

    // Check each field for at least two characters.
    for (const input of rsvpInputs) {
        if (input.value.trim().length < 2) {
            containsErrors = true;
            input.classList.add("error");
        } else {
            input.classList.remove("error");
        }
    }

    if (containsErrors) {
        return;
    }

    const name = document.getElementById("name").value.trim();

    rsvpForm.reset();

    rsvpMessage.textContent = `Thanks for your RSVP, ${name}! 🥐`;
    rsvpMessage.hidden = false;
});

rsvpForm.addEventListener("input", () => {
    rsvpMessage.hidden = true;
});




// REVEAL ANIMATION

// Step 1: Select all elements with the class 'revealable'.
let revealableContainers = document.querySelectorAll('.revealable');

// Step 2: Write function to reveal elements when they are in view.
const reveal = () => {
    for (let i = 0; i < revealableContainers.length; i++) {
        let current = revealableContainers[i];

        // Get current height of container and window
        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = revealableContainers[i].getBoundingClientRect().top;
        let revealDistance = parseInt(getComputedStyle(current).getPropertyValue('--reveal-distance'), 10);

        // If the container is within range, add the 'active' class to reveal
        if (topOfRevealableContainer < windowHeight - revealDistance) {
            current.classList.add('active');
        }
        // If the container is not within range, hide it by removing the 'active' class
        else { 
            current.classList.remove('active');
        }
    }
}

// Step 3: Whenever the user scrolls, check if any containers should be revealed
window.addEventListener('scroll', reveal);