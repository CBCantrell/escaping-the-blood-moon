
/*
 * File: dungeon-game.js
 * Project: Escaping the Blood Moon: The Keeper's Curse
 * Course: WEB115
 * Author: Christie Cantrell
 * Date Created: November 24, 2026
 *
 * Description:
 * Handles the interactive gameplay, including story progression,
 * dungeon exploration, inventory, clues, puzzles, countdown timer,
 * and branching endings.
 *
 * Team Project:
 * Kris Fulk - HTML and visual assets
 * Maria Moncayo - CSS and narrative
 * Christie Cantrell - JavaScript and game integration
 */

"use strict";

// Requirement A: Reference the opening scroll overlay and its contents.
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById

const scrollOverlay = document.getElementById("scroll-overlay");
const scrollStory = document.getElementById("scroll-story");
const scrollObjective = document.getElementById("scroll-objective");
const scrollInstructions = document.getElementById("scroll-instructions");
const scrollStartButton = document.getElementById("scroll-start-button");

// Requirement A: Store references to HTML elements using the DOM.
const storyImage = document.getElementById("story-image");
const scrollButton = document.getElementById("scroll");
const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");

// Requirement A: Reference the key-related HTML elements.
const rubbleButton = document.getElementById("rubble");
const keyButton = document.getElementById("key");
const inventoryList = document.getElementById("inventory");

// Requirement A: Reference the Moonstone button.
const moonstoneButton = document.getElementById("moonstone");

// Requirement A: Reference the journal container.
const journalList = document.getElementById("journal-list");

// Requirement A: Reference the books button.
const booksButton = document.getElementById("books");

// Requirement A: Reference the remaining examinable objects.
const lettersButton = document.getElementById("letters");
const shacklesButton = document.getElementById("shackles");
const skeletonButton = document.getElementById("skeleton");
const ratButton = document.getElementById("rat");

// Requirement A: Reference the crystal ball and hint counter.
const crystalBallButton = document.getElementById("crystal-ball");
const questionsUsedDisplay = document.getElementById("questions-used");

// Requirement A: Reference the door, choices, and name-entry elements.
const doorButton = document.getElementById("door");
const escapeButton = document.getElementById("escape-button");
const speakButton = document.getElementById("speak-button");
const leaveButton = document.getElementById("leave-button");
const exploreButton = document.getElementById("explore-button");

// Requirement A: Reference the ROWAN challenge popup.
const nameModal = document.getElementById("name-modal");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");

const paragraph1 = document.getElementById("paragraph1");
const paragraph2 = document.getElementById("paragraph2");
const paragraph3 = document.getElementById("paragraph3");

const dungeonItems = document.getElementById("items");
const stats = document.getElementById("stats");
const wallSound = document.getElementById("wall-sound");

// Requirement Q: Audio for the introduction, gameplay, and endings.
const introMusic = new Audio("audio/intro.mp3");
const gameplayMusic = new Audio("audio/gameplay.mp3");

// Requirement Q: Sound effect for escaping through the locked dungeon door.
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLAudioElement/Audio
const doorEscapeSound = new Audio("audio/door-escape.mp3");

// Requirement Q: Balance the door-opening sound with the ending music.
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/volume
doorEscapeSound.volume = 0.30;

// Requirement A: Reference the spiderweb button.
const spiderwebButton = document.getElementById("spiderweb");

// Requirements A, O, and U:
// Reference the Secrets Revealed display and track discoveries.
const scoreDisplay = document.getElementById("discovery-score");
let discoveryCount = 0;

// Track which discoveries have already increased progress.
const revealedSecrets = new Set();

// Requirement U: Track gameplay phases to prevent actions outside the game.
let gameStarted = false;
let gameEnded = false;
let scrollOpened = false;

// Requirement Q: Repeat the atmospheric introduction until gameplay begins.
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/loop
introMusic.loop = true;

// Gameplay music repeats until the player reaches an ending.
gameplayMusic.loop = true;

// Keep background music quieter than sound effects.
introMusic.volume = 0.25;
gameplayMusic.volume = 0.25;

// Requirements B, J, L, and Q:
// Open the scroll overlay, display the story and instructions,
// and play the atmospheric introduction music.
//
// References:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/hidden
// https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent

function showOpeningScroll() {
    if (scrollOpened || gameStarted || gameEnded) {
        return;
    }

    scrollOpened = true;

    // Requirement H: Record that the Keeper's warning was opened.
    saveScrollCookie();

    // Requirement J: Display Maria's final opening narrative.
    scrollStory.textContent =
        "The Moonstone lies hidden beneath this very castle. " +
        "The Keeper has searched for it for centuries. " +
        "Beware of him, for the Blood Moon has twisted his mind! " +
        "Long ago, the Professor sought to conceal the Moonstone " +
        "and protect others from its power.";

    scrollObjective.textContent =
        "You must escape the dungeon before the Blood Moon reaches its peak. " +
        "Search the room for useful objects, uncover the castle's secrets, " +
        "and find a way through the locked door.";

    scrollInstructions.textContent =
        "Once you begin, you have only five minutes before the Blood Moon reaches its peak and the curse takes hold. " +
        "Click on objects throughout the dungeon to uncover clues, collect items, and unravel the castle's secrets. " +
        "Should you find yourself lost, the crystal ball may offer up to three hints. " +
        "Press Escape to close this scroll without beginning your journey.";

    // Requirement L: Reveal the scroll over the dungeon.
    scrollOverlay.hidden = false;

    // Requirement Q: Play the looping introductory music.
    introMusic.currentTime = 0;
    introMusic.play().catch((error) => {
        console.warn("Introduction music could not play:", error);
    });


    scrollStartButton.focus();
}

