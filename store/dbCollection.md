```js
db.stories.insertMany([
  {
    id: 1,
    name: "The Quantum Dragon's Paradox",
    description:
      "In a realm where dragons exist in multiple dimensions simultaneously, young Zara must solve the mystery of the Quantum Dragon whose breath creates parallel universes. Each flame splits reality, and she's the only one who remembers all versions.",
    votedStatus: true,
    metadata: [{ theme: "Dragons", genre: "Science Fantasy" }],
    ageRating: 10,
  },
  {
    id: 2,
    name: "The Memory Merchants of Kepler-442b",
    description:
      "On a distant exoplanet, alien traders harvest human memories as currency. When Captain Torres discovers Earth's memories are being sold to fuel an intergalactic war, she must infiltrate their crystalline cities floating in methane clouds.",
    votedStatus: false,
    metadata: [{ theme: "Aliens", genre: "Space Opera" }],
    ageRating: 14,
  },
  {
    id: 3,
    name: "The Last Pharaoh's Digital Afterlife",
    description:
      "Archaeologists discover that ancient Egyptian pyramids were actually quantum computers preserving pharaohs' consciousness. When they accidentally boot up Ramesses III's AI, he begins reshaping the modern world using hieroglyphic programming languages.",
    votedStatus: true,
    metadata: [{ theme: "Ancient Civilizations", genre: "Cyberpunk" }],
    ageRating: 12,
  },
  {
    id: 4,
    name: "Clockwork Leviathans of the Steam Abyss",
    description:
      "In an alternate Victorian era, mechanical sea monsters powered by steam and gears terrorize the oceans. Engineer Violet Blackthorne must pilot her brass submarine into the Mariana Trench to discover who's controlling these clockwork leviathans.",
    votedStatus: false,
    metadata: [{ theme: "Mechanical Monsters", genre: "Steampunk" }],
    ageRating: 10,
  },
  {
    id: 5,
    name: "The Dreamweaver's Rebellion",
    description:
      "In a world where sleep is illegal and dreams are harvested by the Dream Corporation, underground dreamweavers create rebellious nightmares that spread through the collective unconscious, slowly awakening humanity's desire for freedom.",
    votedStatus: true,
    metadata: [{ theme: "Dreams", genre: "Dystopian Fiction" }],
    ageRating: 16,
  },
  {
    id: 6,
    name: "The Shapeshifter's Cookbook",
    description:
      "Chef Morpheus runs a restaurant where every dish transforms the diner into a different creature. When health inspectors arrive, he must cook meals that turn them into allies while hiding his secret ingredient: liquid starlight from dying supernovas.",
    votedStatus: false,
    metadata: [{ theme: "Shapeshifting", genre: "Urban Fantasy" }],
    ageRating: 8,
  },
  {
    id: 7,
    name: "The Time Gardener's Orchard",
    description:
      "Elena tends a garden where each plant grows in a different time stream. Her roses bloom in reverse, her trees bear fruit from the future, and her vegetables grow backwards into seeds. When time-thieves attack, she must weaponize temporal botany.",
    votedStatus: true,
    metadata: [{ theme: "Time Manipulation", genre: "Temporal Fiction" }],
    ageRating: 12,
  },
  {
    id: 8,
    name: "The Probability Pirates of Schrödinger's Sea",
    description:
      "Captain Flux sails a quantum ship across oceans of pure probability, raiding vessels that exist only as mathematical possibilities. Her crew of uncertainty-blessed pirates can steal anything that might exist, including the very concept of treasure itself.",
    votedStatus: false,
    metadata: [{ theme: "Quantum Physics", genre: "Hard Science Fiction" }],
    ageRating: 14,
  },
  {
    id: 9,
    name: "The Bone Library of the Forgotten Gods",
    description:
      "Librarian Thane discovers that the fossilized remains of prehistoric creatures contain the written knowledge of ancient deities. As he reads the memories stored in T-Rex femurs and mammoth tusks, he accidentally awakens gods who've been dead for millennia.",
    votedStatus: true,
    metadata: [{ theme: "Ancient Gods", genre: "Mythology" }],
    ageRating: 16,
  },
  {
    id: 10,
    name: "The Emotion Smugglers of Proxima Station",
    description:
      "In a future where emotions are regulated currency, smuggler Kay runs contraband feelings through space stations orbiting red dwarf stars. When she discovers someone is manufacturing artificial love, she must choose between profit and authentic human connection.",
    votedStatus: false,
    metadata: [
      { theme: "Emotional Currency" },
      { genre: "Social Science Fiction" },
    ],
    ageRating: 14,
  },
  {
    id: 11,
    name: "The Gravity Witches of New Salem",
    description:
      "In a city built on asteroid mining platforms, witches manipulate gravity instead of casting traditional spells. When Seraphina's anti-gravity familiar starts causing ships to fall upward into space, she must master weightless magic to save her floating hometown.",
    votedStatus: true,
    metadata: [{ theme: "Magic in Space", genre: "Space Fantasy" }],
    ageRating: 10,
  },
  {
    id: 12,
    name: "The Color Thief's Chromatic Heist",
    description:
      "Art thief Prismo steals colors themselves, leaving paintings monochrome and flowers gray. His greatest heist targets the Aurora Borealis, but when he accidentally drains all color from reality, he must return the stolen spectrum before the universe fades to black.",
    votedStatus: false,
    metadata: [{ theme: "Color Manipulation", genre: "Surreal Fantasy" }],
    ageRating: 8,
  },
  {
    id: 13,
    name: "The Necromancer's Tech Support",
    description:
      "In cyberpunk Detroit, necromancer Marcus provides tech support by communicating with the ghosts trapped in obsolete computers. When AI starts developing souls, he discovers he becomes the first digital afterlife counselor, helping artificial spirits find peace in the cloud.",
    votedStatus: true,
    metadata: [{ theme: "Digital Necromancy", genre: "Cyberpunk" }],
    ageRating: 16,
  },
  {
    id: 14,
    name: "The Symbiotic Cities of Gaia Prime",
    description:
      "On a living planet where cities are actually massive organisms, urban planner Dr. Chen must negotiate with sentient buildings that eat pollution and breathe oxygen. When the city-creatures start migrating, she discovers they're fleeing an approaching cosmic predator.",
    votedStatus: false,
    metadata: [{ theme: "Living Cities", genre: "Biopunk" }],
    ageRating: 12,
  },
  {
    id: 15,
    name: "The Telepathic Troubadour's Silent Song",
    description:
      "Bard Melodia performs concerts directly into people's minds, but her psychic music accidentally creates shared consciousness in audiences. When a tyrant tries to weaponize her gift to control populations, she must compose a song of mental liberation.",
    votedStatus: true,
    metadata: [{ theme: "Telepathy", genre: "Psychic Fiction" }],
    ageRating: 14,
  },
  {
    id: 16,
    name: "The Reality Hacker's Glitch Kingdom",
    description:
      "Teenage hacker Nova discovers that reality is actually a massive simulation, and she can exploit bugs in the physics engine. She builds a kingdom in the glitches between dimensions, but the system administrators want to patch her existence out of reality.",
    votedStatus: false,
    metadata: [{ theme: "Reality Simulation", genre: "Cyberpunk" }],
    ageRating: 14,
  },
  {
    id: 17,
    name: "The Stellar Cartographer's Lost Constellation",
    description:
      "Astronomer Celeste maps star patterns that predict the future, but discovers a constellation that doesn't exist yet. As she traces its forming patterns across space-time, she realizes she's watching the birth of destiny itself and must choose which future becomes real.",
    votedStatus: true,
    metadata: [{ theme: "Stellar Cartography", genre: "Space Opera" }],
    ageRating: 12,
  },
  {
    id: 18,
    name: "The Phoenix Engineer's Rebirth Machine",
    description:
      "In a world where death is temporary, engineer Ignis maintains the Great Phoenix Engine that resurrects everyone. When the machine starts malfunctioning and bringing people back wrong—as memories, echoes, or living stories—she must die and fix it from the inside.",
    votedStatus: false,
    metadata: [
      { theme: "Resurrection Technology" },
      { genre: "Science Fantasy" },
    ],
    ageRating: 16,
  },
  {
    id: 19,
    name: "The Dimensional Mailman's Multiverse Route",
    description:
      "Postal worker Rex delivers mail across parallel universes, but packages keep getting delivered to wrong realities. When he accidentally delivers a love letter that prevents World War III in one dimension, he must navigate infinite timelines to restore the multiverse's balance.",
    votedStatus: true,
    metadata: [{ theme: "Multiverse Travel", genre: "Alternate Reality" }],
    ageRating: 10,
  },
  {
    id: 20,
    name: "The Cosmic Librarian's Infinite Anthology",
    description:
      "Librarian Sage maintains a library containing every story that could ever be written, existing in the space between thoughts. When stories start escaping their books and manifesting in reality, she must become the protagonist of her own tale to save both fiction and fact.",
    votedStatus: false,
    metadata: [{ theme: "Infinite Stories", genre: "Metafiction" }],
    ageRating: 12,
  },
]);
```
