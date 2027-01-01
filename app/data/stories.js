export const STORIES = [
  {
    id: "dawn-port-raid",
    title: "The Dawn Port Raid",
    subtitle: "Volume I • East Blue",
    sea: "East Blue",
    tone: "Classic Swashbuckler",
    startingBounty: 15000000,
    coverSfx: "DON!!",
    coverImage: "/manga/dawn-port.jpg",
    accent: "#c82333",
    synopsis:
      "A corrupt Marine captain has locked down Dawn Port with heavy cannons and taxed the townsfolk dry. Your ship drifts into the harbor at sunrise.",
    chapters: [
      {
        chapterNumber: 1,
        title: "Harbor Under Siege",
        location: "Dawn Port Pier, 06:00",
        sfx: "BOOM!!",
        katakanaSfx: "ドォン!!",
        witnessLine: "HEY!! WHO JUST WALKED PAST THE CANNON LINE?!",
        sceneMood: "harbor",
        narration:
          "Cannon smoke curls over Dawn Port. Marine patrols block every dock while villagers watch from shuttered windows. Stepping off the gangplank, {name} eyes the fortified Marine garrison on the hill.",
        dialogue:
          "\"They think a wall of iron can keep the sea quiet? Let's wake this harbor up!\"",
        choices: [
          {
            id: "dp-1a",
            label: "Kick open the harbor tollgate in broad daylight",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 18000000,
            outcome:
              "The oak gate splinters in half! Twelve Marine riflemen scramble as {name} strides straight down the main avenue.",
          },
          {
            id: "dp-1b",
            label: "Slip through the smuggling tunnels beneath the pier",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 12000000,
            outcome:
              "Moving like a shadow beneath the floorboards, {name} maps every Marine watchpost before a single alarm rings.",
          },
          {
            id: "dp-1c",
            label: "Hand the dockworkers back their confiscated supplies first",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 15000000,
            outcome:
              "Cheers erupt across the docks! The townsfolk rally behind {name}, infuriating the Marine garrison commander.",
          },
        ],
      },
      {
        chapterNumber: 2,
        title: "The Iron Captain's Offer",
        location: "Garrison Courtyard",
        sfx: "CLANG!!",
        katakanaSfx: "ガキン!!",
        witnessLine: "CAPTAIN VANE?! HE JUST REFUSED THE BRIBE!!",
        sceneMood: "marine",
        narration:
          "Captain Vane, infamous for his twin steel gauntlets, steps onto the courtyard balcony. Spotting {name}, he sneers and tosses a pouch of gold onto the cobblestones.",
        dialogue:
          "\"Keep your bribe, Captain. I didn't sail this far to work for the Navy.\"",
        choices: [
          {
            id: "dp-2a",
            label: "Shatter the Marine flag flying above his balcony",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 30000000,
            outcome:
              "The World Government emblem tears clean in two! Marine scouts furiously scribble {name}'s name into an emergency dispatch.",
          },
          {
            id: "dp-2b",
            label: "Challenge Captain Vane to a one-on-one duel",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 24000000,
            outcome:
              "Shockwaves rattle the courtyard tiles as {name} sends Vane flying straight through his own parade podium!",
          },
          {
            id: "dp-2c",
            label: "Rig his own cannon battery to fire confetti and smoke",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 20000000,
            outcome:
              "Thick smoke blinds the entire battalion while {name} waltzes past them with the garrison's vault keys.",
          },
        ],
      },
      {
        chapterNumber: 3,
        title: "Reinforcements on the Horizon",
        location: "Outer Breakwater",
        sfx: "WHOOSH!!",
        katakanaSfx: "ゴォォ!!",
        witnessLine: "THREE WARSHIPS!! THERE'S NO WAY OUT OF THE HARBOR!!",
        sceneMood: "storm",
        narration:
          "Three sleek Marine warships cut through the morning mist, horns blaring. The harbor exit is narrowing fast, and every cannon barrel swivels toward {name}'s ship.",
        dialogue:
          "\"Three warships just for me? Looks like the Navy finally noticed!\"",
        choices: [
          {
            id: "dp-3a",
            label: "Ram straight between the warships at full sail",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 35000000,
            bountyMultiplier: 1.15,
            outcome:
              "Waves tower overhead as {name} threads the needle, causing two Marine ships to tangle their rigging!",
          },
          {
            id: "dp-3b",
            label: "Sink the flagship's rudder with a precision strike",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 42000000,
            bountyMultiplier: 1.2,
            outcome:
              "The flagship spins helplessly in the tide! News Coo photographers snap the exact moment {name} grins back from the stern.",
          },
          {
            id: "dp-3c",
            label: "Use a decoy merchant flare to lead the fleet into shallow reefs",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 28000000,
            bountyMultiplier: 1.1,
            outcome:
              "The Marine fleet stalls in the shoals while {name} sails smoothly into the open Grand Line current.",
          },
        ],
      },
      {
        chapterNumber: 4,
        title: "The News Coo Broadcast",
        location: "Open Sea, Sunset",
        sfx: "DON!!",
        katakanaSfx: "ドン!!",
        witnessLine: "MARINE HQ IS FURIOUS!! PRINT THE POSTER NOW!!",
        sceneMood: "escape",
        narration:
          "By nightfall, gulls carrying fresh newspapers fan out across the sea. Marine Headquarters demands an immediate wanted poster for the rookie who humbled Dawn Port: {name}.",
        dialogue:
          "\"Let them print my face as big as they want. This voyage is only beginning!\"",
        choices: [
          {
            id: "dp-4a",
            label: "Pose dramatically for the passing News Coo camera",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 25000000,
            outcome:
              "Front-page headline across four seas! Marine HQ doubles down after {name} smiles straight into the lens.",
          },
          {
            id: "dp-4b",
            label: "Leave a pirate emblem painted on the harbor lighthouse",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 22000000,
            outcome:
              "Every passing ship sees {name}'s mark glowing in the lighthouse beam, an unforgettable insult to the Navy.",
          },
          {
            id: "dp-4c",
            label: "Sail quietly toward the Grand Line before the ink dries",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 18000000,
            outcome:
              "Whispers of a mysterious liberator spread from tavern to tavern, putting {name} squarely on the Admiralty's radar.",
          },
        ],
      },
    ],
  },
  {
    id: "vault-golden-bell",
    title: "Vault of the Golden Bell",
    subtitle: "Volume II • Sky Sea",
    sea: "Sky Island",
    tone: "Treasure Hunt",
    startingBounty: 30000000,
    coverSfx: "SHING!!",
    coverImage: "/manga/golden-bell.jpg",
    accent: "#d99b26",
    synopsis:
      "Ten thousand meters above the ocean, a forgotten sky-galleon holds a relic the World Government wants erased from history.",
    chapters: [
      {
        chapterNumber: 1,
        title: "Riding the Knock-Up Current",
        location: "White-White Sea Clouds",
        sfx: "ROAR!!",
        katakanaSfx: "ゴゴゴ!!",
        witnessLine: "A SHIP JUST FELL OUT OF THE CLOUDS?!",
        sceneMood: "sky",
        narration:
          "A towering geyser of ocean water launches your vessel above the storm clouds. Sunlight blinds the deck as golden ruins shimmer in the distance, and {name} spots a rival pirate armada already anchored.",
        dialogue:
          "\"Gold in the clouds and rivals at the gate? Now THAT is an adventure!\"",
        choices: [
          {
            id: "gb-1a",
            label: "Drop anchor right on top of the rival fleet's pier",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 26000000,
            outcome:
              "Splinters and cloud-foam explode upward as {name} makes the loudest entrance in Sky Sea history.",
          },
          {
            id: "gb-1b",
            label: "Glide silently from the upper cloud shelf on wind dials",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 22000000,
            outcome:
              "{name} bypasses every sentry and reaches the ruined temple doors first.",
          },
          {
            id: "gb-1c",
            label: "Help a stranded sky-scout guide you through the mist",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 20000000,
            outcome:
              "Grateful for the rescue, the scout reveals the secret glyph route straight to the Golden Bell.",
          },
        ],
      },
      {
        chapterNumber: 2,
        title: "The Forbidden Poneglyph Chamber",
        location: "Sunken Cloud Temple",
        sfx: "RUMBLE!!",
        katakanaSfx: "ズズズ!!",
        witnessLine: "CIPHER POL!! DON'T LET THEM TOUCH THAT STONE!!",
        sceneMood: "clash",
        narration:
          "Deep inside the gilded vault stands an ancient stone monolith beside mountains of treasure. Suddenly, Cipher Pol agents drop from the rafters, ordering {name} to surrender the chamber.",
        dialogue:
          "\"Government spies in the sky? Whatever is carved on this stone must be priceless.\"",
        choices: [
          {
            id: "gb-2a",
            label: "Copy the ancient inscription right in front of the agents",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 55000000,
            outcome:
              "Forbidden knowledge! Learning that {name} read the monolith sends shockwaves all the way to Mariejois.",
          },
          {
            id: "gb-2b",
            label: "Trigger the temple's ancient lightning trap on the spies",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 38000000,
            outcome:
              "Arcs of sky-lightning scatter the Cipher Pol unit while {name} clears the chamber untouched.",
          },
          {
            id: "gb-2c",
            label: "Clash head-on with the lead agent to guard the ruins",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 42000000,
            outcome:
              "Stone pillars crack under the clash as {name} defeats the government's elite operative!",
          },
        ],
      },
      {
        chapterNumber: 3,
        title: "Ring of the Sky",
        location: "Bell Tower Summit",
        sfx: "BONG!!",
        katakanaSfx: "ゴォーン!!",
        witnessLine: "DID YOU HEAR THAT?! THE GOLDEN BELL IS RINGING!!",
        sceneMood: "sky",
        narration:
          "The colossal Golden Bell hangs suspended over a sea of clouds. A Marine sky-observer ship circles below, waiting to bombard the tower before the treasure can be moved.",
        dialogue:
          "\"If we're leaving the sky, everyone on the blue sea below ought to hear us!\"",
        choices: [
          {
            id: "gb-3a",
            label: "Strike the Golden Bell with all your might",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 50000000,
            bountyMultiplier: 1.2,
            outcome:
              "A golden chime echoes for a hundred miles! Even Marine Vice Admirals below look up in disbelief at {name}'s silhouette.",
          },
          {
            id: "gb-3b",
            label: "Load the treasure chests onto cloud-rafts and leap off",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 45000000,
            bountyMultiplier: 1.15,
            outcome:
              "Gold coins rain down on the baffled Marine deck below as {name} surfs a cloud-raft back to the blue sea!",
          },
          {
            id: "gb-3c",
            label: "Leave the bell intact for the sky-dwellers and take only the map",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 34000000,
            bountyMultiplier: 1.1,
            outcome:
              "The sky-dwellers cheer {name} as a legend, while Cipher Pol marks you as a high-priority threat.",
          },
        ],
      },
      {
        chapterNumber: 4,
        title: "Splashdown in the Grand Line",
        location: "Blue Sea, Cloudfall",
        sfx: "SPLASH!!",
        katakanaSfx: "バシャァ!!",
        witnessLine: "THEY MADE IT BACK TO THE BLUE SEA ALIVE!!",
        sceneMood: "escape",
        narration:
          "Your ship plunges safely back into the Grand Line in a burst of sea spray. Waiting intelligence birds already carry a fresh Marine dossier stamped URGENT with {name}'s face.",
        dialogue:
          "\"They can't even guard the clouds. Let's see how they handle the Grand Line!\"",
        choices: [
          {
            id: "gb-4a",
            label: "Toss a golden sky-coin to the Marine scout boat",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 25000000,
            outcome:
              "The coin dents the scout ship's mast, a brazen calling card that pushes {name}'s bounty sky-high.",
          },
          {
            id: "gb-4b",
            label: "Decode the hidden route on the stolen sky-map immediately",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 30000000,
            outcome:
              "Rumors spread that {name} now holds coordinates to an uncharted island!",
          },
          {
            id: "gb-4c",
            label: "Share the tale at the next port tavern",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 20000000,
            outcome:
              "Rookie pirates across the Grand Line start chanting {name}'s name by midnight.",
          },
        ],
      },
    ],
  },
  {
    id: "breakout-iron-reef",
    title: "Breakout from Iron Reef",
    subtitle: "Volume III • Grand Line",
    sea: "Grand Line",
    tone: "Prison Break & Chaos",
    startingBounty: 50000000,
    coverSfx: "CRACK!!",
    coverImage: "/manga/iron-reef.jpg",
    accent: "#2eb8a6",
    synopsis:
      "Locked deep inside the Navy's underwater fortress of Iron Reef, you have one night before a Buster-class escort arrives to transfer you.",
    chapters: [
      {
        chapterNumber: 1,
        title: "Cellblock Level 4",
        location: "Iron Reef Underwater Fortress",
        sfx: "CLANK!!",
        katakanaSfx: "ガシャン!!",
        witnessLine: "IMPOSSIBLE!! NOBODY BREAKS OUT OF LEVEL 4!!",
        sceneMood: "prison",
        narration:
          "Sea-prism bars hum with cold blue light. Saltwater drips from the iron ceiling as guards march past. Across the corridor, infamous outlaws whisper that nobody has ever escaped, until {name} smiles.",
        dialogue:
          "\"No one's escaped yet? Good. I hate following someone else's footsteps.\"",
        choices: [
          {
            id: "ir-1a",
            label: "Rip the cell door off its rusted hinges",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 40000000,
            outcome:
              "Klaxons scream across all four sub-levels as {name} bends solid Marine steel in bare hands!",
          },
          {
            id: "ir-1b",
            label: "Pick the Sea-Prism cuff lock with a stolen fishbone",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 32000000,
            outcome:
              "Click. {name} slips out silently and locks the patrol warden inside the empty cell instead.",
          },
          {
            id: "ir-1c",
            label: "Cut the master power to free every wrongly jailed prisoner",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 48000000,
            outcome:
              "Two hundred cell doors fly open at once! A full-scale rebellion erupts with {name} at the front!",
          },
        ],
      },
      {
        chapterNumber: 2,
        title: "The Chief Warden's Gauntlet",
        location: "Central Watchtower Bridge",
        sfx: "WHAM!!",
        katakanaSfx: "ドゴォ!!",
        witnessLine: "WARDEN KRAG IS ON THE BRIDGE!! FALL BACK!!",
        sceneMood: "clash",
        narration:
          "Warden Krag blocks the narrow bridge above the whirlpool shaft, flanked by armored Sea-Beast hounds. He slams his halberd into the iron floor and points straight at {name}.",
        dialogue:
          "\"Step aside, Warden. Your fortress is about to lose its spotless record!\"",
        choices: [
          {
            id: "ir-2a",
            label: "Overpower Warden Krag in front of the security Den Den Mushi",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 65000000,
            outcome:
              "Every monitor in the fortress broadcasts {name} knocking out the undefeated Warden in a single clash!",
          },
          {
            id: "ir-2b",
            label: "Shatter the bridge chains and ride the falling steel down",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 52000000,
            outcome:
              "Chaos erupts as the bridge drops cleanly into the dockyard, landing {name} right beside the escape ships.",
          },
          {
            id: "ir-2c",
            label: "Turn the fortress's own sleeping-gas vents onto the guards",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 44000000,
            outcome:
              "The entire guard squad snores peacefully while {name} strolls through the armory.",
          },
        ],
      },
      {
        chapterNumber: 3,
        title: "The Gates of Justice",
        location: "Iron Reef Sea-Lock",
        sfx: "GRIND!!",
        katakanaSfx: "ギギギ!!",
        witnessLine: "THE GATES OF JUSTICE ARE CLOSING!! STOP THAT SHIP!!",
        sceneMood: "storm",
        narration:
          "A captured Marine cruiser sits ready in the sea-lock, but the colossal steel Gates of Justice are slamming shut. Cannon fire rains from the cliffside batteries as {name} takes the helm.",
        dialogue:
          "\"Full speed ahead! Either those gates open, or we make our own doorway!\"",
        choices: [
          {
            id: "ir-3a",
            label: "Blast the gate control tower with the stolen ship's main cannon",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 75000000,
            bountyMultiplier: 1.25,
            outcome:
              "A direct hit! The Gates of Justice jam wide open, and Marine HQ declares {name} a historic embarrassment to the World Government.",
          },
          {
            id: "ir-3b",
            label: "Launch the ship up a rogue whirlpool wave right over the barrier",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 65000000,
            bountyMultiplier: 1.2,
            outcome:
              "An impossible aerial leap! Even the escaped inmates drop their jaws as {name} clears the sea-wall.",
          },
          {
            id: "ir-3c",
            label: "Broadcast a fake Vice Admiral clearance code on the radio",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 55000000,
            bountyMultiplier: 1.15,
            outcome:
              "The gatekeepers actually salute as {name} sails a stolen Marine warship straight out the front door!",
          },
        ],
      },
      {
        chapterNumber: 4,
        title: "Most Wanted Breakout",
        location: "Calm Belt Border",
        sfx: "DON!!",
        katakanaSfx: "ドン!!",
        witnessLine: "MARINE HQ IS FURIOUS!! PRINT THE POSTER NOW!!",
        sceneMood: "escape",
        narration:
          "Iron Reef shrinks into the storm behind you. Emergency dispatches flash across Marine Headquarters: the first breakout in fifty years, masterminded by {name}.",
        dialogue:
          "\"Keep the cell warm for someone else. The Grand Line belongs to the free!\"",
        choices: [
          {
            id: "ir-4a",
            label: "Claim full credit over an open Marine radio frequency",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 45000000,
            outcome:
              "Fleet Command slams the desk in fury, and {name}'s bounty skyrockets overnight!",
          },
          {
            id: "ir-4b",
            label: "Recruit the bravest escaped rookies into your new crew",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 38000000,
            outcome:
              "A notorious new pirate fleet is born under {name}'s banner!",
          },
          {
            id: "ir-4c",
            label: "Scuttle the Marine ship and vanish into the fog",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 30000000,
            outcome:
              "The Navy can't even track where {name} went, making the bounty even more urgent.",
          },
        ],
      },
    ],
  },
  {
    id: "devil-fruit-auction",
    title: "The Forbidden Fruit Auction",
    subtitle: "Volume IV • New World",
    sea: "New World",
    tone: "High-Stakes Heist",
    startingBounty: 100000000,
    coverSfx: "ZAP!!",
    coverImage: "/manga/devil-fruit.jpg",
    accent: "#9b5de5",
    synopsis:
      "Inside a neon-lit New World auction house, a legendary Mythical Devil Fruit goes up for bid, guarded by an Emperor's brokers and a Marine Admiral in disguise.",
    chapters: [
      {
        chapterNumber: 1,
        title: "The Velvet Auction Hall",
        location: "Gilded Archipelago, Ballroom",
        sfx: "GASP!!",
        katakanaSfx: "ザワッ!!",
        witnessLine: "WAIT A SECOND... IS THAT A MARINE ADMIRAL IN ROW ONE?!",
        sceneMood: "auction",
        narration:
          "Chandeliers blaze above masked underworld kings and royal nobles. On the velvet pedestal sits a swirling crimson-and-gold Devil Fruit. In the front row, {name} notices a Marine Admiral's cloak hidden beneath a trench coat.",
        dialogue:
          "\"An underworld auction AND a Marine Admiral? Tonight's bounty is going to be legendary.\"",
        choices: [
          {
            id: "df-1a",
            label: "Walk straight onto the stage and outbid everyone with zero berries",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 70000000,
            outcome:
              "The auctioneer faints as {name} grabs the microphone and declares the fruit already claimed!",
          },
          {
            id: "df-1b",
            label: "Swap the Devil Fruit with a painted melon during a blackout",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 60000000,
            outcome:
              "Lights flicker back on to reveal a grinning face carved on a melon while {name} pockets the real prize!",
          },
          {
            id: "df-1c",
            label: "Expose the noble's illegal smuggling ledger to the press",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 65000000,
            outcome:
              "Scandal erupts! Reporters swarm the stage while the noble demands {name}'s head on a poster.",
          },
        ],
      },
      {
        chapterNumber: 2,
        title: "Clash of Conquerors",
        location: "Shattered Glass Mezzanine",
        sfx: "KRAKOOM!!",
        katakanaSfx: "バァン!!",
        witnessLine: "THE CHANDELIERS ARE SHATTERING!! GET DOWN!!",
        sceneMood: "clash",
        narration:
          "The Admiral throws off his disguise. Pressure ripples through the hall as chandeliers shatter! Underworld brokers dive for cover while the Admiral steps directly into {name}'s path.",
        dialogue:
          "\"You came all the way to the New World to stop me? Show me what an Admiral's got!\"",
        choices: [
          {
            id: "df-2a",
            label: "Meet the Admiral's strike head-on with Haki-infused fury",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 110000000,
            outcome:
              "Black lightning splits the ceiling! Standing toe-to-toe with a Marine Admiral makes {name} an instant New World superstar.",
          },
          {
            id: "df-2b",
            label: "Take a bite of the Mythical Devil Fruit right in front of him",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 130000000,
            outcome:
              "Awakened energy erupts across the ballroom! Nobody, not even the Admiral, expected {name} to eat a billion-berry prize on the spot!",
          },
          {
            id: "df-2c",
            label: "Pit the Emperor's brokers against the Marines and slip away",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 85000000,
            outcome:
              "Both factions collide in a three-way brawl while {name} calmly walks out the VIP terrace.",
          },
        ],
      },
      {
        chapterNumber: 3,
        title: "Flight Over the Burning Pier",
        location: "Archipelago Skybridge",
        sfx: "WHOOSH!!",
        katakanaSfx: "ゴォォ!!",
        witnessLine: "THREE WARSHIPS!! THERE'S NO WAY OUT OF THE HARBOR!!",
        sceneMood: "storm",
        narration:
          "Searchlights sweep the night sky as Buster-ready cruisers surround the island. The skybridge crumbles behind every footstep as {name} sprints for the waiting pirate ship.",
        dialogue:
          "\"Not even a full New World blockade can box us in!\"",
        choices: [
          {
            id: "df-3a",
            label: "Split the lead warship's mast on your way off the bridge",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 120000000,
            bountyMultiplier: 1.25,
            outcome:
              "A jaw-dropping display of power! Marine strategists immediately classify {name} as an Emperor-level rising threat.",
          },
          {
            id: "df-3b",
            label: "Hijack the noble's golden airship to escape above the cannons",
            tag: "CHAOS",
            trait: "chaos",
            bountyDelta: 100000000,
            bountyMultiplier: 1.2,
            outcome:
              "Fireworks trail behind the stolen golden airship as {name} waves down at the stunned fleet!",
          },
          {
            id: "df-3c",
            label: "Shield the fleeing islanders from stray cannonfire as you leave",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 90000000,
            bountyMultiplier: 1.15,
            outcome:
              "The islanders cheer {name} as a hero, which scares the World Government even more than a villain.",
          },
        ],
      },
      {
        chapterNumber: 4,
        title: "New World Shockwave",
        location: "Starlit New World Waters",
        sfx: "DON!!",
        katakanaSfx: "ドン!!",
        witnessLine: "MARINE HQ IS FURIOUS!! PRINT THE POSTER NOW!!",
        sceneMood: "escape",
        narration:
          "Dawn breaks over the New World. Printing presses at Marine HQ run red-hot as the Five Elders approve an emergency bounty update for one unmistakable pirate: {name}.",
        dialogue:
          "\"Let the whole New World see the number. We're aiming straight for the top!\"",
        choices: [
          {
            id: "df-4a",
            label: "Raise your flag and declare war on the blockade",
            tag: "INFAMY",
            trait: "infamy",
            bountyDelta: 80000000,
            outcome:
              "The sea itself trembles. {name} is officially one of the most dangerous pirates alive!",
          },
          {
            id: "df-4b",
            label: "Throw a massive victory banquet on deck",
            tag: "HONOR",
            trait: "honor",
            bountyDelta: 60000000,
            outcome:
              "Laughter echoes across the waves while Marine scouts watch nervously through binoculars.",
          },
          {
            id: "df-4c",
            label: "Disappear toward the final island before anyone can follow",
            tag: "CUNNING",
            trait: "cunning",
            bountyDelta: 70000000,
            outcome:
              "Mystery multiplies fear. Marine HQ marks {name} with top-tier priority.",
          },
        ],
      },
    ],
  },
];