// Requirements B, R, and W:
// Allow the player to close the opening scroll using Escape.
//
// References:
// MDN KeyboardEvent.key:
// https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key
// MDN keydown event:
// https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event

function closeOpeningScroll() {
    // Only close the scroll before gameplay has started.
    if (!scrollOpened || gameStarted || gameEnded) {
        return;
    }

    scrollOverlay.hidden = true;
    scrollOpened = false;

    // Stop and rewind the introductory music.
    introMusic.pause();
    introMusic.currentTime = 0;

    // Return keyboard focus to the scroll in the dungeon.
    scrollButton.focus();
}

// Requirements I, R, and W:
// Listen for Escape on the document itself.
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !scrollOverlay.hidden) {
        closeOpeningScroll();
    }
});

// Requirement I: Attach a click event listener to the scroll.
scrollButton.addEventListener("click", showOpeningScroll);

// Requirement I: Start the game from inside the opening scroll.
scrollStartButton.addEventListener("click", startGame);


// Requirement H: Use a browser cookie to remember whether the
// player has previously opened the Keeper's warning scroll.
//
// References:
// https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent

function saveScrollCookie() {
    // Keep the cookie for 7 days and make it available throughout the site.
    document.cookie = "keeperScrollSeen=true; max-age=604800; path=/; SameSite=Lax";
}

function hasSeenScrollCookie() {
    const cookies = document.cookie.split(";");

    for (const cookie of cookies) {
        if (cookie.trim() === "keeperScrollSeen=true") {
            return true;
        }
    }

    return false;
}

// Requirements B, K, and L:
// Start gameplay, change the scene image, and reveal game elements.
function startGame() {
    if (!scrollOpened || gameStarted || gameEnded) {
        return;
    }

    gameStarted = true;
    // Requirement L: Close the introductory scroll when gameplay begins.
    scrollOverlay.hidden = true;

    // Requirement K: Change the image using a filename argument.
    changeSceneImage("images/dungeon-lit.jpg");

    // Reveal the dungeon objects and player stats.
    dungeonItems.hidden = false;
    stats.hidden = false;

    // Hide the opening scroll and Start button.
    scrollButton.hidden = true;
    startButton.hidden = true;

    // Requirement Q: Play the sliding wall sound.
    wallSound.play().catch((error) => {
        console.warn("Wall sound could not play:", error);
    });

    // Requirement Q: Transition from introduction music to gameplay music.
    introMusic.pause();
    introMusic.currentTime = 0;

    gameplayMusic.currentTime = 0;
    gameplayMusic.play().catch((error) => {
        console.warn("Gameplay music could not play:", error);
    });

    // Requirement T: Begin the five-minute countdown.
    startCountdown();
}

// Requirement B: Reusable function that accepts an image filename.
function changeSceneImage(filename) {
    storyImage.src = filename;
}

// Requirement I: Attach the Start button event listener.
startButton.addEventListener("click", startGame);

// Requirements A and Q: Timer display and wolf warning sound.
const timeDisplay = document.getElementById("time-left");
const wolfWarning = new Audio("audio/wolf-warning.mp3");

// Requirement U: Track the countdown and warning state.
let timeRemaining = 300; // Five minutes in seconds
let timerInterval = null;
let wolfHasPlayed = false;

// Requirement S: Track delayed ending music so Play Again can cancel it.
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
let outroDelayTimeout = null;

// Requirements B, L, Q, T, and U:
// Update the timer display and handle time-based consequences.
//
// References:
// MDN HTMLMediaElement.play:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play
// MDN HTMLElement.style:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style

function updateCountdown() {
    if (!gameStarted || gameEnded) {
        return;
    }

    // Prevent the timer from displaying negative values.
    timeRemaining = Math.max(0, timeRemaining);

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    timeDisplay.textContent =
        `${minutes}:${String(seconds).padStart(2, "0")}`;

    // Requirement T: Running out of time triggers the curse immediately.
    if (timeRemaining === 0) {
        endGame("curse");
        return;
    }

    // Requirements L, Q, and U:
    // Give the ten-second warning only once.
    if (timeRemaining <= 10 && !wolfHasPlayed) {
        wolfHasPlayed = true;
        timeDisplay.style.color = "red";

        wolfWarning.currentTime = 0;
        wolfWarning.play().catch((error) => {
            console.warn("Wolf warning could not play:", error);
        });
    }
}

// Requirements B, I, T, and U:
// Apply a ten-second penalty when the player clicks the spiderweb.
//
// Reference:
// MDN addEventListener:
// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener

