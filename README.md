# Escaping the Blood Moon: The Keeper's Curse

WEB115 Final Project

## Running the Game

Open a terminal in the project folder and run:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000` in a JavaScript-enabled browser. The game uses local images, audio, CSS, and JavaScript; keep the project folders together.

# Game Description and Game Play
The opening scroll warns that the Moonstone is hidden beneath the castle, that the Keeper has searched for it for centuries, and that the Blood Moon has twisted his mind. It explains the five-minute escape objective and how to investigate objects and use the crystal ball for hints.

Overview - The blood moon is rising. As Lancelot travels through the strange forest, curiosity leads him into a dilapidated castle and into its dark dungeon. He reads a scroll tacked onto the wall. Alas, the trap is sprung -- the opening closes, a timer starts, and he must uncover clues from the various items strewn about before the timer ends and he perishes -- or worse!

Interactivity - Player explores the dungeon by clicking on different objects to uncover clues, collect items, and progress through the story. Each interaction can reveal information, affect the countdown, or help determine the player's ending.

- **Scroll:** The player reads the illuminated scroll to understand the introduction and instructions. Clicking Start triggers the dungeon entrance sealing, activates the interactive objects, and begins the five-minute countdown.

- **Books, Shackles, and Other Objects:** Players can investigate objects throughout the dungeon to discover information about the castle, its history, and the Keeper. One of the books reveals information about Sir Rowan, a knight who entered the castle centuries ago and became cursed by the Blood Moon. This clue helps players recognize the significance of the scrambled letters found on the Moonstone. Important discoveries are recorded in the journal.

- **Spiderweb:** Clicking the spiderweb subtracts 10 seconds from the countdown, giving the player less time to escape.

- **Rubble:** The player searches the rubble and discovers a Key hidden underneath.

- **Key:** The player collects the Key, which is added to the inventory. The key is required to physically unlock the dungeon door, but the player does not need to solve the mystery to escape.

- **Moonstone:** The player discovers and collects the Moonstone, revealing the scrambled inscription AWRNO. Players must unscramble the letters to discover the name ROWAN and determine where to use it. The clue found in one of the dungeon books can help players solve the puzzle, but reading the book is not required to enter the correct answer.

- **Crystal Ball:** The player can consult the crystal ball for up to three hints. Once all three hints have been used, no additional hints are available.

- **Dungeon Door:** Clicking the dungeon door checks whether the player has collected the Key. Without the key, the door remains locked. With the key, the player can choose to escape immediately or continue exploring the dungeon.

- **Name Challenge:** If the player has collected the Moonstone, they have the option to enter the name associated with its scrambled inscription at the dungeon door. The correct answer is ROWAN. Players can use the clue from the book or solve the puzzle independently. Entering the correct name reveals the Keeper's true identity and unlocks the best ending. Incorrect answers allow the player to try again or close the popup to continue exploring. Players can also choose to escape without solving the mystery at the dungeon door.

- **Countdown Timer:** The player has five minutes to escape. The timer continues while the player explores, investigates objects, and attempts the final challenge. If the countdown reaches zero before the player escapes, the Keeper's Curse ending is triggered.

The game tracks collected items, discovered clues, hints used, and remaining time. Players can choose whether to focus on escaping immediately or continue investigating the mystery before leaving.

Endings - The game has three possible endings determined by the player's choices, discoveries, and remaining time.

- **Ending 1: The Truth Revealed (Best Ending):** Lancelot collects the key and Moonstone, discovers the scrambled inscription AWRNO, and successfully unscrambles it to enter ROWAN at the dungeon door. This reveals that the Keeper was once Sir Rowan, a knight who became cursed by the Blood Moon. Lancelot uncovers the castle's history and escapes with the Moonstone, protected from the curse.

- **Ending 2: The Mystery Remains (Neutral Ending):** Lancelot collects the Key and unlocks the dungeon door but chooses to leave without solving the mystery. He escapes safely, but the truth about the Keeper, the Moonstone, and the castle's curse remains unknown. This ending can occur whether the player never collects the Moonstone or chooses not to complete the name challenge.

- **Ending 3: The Keeper's Curse (Worst Ending):** The five-minute countdown reaches zero before Lancelot escapes. The Blood Moon's curse takes hold, transforming him into the next Keeper and trapping him within the castle.


# Group Member Roles

**All team members:** Collaborated on gameplay planning, pseudocode, and the Mermaid flowchart, and reviewed the game's development.

**Kris Fulk — HTML and visual assets**
- Created the original dungeon artwork, key artwork, and custom cursor.
- Built the HTML structure for the scene, interactive objects, story box, forms, and status panel.
- Established the element IDs and classes used by the CSS and JavaScript.
- Created a spreadsheet mapping scenes, objects, and interactions to the game flow.
- Implemented and refined the hover tooltip interactions and reviewed the HTML against the project requirements.

**Maria Moncayo — CSS and narrative**
- Developed the storyline, characters, Keeper mythology, and three endings.
- Planned story progression, clue content, and the roles of interactive dungeon objects.
- Created the CSS styling and helped refine the game's visual presentation.

**Christie Cantrell — JavaScript and game integration**
- Developed and integrated the JavaScript gameplay mechanics, including the countdown, inventory, journal, hints, item discovery, name challenge, and branching endings.
- Created and integrated the Mermaid flowchart and coordinated the game's interactive flow with the team.
- Implemented audio behavior, including atmospheric music, object-specific effects, mute controls, and the timed wolf warning.
- Added and tested the ROWAN popup interaction and incorporated player and peer feedback.
- Coordinated GitHub integration, functional testing, and rubric verification.

## Prior Experience and Development Approach — Christie Cantrell

I am currently enrolled in both the SGD Programming and IT Programming programs. Before WEB115, I had taken WEB140 as part of the GRD program, so JavaScript was not entirely new to me. My exposure to it was introductory and limited in scope. I also had previous experience with Swift mobile programming and with C# and Unity game development. Swift was a particularly useful comparison for working within the more limited programming techniques we were learning in this course, while Unity gave me experience thinking about interactive scenes and player actions.

I brought that background to the team's gameplay planning and to my JavaScript work. It helped me think through how player interactions, audio cues, inventory, and story choices should work together. I still had to learn and research the JavaScript techniques needed to implement those ideas within the WEB115 project requirements.

# Story Flowchart / Mermaid Diagram
```mermaid
flowchart TD
    A["Dark dungeon scene loads"]
    B["Only illuminated scroll is interactive"]
    C["Player opens scroll"]
    D["Read introduction and instructions"]
    E["Click Start"]
    F["Play sliding brick wall sound"]
    G["Load lit dungeon with stairway sealed"]
    H["Enable objects and start 5-minute timer"]
    I["Explore dungeon"]

    J["Investigate books, shackles, and other objects"]
    K["Read story clues, including Sir Rowan's history in a book, and update journal"]
    L["Click spiderweb"]
    M["Subtract 10 seconds"]
    N{"Time remaining?"}

    O["Search rubble"]
    P["Find and collect key"]

    Q["Find and collect Moonstone"]
    R["Read scrambled inscription: AWRNO"]

    S["Consult crystal ball"]
    T{"Fewer than 3 hints used?"}
    U["Show next hint and increment counter"]
    V["Nothing more to reveal"]

    W["Click dungeon door"]
    X{"Has key?"}
    Y["Door remains locked"]
    Z{"Escape, explore, or speak a name?"}

    AD["ROWAN name popup appears"]
    AE["Enter name and submit"]
    AF{"Entered ROWAN?"}
    AG["Incorrect name message"]
    AH{"Choose next action"}

    AI["Ending 1: Truth Revealed"]
    AJ["Ending 2: Mystery Remains"]
    AK["Ending 3: Keeper's Curse"]

    A --> B --> C --> D --> E --> F --> G --> H --> I

    I --> J --> K --> I

    I --> L --> M --> N
    N -->|Yes| I
    N -->|No| AK

    I --> O --> P --> I
    I --> Q --> R --> I

    I --> S --> T
    T -->|Yes| U --> I
    T -->|No| V --> I

    I --> W --> X
    X -->|No| Y --> I
    X -->|Yes| Z

    Z -->|Continue exploring| I
    Z -->|Escape now| AJ
    Z -->|Speak a name if Moonstone collected| AD --> AE --> AF

    AF -->|Yes| AI
    AF -->|No| AG --> AH

    AH -->|Try again| AE
    AH -->|Keep exploring| I

    H -.->|Timer expires during gameplay| AK
    I -.->|Timer reaches zero| AK
    Z -.->|Timer expires| AK
    AD -.->|Timer expires| AK
    AH -.->|Timer expires| AK