const EPITHETS = {
  chaos: [
    "Wild Tempest",
    "Harbor Wrecker",
    "Unchained Storm",
    "Mad Hurricane",
  ],
  cunning: [
    "Phantom Strategist",
    "Shadow Trickster",
    "Velvet Fox",
    "Ghost of the Grand Line",
  ],
  honor: [
    "Dawn Liberator",
    "Iron-Willed",
    "Free Spirit",
    "Beacon of the Sea",
  ],
  infamy: [
    "World-Shaker",
    "Crimson Menace",
    "Marine Bane",
    "Demon of the Waves",
  ],
};

export function interpolateText(text, pirateName) {
  const safeName = (pirateName || "Rookie").trim() || "Rookie";
  return text.replaceAll("{name}", safeName);
}

export function formatBounty(amount) {
  return Math.max(0, Math.round(amount)).toLocaleString("en-US");
}

export function computeBountyProfile(story, selectedChoices) {
  let bounty = story.startingBounty;
  const traitCounts = { chaos: 0, cunning: 0, honor: 0, infamy: 0 };

  for (const choice of selectedChoices) {
    if (!choice) continue;
    bounty += choice.bountyDelta || 0;
    if (choice.bountyMultiplier) {
      bounty = Math.round(bounty * choice.bountyMultiplier);
    }
    if (choice.trait && traitCounts[choice.trait] !== undefined) {
      traitCounts[choice.trait] += 1;
    }
  }

  // Round to a clean One Piece bounty step (nearest 1,000,000)
  const finalBounty = Math.max(1000000, Math.round(bounty / 1000000) * 1000000);

  // Pick dominant trait
  let dominantTrait = "infamy";
  let highestCount = -1;
  for (const [trait, count] of Object.entries(traitCounts)) {
    if (count > highestCount) {
      highestCount = count;
      dominantTrait = trait;
    }
  }

  const storyIndex = Math.max(
    0,
    STORIES.findIndex((s) => s.id === story.id)
  );
  const epithetPool = EPITHETS[dominantTrait] || EPITHETS.infamy;
  const epithet = epithetPool[storyIndex % epithetPool.length];

  let status = "DEAD OR ALIVE";
  if (dominantTrait === "cunning" && finalBounty < 250000000) {
    status = "ONLY ALIVE";
  }

  const threatRank =
    finalBounty >= 400000000
      ? "EMPEROR-CLASS RISING THREAT"
      : finalBounty >= 150000000
        ? "SUPER ROOKIE"
        : finalBounty >= 60000000
          ? "GRAND LINE NOTORIOUS"
          : "EAST BLUE WANTED";

  return {
    finalBounty,
    epithet,
    status,
    dominantTrait,
    threatRank,
  };
}