function triggerSpiderweb() {
    if (!gameStarted || gameEnded) {
        return;
    }

    hideDoorChoices();

    // Requirement Q: Give immediate audio feedback for the spiderweb penalty.
    spiderwebSound.currentTime = 0;
    spiderwebSound.play().catch((error) => {
        console.warn("Spiderweb sound could not play:", error);
    });

    // Subtract ten seconds from the remaining time.
    timeRemaining -= 10;

    // Immediately update the timer and check for the wolf warning or curse.
    updateCountdown();
    if (!gameEnded) {
        paragraph1.textContent = "The spiderweb sticks to you and costs you ten seconds!";
    }
}

// Requirement I: Listen for the spiderweb click.
spiderwebButton.addEventListener("click", triggerSpiderweb);

// Requirements B, T, and U:
// Start the five-minute timer and update it every second.
//
// References:
// https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval
// https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval

function startCountdown() {
    clearInterval(timerInterval);

    timeRemaining = 300;
    wolfHasPlayed = false;
    timeDisplay.style.color = "";
    updateCountdown();

    // Requirement T: Run the countdown once per second.
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateCountdown();
    }, 1000);
}

// Requirements B, M, Q, T, and U:
// End the game, stop the timer, and transition to the ending music.
//
// References:
// MDN clearInterval:
// https://developer.mozilla.org/en-US/docs/Web/API/Window/clearInterval
// MDN HTMLMediaElement.pause:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/pause
// MDN HTMLMediaElement.play:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play

function endGame(ending) {
    if (gameEnded) {
        return;
    }

    gameEnded = true;
    gameStarted = false;

    // Stop the countdown.
    clearInterval(timerInterval);
    timerInterval = null;

    // Stop gameplay sounds.
    gameplayMusic.pause();
    wolfWarning.pause();
    wolfWarning.currentTime = 0;

    // Hide interactive dungeon objects.
    dungeonItems.hidden = true;
    restartButton.hidden = false;

    // Requirements B, L, and U:
    // Hide gameplay controls when an ending is reached.
    // Reference:
    // https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/hidden

    escapeButton.hidden = true;
    speakButton.hidden = true;
    leaveButton.hidden = true;
    exploreButton.hidden = true;
    nameModal.hidden = true;
    nameForm.hidden = true;

    // Hide the opening controls as well.
    scrollButton.hidden = true;
    startButton.hidden = true;

    // Requirement M: Select the ending based on the player's choices.
    if (ending === "curse") {
        paragraph1.textContent = "Ending 3: The Keeper's Curse";

        paragraph2.textContent =
            "The Blood Moon has reached its peak, and the curse takes hold. " +
            "Your chance of escape has vanished. An unfamiliar force binds " +
            "your soul to the castle, claiming you as it has claimed others before you. " +
            "Pain twists your bones and sinew. Your skin crawls over with thick fur, " +
            "and black claws replace your hands and feet. " +
            "Your memories of the life you once knew begin to fade as your humanity slips away.";

        paragraph3.textContent =
            "A rising wind shifts your attention outside, and the red moon calls you forth. " +
            "No longer Lancelot, you have become the castle's next Keeper, " +
            "condemned to wander its halls in search of the one thing " +
            "that might restore your humanity: the Moonstone...";
    } else if (ending === "mystery") {
        paragraph1.textContent =
            "Ending 2: The Mystery Remains";

        paragraph2.textContent =
            "The dungeon door opens, and you escape the castle before the " +
            "Blood Moon reaches its peak. The cold night air greets you " +
            "as you realize you have escaped the curse.";

        paragraph3.textContent =
            "Though you have escaped with your life, the castle's secrets " +
            "remain buried. The Keeper continues his centuries-long search, " +
            "and the mystery of the Moonstone remains unsolved. " +
            "You escaped the castle, but its story is far from over.";
    } else if (ending === "truth") {
        paragraph1.textContent = "Ending 1: The Truth Revealed";

        paragraph2.textContent =
            "As you speak the name Rowan, the Moonstone begins to glow, " +
            "revealing the truth. Sir Rowan never escaped the castle. " +
            "The Blood Moon transformed him into a werewolf, binding his " +
            "soul to its walls and turning him into the Keeper. " +
            "For centuries, Rowan searched for the Moonstone, desperate " +
            "to reclaim his humanity. The Professor concealed it to " +
            "protect others from the dangers of the curse.";

        paragraph3.textContent =
            "Unlike Rowan, you uncovered the truth in time. " +
            "Protected by the Moonstone, you escaped the castle before " +
            "the Blood Moon reached its peak, leaving its centuries-old secrets behind.";
    }

    // Requirement Q: Play the door sound for successful escapes only.
    if (ending === "truth" || ending === "mystery") {
        doorEscapeSound.currentTime = 0;
        doorEscapeSound.play().catch((error) => {
            console.warn("Door escape sound could not play:", error);
        });
    }


    // Requirement Q and S: Match ending music to the story outcome.
    // Successful escapes return to the introductory atmosphere.
    // The curse ending returns to the dungeon music.

    // Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play

    if (ending === "truth" || ending === "mystery") {
        // Allow the dungeon door sound to play before the music.
        outroDelayTimeout = setTimeout(() => {
            outroDelayTimeout = null;

            introMusic.currentTime = 0;
            introMusic.play().catch((error) => {
                console.warn("Ending intro music could not play:", error);
            });
        }, 2500);
    } else {
        // The player becomes the Keeper; the dungeon atmosphere continues.
        gameplayMusic.currentTime = 0;
        gameplayMusic.play().catch((error) => {
            console.warn("Curse ending music could not play:", error);
        });
    }
}