```
## Audio Sources and Licensing

The audio recordings selected for this project were obtained from
[Pixabay](https://pixabay.com/sound-effects/).

These recordings are used under the
[Pixabay Content License](https://pixabay.com/service/license-summary/),
which permits use without requiring attribution, subject to the
license's terms and restrictions.

Although attribution is not required by Pixabay, the source and
license are documented here to satisfy the project's external-content
citation requirements.

### Original Artwork Credits

The following visual assets are original artwork created by
Kris Fulk for *Escaping the Blood Moon: The Keeper's Curse*:

- `images/dungeon-dark.jpg` — Dark dungeon background
- `images/dungeon-lit.jpg` — Illuminated dungeon background
- `images/items/key.png` — Iron key artwork
- `images/Tooltip-cursor.png` — Custom cursor used in CSS

These assets were created specifically for this project
and are not externally sourced.

### Individual Audio Credits

| Game Audio File | Original Recording | Creator | Source |
|---|---|---|---|
| `intro.mp3` | Cinematic Fantasy Video Intro (10 Seconds) | E-orchestral | [Pixabay](https://pixabay.com/sound-effects/musical-cinematic-fantasy-video-intro-10-seconds-633249/) |
| `gameplay.mp3` | Horror Ambience | ARPMedia | [Pixabay](https://pixabay.com/music/horror-scene-horror-ambience-569511/) |
| `wall-closing.wav` | Tomb Door Open, Stone Scrape | Kinoton (Freesound), via Pixabay | [Pixabay](https://pixabay.com/sound-effects/film-special-effects-tomb-door-open-stone-scrape-102748/) |
| `door-escape.mp3` | Heavy Door Unlocking | DRAGON-STUDIO | [Pixabay](https://pixabay.com/sound-effects/film-special-effects-heavy-door-unlocking-515258/) |
| `wolf-warning.mp3` | Spooky Wolf Howl | DRAGON-STUDIO | [Pixabay](https://pixabay.com/sound-effects/horror-spooky-wolf-howl-410547/) |
| `key-discovery.mp3` | Dark Mystery Intro | DRAGON-STUDIO | [Pixabay](https://pixabay.com/sound-effects/horror-dark-mystery-intro-398656/) |
| `moonstone-discovery.mp3` | Banners On The High Citadel (15 sec stinger) | kaazoom | [Pixabay](https://pixabay.com/sound-effects/musical-banners-on-the-high-citadel-15-sec-stinger-572751/) |
| `crystal-ball.mp3` | Magic Wand | olver (Freesound), via Pixabay | [Pixabay](https://pixabay.com/sound-effects/film-special-effects-magic-wand-6214/) |
| `book.mp3` | Flipping Through Books, Pages, Book, Sound Sheets | SSPsurvival | [Pixabay](https://pixabay.com/sound-effects/household-flipping-through-books-pages-book-sound-sheets-%D0%BF%D0%B5%D1%80%D0%B5%D0%BB%D0%B8%D1%81%D1%82%D1%8B%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D0%BA%D0%BD%D0%B8%D0%B3%D0%B8-%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D1%8B-%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0-%D0%B7%D0%B2%D1%83%D0%BA-%D0%BB%D0%B8%D1%81%D1%82%D0%BE%D0%B2-10763/) |
| `letters.mp3` | Paper Rustling | acarney2019 (Freesound), via Pixabay | [Pixabay](https://pixabay.com/sound-effects/film-special-effects-paper-rustling-97867/) |
| `rat.mp3` | Spooky Movement Violin 4 | floraphonic | [Pixabay](https://pixabay.com/sound-effects/musical-spooky-movement-violin-4-186908/) |
| `rubble.mp3` | Earthquake Rumble & Cracking | Pixabay | [Pixabay](https://pixabay.com/sound-effects/nature-earthquake-rumble-amp-cracking-379298/) |
| `shackles.mp3` | Heavy Chains Dragging | DRAGON-STUDIO | [Pixabay](https://pixabay.com/sound-effects/film-special-effects-heavy-chains-dragging-515264/) |
| `skeleton.mp3` | Scary Laugh | SergeQuadrado | [Pixabay](https://pixabay.com/sound-effects/horror-scary-laugh-123862/) |
| `spiderweb.mp3` | I SEE YOU - Creepy Ghost Whisper | DRAGON-STUDIO | [Pixabay](https://pixabay.com/sound-effects/horror-i-see-you-creepy-ghost-whisper-401711/) |

## JSON Integration and Error Handling

Requirements F and G are demonstrated through the
`simulateSaveLoad()` function in `js/dungeon-game.js`.

The function uses `JSON.stringify()` to serialize a snapshot
of the current game state and `JSON.parse()` to reconstruct it.
The reconstructed data is then validated.

A `try...catch` block handles errors without interrupting gameplay.
Both successful execution and a deliberately triggered error were
tested. The intentional test error is disabled in the final code.

During gameplay, the **Test Save/Load** button beneath Inventory
runs the simulation and displays a success or failure message.
The serialized data and results are also logged in the browser's
developer console.

This demonstrates JSON integration and error handling; it is not
a persistent save-game system.