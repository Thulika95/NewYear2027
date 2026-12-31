
const openBtn = document.getElementById("openBtn");
const replayBtn = document.getElementById("replayBtn");

const cover = document.getElementById("cover");
const letterScreen = document.getElementById("letterScreen");

function openLetter() {

    document.getElementById("greeting").textContent = "Hii Dear, ♡";

    const messageContainer = document.getElementById("message");

    messageContainer.innerHTML = `
        <p>
        Another year is here, bringing another chance
        to dream, grow and begin again.
        </p>

        <p>
        I hope 2027 brings you endless reasons to smile,
        peaceful days, beautiful memories and unexpected
        happiness.
        </p>

        <p>
        May your dreams find their way to you, your
        worries become lighter, and your heart always
        find something beautiful to believe in.
        </p>

        <p>
        Remember to be proud of how far you've come.
        You deserve good things, genuine happiness
        and a year filled with little miracles.
        </p>

        <p>
        Here's to new beginnings, beautiful moments
        and a wonderful year ahead!
        </p>
    `;

    document.getElementById("signoff").textContent =
        "With love & warm wishes,";

    cover.hidden = true;
    letterScreen.hidden = false;

    window.scrollTo(0, 0);
}

function replayLetter() {
    letterScreen.hidden = true;
    cover.hidden = false;
    window.scrollTo(0, 0);
}

openBtn.addEventListener("click", openLetter);
replayBtn.addEventListener("click", replayLetter);