// Requirements B, D, I, N, Q, and U:
// Discover the iron key, collect it, and add it to inventory.
//
// References:
// MDN createElement:
// https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
// MDN appendChild:
// https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild

// Requirement U: Track whether the player has collected the key.
let hasKey = false;

// Requirement Q: Play the key discovery sound at a balanced volume.
const keyDiscoverySound = new Audio("audio/key-discovery.mp3");
keyDiscoverySound.volume = 0.50;

// Reveal the key when the player searches the rubble.
function searchRubble() {
    if (!gameStarted || gameEnded) {
        return;
    }

    hideDoorChoices();
    if (hasKey) {
        return;
    }

    // Requirement Q: Play the rubble sound only on the first search.
    if (!playedObjectSounds.has(rubbleSound)) {
        rubbleSound.currentTime = 0;
        rubbleSound.play().catch((error) => {
            console.warn("Rubble sound could not play:", error);
        });
        playedObjectSounds.add(rubbleSound);
    }

    paragraph1.textContent = "You discover a key beneath the rubble.";
    keyButton.hidden = false;
}

// Requirement E: Define and use JavaScript classes.
// A DungeonItem represents an object the player can collect.
//
// References:
// MDN Classes:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes
// MDN createElement:
// https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
// MDN appendChild:
// https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild

class DungeonItem {
    constructor(name) {
        this.name = name;
    }

    addToInventory() {
        const inventoryItem = document.createElement("li");
        inventoryItem.textContent = this.name;
        inventoryList.appendChild(inventoryItem);
    }
}

// Create two instances of the DungeonItem class.
const ironKey = new DungeonItem("Iron key");
const moonstone = new DungeonItem("Moonstone");

// Requirement E: Define and instantiate a class for story clues.
// Each clue contains its own description and journal entry.
//
// Reference:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes

class StoryClue {
    constructor(description, clueId, journalText) {
        this.description = description;
        this.clueId = clueId;
        this.journalText = journalText;
    }

    examine(sound = null) {
        examineObject(this.description, this.clueId, this.journalText, sound);
    }
}

// Instances representing meaningful clues in the dungeon.
const rowanBook = new StoryClue(
    "Centuries ago, Sir Rowan, a traveling knight, entered the castle " +
    "seeking refuge. Mysteriously, the knight never returned, " +
    "and no account of his fate was ever recorded. " +
    "Ancient records speak of a curse awakened by the Blood Moon. " +
    "Those who remain within the castle when the moon reaches its peak " +
    "are bound to its walls, their humanity stripped away.",
    "books",
    "Sir Rowan disappeared centuries ago after seeking refuge within the castle. " +
    "The Blood Moon binds its victims to the castle when it reaches its peak."
);

const castleLetters = new StoryClue(
    "I fear the Keeper's desperation has grown beyond reason. " +
    "He believes the Moonstone can restore what he has lost, " +
    "but I cannot risk the lives of others. " +
    "The artifact must remain hidden, and the castle must be sealed.",
    "letters",
    "The Professor concealed the Moonstone to prevent the Keeper " +
    "from obtaining it and endangering others."
);

// Requirement E: Class for tracking the player's game statistics.
// Manages discovery progress and crystal ball hint usage.
//
// Reference:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes

class GameStats {
    constructor() {
        this.discoveries = 0;
        this.hints = 0;
    }

    addDiscovery() {
        this.discoveries++;
        scoreDisplay.textContent = `${this.discoveries} of 4`;
    }

    addHint() {
        this.hints++;
        questionsUsedDisplay.textContent = this.hints;
    }

    reset() {
        this.discoveries = 0;
        this.hints = 0;
        scoreDisplay.textContent = "0 of 4";
        questionsUsedDisplay.textContent = "0";
    }
}

// Create an instance that tracks the current playthrough.
const gameStats = new GameStats();


// Requirements D and N: Create a visible inventory item.
function collectKey() {
    if (!gameStarted || gameEnded || keyButton.hidden) {
        return;
    }

    hideDoorChoices();
    if (hasKey) {
        return;
    }

    hasKey = true;

    // Requirement O: The key is one of the four Secrets Revealed.
    recordDiscovery("iron-key");

    ironKey.addToInventory();

    keyButton.hidden = true;

    keyDiscoverySound.currentTime = 0;
    keyDiscoverySound.play().catch((error) => {
        console.warn("Key discovery sound could not play:", error);
    });

    paragraph1.textContent = "Key added to inventory.";
}

// Requirement I: Respond to player interactions.
rubbleButton.addEventListener("click", searchRubble);
keyButton.addEventListener("click", collectKey);

// Requirements B, D, I, N, Q, and U:
// Collect the Moonstone, display its inscription, and update inventory.
//
// References:
// MDN createElement:
// https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
// MDN appendChild:
// https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild
// MDN HTMLMediaElement.play:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play

// Requirement U: Track whether the Moonstone has been collected.
let hasMoonstone = false;

// Requirement Q: Moonstone discovery sound and balance discovery effects against background music.
const moonstoneDiscoverySound = new Audio("audio/moonstone-discovery.mp3");
moonstoneDiscoverySound.volume = 0.50;

// Requirements B, D, and N: Collect the Moonstone once.
function collectMoonstone() {
    if (!gameStarted || gameEnded) {
        return;
    }

    hideDoorChoices();
    if (hasMoonstone) {
        return;
    }

    hasMoonstone = true;

    // Requirement O: The Moonstone is one of the four Secrets Revealed.
    recordDiscovery("moonstone");
    addJournalEntry("The Moonstone bears a mysterious inscription: AWRNO.");

    moonstone.addToInventory();

    moonstoneButton.hidden = true;

    // Requirement Q: Play the Moonstone's unique discovery sound.
    moonstoneDiscoverySound.currentTime = 0;
    moonstoneDiscoverySound.play().catch((error) => {
        console.warn("Moonstone discovery sound could not play:", error);
    });

    // Requirement J: Reveal the scrambled inscription.
    paragraph1.textContent =
        "A strange energy radiates from the Moonstone. " +
        "Upon examining it more closely, you discover five letters " +
        "etched into its surface: AWRNO.";
}

// Requirement I: Listen for the Moonstone click.
moonstoneButton.addEventListener("click", collectMoonstone);

// Requirements B, D, and P:
// Create and append a new paragraph whenever the player discovers a clue.
//
// References:
// MDN createElement:
// https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement
// MDN appendChild:
// https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild
// MDN textContent:
// https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent

function addJournalEntry(message) {
    const entry = document.createElement("p");
    entry.textContent = message;

    journalList.appendChild(entry);
}

// Requirements B, O, and U:
// Record unique discoveries and update the player's progress.
//
// References:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
// https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent

function recordDiscovery(discoveryId) {
    if (revealedSecrets.has(discoveryId)) {
        return;
    }

    revealedSecrets.add(discoveryId);
    gameStats.addDiscovery();
}

// Requirement U: Prevent meaningful clues from entering the journal twice.
// Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
const discoveredClues = new Set();

// Requirement Q: Sound feedback for the spiderweb time penalty.
const spiderwebSound = new Audio("audio/spiderweb.mp3");
spiderwebSound.volume = 0.30;

// Requirement Q: Individual sound effects for dungeon objects.
const skeletonSound = new Audio("audio/skeleton.mp3");
const shacklesSound = new Audio("audio/shackles.mp3");
const ratSound = new Audio("audio/rat.mp3");
const rubbleSound = new Audio("audio/rubble.mp3");
const lettersSound = new Audio("audio/letters.mp3");
const bookSound = new Audio("audio/book.mp3");

// Initial sound levels; adjust after gameplay testing.
skeletonSound.volume = 0.30;
shacklesSound.volume = 0.30;
ratSound.volume = 0.30;
rubbleSound.volume = 0.50;
lettersSound.volume = 0.85;
bookSound.volume = 0.85;


function hideDoorChoices() {
    escapeButton.hidden = true;
    speakButton.hidden = true;
    leaveButton.hidden = true;
    exploreButton.hidden = true;
    nameModal.hidden = true;
}

// Requirement Q: Track one-time sounds for objects without journal clues.
const playedObjectSounds = new Set();

// Requirements B, I, O, P, and Q:
// Display object descriptions, play an optional object-specific sound,
// and record meaningful clues in the journal only once.
// The sound parameter allows each object to use its own audio effect.
function examineObject(description, clueId = null, journalText = null, sound = null) {
    if (!gameStarted || gameEnded) {
        return;
    }

    hideDoorChoices();
    paragraph1.textContent = description;
    paragraph2.textContent = "";
    paragraph3.textContent = "";

    // Requirement Q: Play each object's sound only once per game.
    if (sound !== null) {
        const firstInteraction = clueId !== null
            ? !discoveredClues.has(clueId)
            : !playedObjectSounds.has(sound);

        if (firstInteraction) {
            sound.currentTime = 0;
            sound.play().catch((error) => {
                console.warn("Object interaction sound could not play:", error);
            });

            if (clueId === null) {
                playedObjectSounds.add(sound);
            }
        }
    }

    if (clueId !== null && !discoveredClues.has(clueId)) {
        addJournalEntry(journalText ?? description);
        discoveredClues.add(clueId);

        // Requirement O: Only meaningful first-time discoveries count.
        recordDiscovery(clueId);
    }
}

// Requirements B, I, J, P, and U:
// Examine the books and record Sir Rowan's clue only once.
//
// Reference:
// MDN Functions:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions

function examineBooks() {
    rowanBook.examine(bookSound);
}


// Requirement I: Respond when the player examines the books.
booksButton.addEventListener("click", examineBooks);

// Requirements B, I, J, P, and U:
// Reuse examineObject() for story interactions.
// Only meaningful clues are recorded in the journal.
//
// Reference:
// MDN addEventListener:
// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener

lettersButton.addEventListener("click", () => {
    castleLetters.examine(lettersSound);
});

shacklesButton.addEventListener("click", () => {
    examineObject(
        "The shackles are worn and twisted, bearing deep scratches along their surface. " +
        "Whatever was once restrained here possessed a strength far greater than that of an ordinary man.",
        null,
        null,
        shacklesSound
    );
});

skeletonButton.addEventListener("click", () => {
    examineObject(
        "The remains of an unfortunate soul lie against the dungeon wall. " +
        "It appears you are not the first traveler to find yourself trapped within these walls.",
        null,
        null,
        skeletonSound
    );
});

ratButton.addEventListener("click", () => {
    examineObject(
        "A rat scurries away as you approach.", 
        null,
        null,
        ratSound    
    );
});

// Requirements B, C, I, J, Q, and U:
// Display three progressive hints, tracking how many have been revealed.
//
// References:
// MDN Arrays:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
// MDN addEventListener:
// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener

// Our three agreed crystal ball hints.
const crystalBallHints = [
    "What has fallen may conceal the means of freedom.",
    "The stone remembers a name the castle has forgotten.",
    "A key opens iron. A name reveals the truth."
];

// Requirement U: Track how many hints the player has received.
let hintsUsed = 0;

// Requirement Q: Magical crystal ball sound.
const crystalBallSound = new Audio("audio/crystal-ball.mp3");

// Audio control: Manage all music and sound effects together.
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/muted

let soundMuted = false;

const allAudio = [
    wallSound,
    introMusic,
    gameplayMusic,
    doorEscapeSound,
    wolfWarning,
    keyDiscoverySound,
    moonstoneDiscoverySound,
    spiderwebSound,
    crystalBallSound,
    skeletonSound,
    shacklesSound,
    ratSound,
    rubbleSound,
    lettersSound,
    bookSound
];

// Requirement I and Q: Toggle game audio using one control.
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/muted
// Reference: https://developer.mozilla.org/en-US/docs/Web/API/Element/ariaPressed

const audioToggleButton = document.getElementById("audio-toggle");

function toggleSound() {
    soundMuted = !soundMuted;

    for (const audio of allAudio) {
        audio.muted = soundMuted;
    }

    audioToggleButton.textContent = soundMuted ? "Sound Off" : "Sound On";
    audioToggleButton.setAttribute("aria-pressed", String(soundMuted));
}

audioToggleButton.addEventListener("click", toggleSound);

function consultCrystalBall() {
    if (!gameStarted || gameEnded) {
        return;
    }

    hideDoorChoices();

    // Requirement C: Check whether any hints remain.
    if (hintsUsed >= crystalBallHints.length) {
        paragraph1.textContent = "Nothing more to reveal.";
        paragraph2.textContent = "";
        paragraph3.textContent = "";
        return;
    }

    // Display the next hint.
    paragraph1.textContent = crystalBallHints[hintsUsed];
    paragraph2.textContent = "";
    paragraph3.textContent = "";

    gameStats.addHint();
    hintsUsed = gameStats.hints;

    // Requirement Q: Play the magical sound when a new hint appears.
    crystalBallSound.currentTime = 0;
    crystalBallSound.play().catch((error) => {
        console.warn("Crystal ball sound could not play:", error);
    });
}

// Requirement I: Respond to the crystal ball click.
crystalBallButton.addEventListener("click", consultCrystalBall);

// Requirements B, I, J, M, and U:
// Check inventory before allowing the player to escape.
// The Moonstone makes the ROWAN challenge available.
//
// References:
// MDN Conditional statements:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else
// MDN HTMLElement.hidden:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/hidden

function examineDoor() {
    if (!gameStarted || gameEnded) {
        return;
    }

    // Hide any choices left visible from an earlier interaction.
    escapeButton.hidden = true;
    speakButton.hidden = true;
    leaveButton.hidden = true;
    exploreButton.hidden = true;
    nameModal.hidden = true;

    // Requirement M: The player cannot escape without the key.
    if (!hasKey) {
        paragraph1.textContent = "The heavy dungeon door is locked.";
        paragraph2.textContent = "You need to find a key.";
        paragraph3.textContent = "";
        return;
    }

    // The player has the key and can choose to escape.
    paragraph1.textContent = "Your key fits the dungeon door.";
    paragraph2.textContent = "You can escape now or continue exploring.";
    paragraph3.textContent = "";

    escapeButton.hidden = false;
    exploreButton.hidden = false;

    // Requirement M: The Moonstone unlocks the optional name challenge.
    if (hasMoonstone) {
        paragraph3.textContent =
            "The Moonstone may hold the secret of the Keeper.";

        speakButton.hidden = false;
    }
}

// Requirement I: Respond when the player examines the door.
doorButton.addEventListener("click", examineDoor);

// Requirements B, I, and M:
// Handle the player's choices at the dungeon door.
//
// References:
// MDN addEventListener:
// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
// MDN conditional statements:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else

// Escape without solving the mystery.
function escapeDungeon() {
    if (!gameStarted || gameEnded || !hasKey) {
        return;
    }

    endGame("mystery");
}

// Continue searching the dungeon.
function continueExploring() {
    if (!gameStarted || gameEnded) {
        return;
    }

    // Requirement M: Close the ROWAN popup when exploring continues.
    nameModal.hidden = true;

    escapeButton.hidden = true;
    speakButton.hidden = true;
    leaveButton.hidden = true;
    exploreButton.hidden = true;
    nameForm.hidden = true;

    paragraph1.textContent = "You continue exploring the dungeon.";
    paragraph2.textContent = "";
    paragraph3.textContent = "";
}

// Reveal the ROWAN input form when the player has the Moonstone.
function attemptNameChallenge() {
    if (!gameStarted || gameEnded || !hasKey || !hasMoonstone) {
        return;
    }

    escapeButton.hidden = true;
    speakButton.hidden = true;
    nameModal.hidden = false;
    nameForm.hidden = false;
    leaveButton.hidden = false;
    exploreButton.hidden = false;

    paragraph1.textContent = "Speak the forgotten name.";
    paragraph2.textContent = "The Moonstone bears the letters AWRNO.";
    paragraph3.textContent = "";

    // Requirement M: Clear feedback when reopening the name challenge.
    const nameFeedback = document.getElementById("name-feedback");
    nameFeedback.textContent = "";
    nameFeedback.hidden = true;

    nameInput.value = "";
    nameInput.focus();
}

// Requirement I: Connect the door choice buttons.
escapeButton.addEventListener("click", escapeDungeon);
leaveButton.addEventListener("click", escapeDungeon);
exploreButton.addEventListener("click", continueExploring);

// Requirement I: Allow the player to dismiss the ROWAN popup.
document.getElementById("cancel-name-button")
    .addEventListener("click", continueExploring);

speakButton.addEventListener("click", attemptNameChallenge);

// Requirements B, I, M, X, and Y:
// Validate the player's typed answer using a regular expression.
// A correct answer with both required items reveals the truth.
//
// References:
// MDN Regular expressions:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
// MDN HTMLFormElement submit event:
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event
// MDN Event.preventDefault:
// https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault

function submitName(event) {
    // Prevent the form from reloading the webpage.
    event.preventDefault();

    // Require both items for the Truth Revealed ending.
    if (!gameStarted || gameEnded || !hasKey || !hasMoonstone || nameModal.hidden) {
        return;
    }

    // Requirement Y: Validate ROWAN using a regular expression.
    const correctName = /^ROWAN$/i;
    const playerAnswer = nameInput.value.trim();

    if (correctName.test(playerAnswer)) {
        // Requirement M: Correct answer unlocks the best ending.
        endGame("truth");
    } else {
        // Requirement M: Show incorrect-answer feedback inside the popup.
        const nameFeedback = document.getElementById("name-feedback");

        nameFeedback.textContent =
            "The name echoes through the dungeon. " +
            "Nothing happens. Perhaps that is not the name.";

        nameFeedback.hidden = false;

        // Allow another attempt while the timer keeps running.
        nameInput.value = "";
        nameInput.focus();
    }
}

// Requirement I: Listen for the name form submission.
nameForm.addEventListener("submit", submitName);

// Requirements B and U: Reset one playthrough without reloading the page.
// References:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/clear
// https://developer.mozilla.org/en-US/docs/Web/API/Element/replaceChildren
function restartGame() {
    clearInterval(timerInterval);
    timerInterval = null;

    // Requirement S: Cancel delayed music if the player restarts.
    clearTimeout(outroDelayTimeout);
    outroDelayTimeout = null;

    for (const audio of allAudio) {
        audio.pause();
        audio.currentTime = 0;
    }

    gameStarted = false;
    gameEnded = false;
    scrollOpened = false;
    scrollOverlay.hidden = true;
    hasKey = false;
    hasMoonstone = false;
    timeRemaining = 300;
    wolfHasPlayed = false;
    gameStats.reset();
    hintsUsed = 0;
    discoveryCount = 0;
    discoveredClues.clear();
    playedObjectSounds.clear();
    revealedSecrets.clear();

    // Clear only the inventory entries JavaScript created.
    for (const item of Array.from(inventoryList.children)) {
        if (item.id !== "has-key" && item.id !== "has-moonstone") {
            item.remove();
        }
    }

    document.getElementById("has-key").hidden = true;
    document.getElementById("has-moonstone").hidden = true;
    journalList.replaceChildren();
    scoreDisplay.textContent = "0 of 4";
    questionsUsedDisplay.textContent = "0";
    timeDisplay.textContent = "5:00";
    timeDisplay.style.color = "";

    changeSceneImage("images/dungeon-dark.jpg");
    dungeonItems.hidden = true;
    keyButton.hidden = true;
    moonstoneButton.hidden = false;
    stats.hidden = true;
    scrollButton.hidden = false;
    startButton.hidden = true;
    restartButton.hidden = true;
    hideDoorChoices();

    paragraph1.textContent = "";
    paragraph2.textContent = "";
    paragraph3.textContent = "";
}


// Requirements F and G: Simulate saving and loading the game state
// using JSON serialization and try-catch error handling.
//
// References:
// MDN JSON.stringify():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
// MDN JSON.parse():
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
// MDN try...catch:
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch

function simulateSaveLoad() {
    try {
        // Requirement F: Create a snapshot of the current game state.
        const gameState = {
            hasKey: hasKey,
            hasMoonstone: hasMoonstone,
            timeRemaining: timeRemaining,
            discoveries: gameStats.discoveries,
            hintsUsed: gameStats.hints,
            revealedSecrets: Array.from(revealedSecrets),
            discoveredClues: Array.from(discoveredClues)
        };

        // Simulate saving the game by converting its state to JSON.
        const savedGame = JSON.stringify(gameState);

        // Simulate loading the game by converting JSON back to an object.
        const loadedGame = JSON.parse(savedGame);

        // Requirement G: The catch block was tested by temporarily
        // throwing the error below. The game displayed the failure
        // message and continued running without interruption.
        // Test disabled after successful verification.
        // throw new Error("Testing save/load error handling.");

        // Requirement G: Validate the restored data.
        if (
            typeof loadedGame.hasKey !== "boolean" ||
            typeof loadedGame.hasMoonstone !== "boolean" ||
            !Number.isFinite(loadedGame.timeRemaining) ||
            !Array.isArray(loadedGame.revealedSecrets) ||
            !Array.isArray(loadedGame.discoveredClues)
        ) {
            throw new Error("Invalid saved game data.");
        }

        console.log("Simulated game save:", savedGame);
        console.log("Simulated game load:", loadedGame);

        return loadedGame;

    } catch (error) {
        // Requirement G: Handle errors without crashing gameplay.
        console.error("Game save/load simulation failed:", error);
        return null;
    }
}

// Requirements F and G: Run the JSON save/load demonstration
// when the player clicks the test button.
document.getElementById("test-save-load").addEventListener("click", () => {
    const resultDisplay = document.getElementById("save-load-result");
    const loadedGame = simulateSaveLoad();

    if (loadedGame !== null) {
        resultDisplay.textContent =
            "Save/Load simulation successful! Game state converted to JSON and validated.";
    } else {
        resultDisplay.textContent =
            "Save/Load simulation failed. Error handled without interrupting gameplay.";
    }
});

// Requirement I: Make the ending's Play Again button functional.
restartButton.addEventListener("click", restartGame);

// Ensure the initial screen and state are consistent without playing audio.
restartGame();

// Requirement V: Use mouseover and mouseout listeners on the image to show a tooltip to display a hint.
// 
// Tooltip written by Kris Fulk.
//
// References:
// https://developer.mozilla.org/en-US/docs/Web/API/Element/mouseover_event
// https://developer.mozilla.org/en-US/docs/Web/API/Element/mouseout_event
// https://developer.mozilla.org/en-US/docs/Web/API/Element/mousemove_event
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style
// https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect
// https://javascript.info/coordinates

const scene = document.getElementById("scene");
const tooltip = document.getElementById("tooltip");
const tooltipText = document.getElementById("tooltip-text");
const hotspots = document.querySelectorAll(".item");

// Track whether the mouse is over a hotspot.
let hoveringHotspot = false;

function showTooltip(message) {
    tooltipText.textContent = message;
    tooltip.style.display = "flex";
}

function hideTooltip() {
    tooltip.style.display = "none";
}

// Shows a hint over the dungeon background.
function showBackgroundHint() {
    if (!gameStarted || gameEnded || hoveringHotspot) {
        return;
    }

    showTooltip("Click on objects to find clues.");
}

// A hotspot's own label, read from its aria-label.
function showHotspotLabel(event) {
    const hotspot = event.currentTarget;

    if (gameEnded || hotspot.hidden) {
        return;
    }

    if (!gameStarted && hotspot.id !== "scroll") {
        return;
    }

    hoveringHotspot = true;
    showTooltip(hotspot.getAttribute("aria-label"));
}

function leaveHotspot() {
    hoveringHotspot = false;
    hideTooltip();
}

// Listeners on the background image.
storyImage.addEventListener("mouseover", showBackgroundHint);
storyImage.addEventListener("mouseout", hideTooltip);

// Hotspot labels for every clickable item, including the scroll.
for (const hotspot of hotspots) {
    hotspot.addEventListener("mouseover", showHotspotLabel);
    hotspot.addEventListener("mouseout", leaveHotspot);

    // Hide the tooltip when an item is clicked, since the scroll and the key disappear.
    hotspot.addEventListener("click", leaveHotspot);
}

// Keep the tooltip next to the mouse pointer.
// Fix for issue submitted by classmate:
// Near the right edge, flip hint to the left of the pointer
// so it doesn't get pushed over the artwork.
function moveTooltip(event) {
    const box = scene.getBoundingClientRect();
    const offset = 15;

    const mouseX = event.clientX - box.left;
    const mouseY = event.clientY - box.top;

    // Considers if the tooltip would go off the right edge of the scene.
    const flip = mouseX + offset + tooltip.offsetWidth > scene.clientWidth;

    let left;

    if (flip) {
        // Left of the pointer
        left = mouseX - offset - tooltip.offsetWidth;
    } else {
        // Right of the pointer
        left = mouseX + offset;
    }

    // Keep the tooltip within the dungeon boundaries.
    const maxLeft = Math.max(0, scene.clientWidth - tooltip.offsetWidth);
    const maxTop = Math.max(0, scene.clientHeight - tooltip.offsetHeight);

    tooltip.style.left = `${Math.max(0, Math.min(left, maxLeft))}px`;
    tooltip.style.top = `${Math.max(0, Math.min(mouseY + offset, maxTop))}px`;
}

scene.addEventListener("mousemove", moveTooltip);