/* The narration. Each stage is a list of slots; the game says one option from each slot, in order,
   so the options in a location combine freely. Locations share nothing but the role calls.
   Every option needs recordings in voice/ (see lines.json). PENDING lists passages not recorded yet:
   options that use them stay out of the game. "~" marks an old line used only until its replacements exist. */
const TALES={
 "moon": {
  "welcome": [
   [
    "Welcome to the village of Moonhollow, a quiet settlement huddled beneath dark and ancient pines. By day the townsfolk till their fields and trade their gossip. By night they bolt their doors and pray.",
    "The mist rolls down from the hills and settles over Moonhollow like a burial shroud. Lanterns burn in every window, yet no light can warm the dread in the hearts of the villagers.",
    "This is Moonhollow, where the road ends and the forest begins. Strangers do not stay here, and lately, neither do the living."
   ],
   [
    "For something has crept into the hollow wearing a familiar face, and when the moon rises full, it hungers… Gather close, and learn who among you can be trusted.",
    "A beast stalks these streets, and it does not stalk alone. Come closer, and hear how the nightmare begins.",
    "Three graves were dug this month, and something has opened them all. Sit close to the fire, and trust no one beside you."
   ]
  ],
  "reveal": [
   [
    "The sun sinks low and the village holds its breath. In the stillness of your own thoughts, a secret stirs.",
    "The candle beside you flickers, though there is no draught. Something in your blood already knows the truth.",
    "A dog whimpers somewhere in the lane, then falls silent. There is one thing you have never told your neighbors."
   ],
   [
    "Look now at your device, and learn who you truly are. Speak of it to no one, for in Moonhollow a careless word can be a death sentence.",
    "Look at your device, and see what you really are. Guard it well, for in this village secrets get people buried."
   ]
  ],
  "cupid": [
   [
    "Before the night truly begins, an older power stirs. Everyone, keep your eyes closed. Cupid, awaken. Choose two souls whose fates will be bound by an arrow forged of fire and sorrow.",
    "Everyone, keep your eyes closed. A warm wind blows where no wind should be. Cupid, awaken, and bind two hearts that may not thank you for it."
   ]
  ],
  "open": [
   [
    "Everyone, open your eyes. Look now at your device."
   ]
  ],
  "lovers": [
   [
    "Lovers, look at your phones to see who holds your heart. If one of you falls, the other will not survive the grief."
   ]
  ],
  "wolves": [
   [
    "Darkness descends over Moonhollow. Only a few flickering torches weakly fight the growing shadows, and the villagers retreat behind barred doors, burying themselves in blankets and prayer.",
    "The last light bleeds from the sky and the forest begins to breathe. Shutters rattle in a rising wind, and somewhere in the dark a long howl climbs toward the moon.",
    "The moon climbs over the pines, swollen and yellow. One by one the cottage windows go black.",
    "Rain begins to fall on the thatch, soft as footsteps. No one in Moonhollow dares to look outside."
   ],
   [
    "Everyone, close your eyes. Beyond the village walls, a terrible transformation is taking place. Bones crack and lengthen, fur splits the skin, and tortured souls are driven by a manic hunger.",
    "Everyone, close your eyes. In the old churchyard, something sheds its human skin and stretches in the dark.",
    "Everyone, close your eyes. Down by the river, a man falls to his knees, and a beast gets up."
   ],
   [
    "Werewolves, awaken, and hunt. Point silently to the villager whose blood you crave.",
    "Werewolves, awaken. The village sleeps, and its doors are thin. Choose the one you will tear from their bed."
   ]
  ],
  "seer": [
   [
    "The wolves slink back into the shadows, their bellies not yet full. Clairvoyant, awaken.",
    "The howling fades into the trees. Clairvoyant, open your eyes. Your vision swims with smoke and blood, and a thousand faces drift past.",
    "The last growl dies away behind the mill. Clairvoyant, awaken, and light your single candle."
   ],
   [
    "The spirits whisper through the dark, and one name burns in your mind. Point to the soul you believe harbors the beast, and the spirits will answer.",
    "The cards turn over by themselves upon the table. Point to the one you suspect, and the next card will not lie.",
    "Shapes rise in the black water of your bowl. Point to one of your neighbors, and see what lives beneath the skin."
   ]
  ],
  "doc": [
   [
    "The visions fade and the night grows heavy. Guardian Angel, awaken. Unseen, you drift above the sleeping village on pale wings.",
    "A hush falls over the rooftops. Guardian Angel, spread your wings. Somewhere below, a victim lies sleeping, unknowing.",
    "The candles burn low and the spirits fall silent. Guardian Angel, awaken, and descend through the chimney smoke."
   ],
   [
    "Choose the one soul you will shield from the claws of the dark tonight.",
    "Choose who you will guard until dawn.",
    "Every sleeper is a flickering flame, and the wind is rising. Choose the one you will not let go out."
   ]
  ],
  "dead": [
   [
    "Dawn crawls over Moonhollow, and with it comes a scream from the lane by the mill. One of you did not survive the night. A cottage door hangs in splinters, and a trail of crimson drags across the floor and out into the yard. There, half buried in the trampled mud, lies what the beast has left, eyes still wide with terror.",
    "A bell tolls in the grey morning, slow and mournful. In the barn behind the old tavern the villagers find one of their own, or rather what the beast has left. Fresh blood drips from the rafters and the straw is soaked black. A hand lies near the door, fingers curled as though still clawing for escape.",
    "The rooster never crows this morning, for it lies headless on a silent doorstep. Inside, the room is a ruin: the table splintered, the hearth overturned, blood smeared in long red streaks down the walls. Beneath the stairs they find the body, jaw wrenched open and chest hollowed out.",
    "The miller finds the first drop of blood on the well. The trail leads to a garden gate, and what lies behind it no longer has a face.",
    "The baker’s oven is cold this morning. He followed the smell to the stables, and there he found one of you, scattered among the hay."
   ],
   [
    "This was the work of a monster, and it walks among you still.",
    "The village will dig a grave today. Whatever did this took its time, and it enjoyed it.",
    "The stench of wet fur still hangs in the air. The wolves have tasted blood, and they will want more.",
    "Cover the body, and count yourselves again. One of these mourners did this with their own teeth."
   ]
  ],
  "heart": [
   [
    "One heart, bound by the arrow of love, sees the broken body of another and falls to its knees. A single shuddering breath, a whimper, and the light goes out. Grief has killed what the claws could not.",
    "The loss is too terrible to bear. A lover staggers, and collapses beside their beloved, their heart stopped cold. Taken by sorrow. Some wounds do not bleed."
   ]
  ],
  "spared": [
   [
    "The first grey light of dawn creeps over the rooftops, and for once no scream rises.",
    "Dawn breaks over the hollow, and the villagers emerge one by one, pale and trembling, counting each other like frightened children.",
    "The church bell rings for morning, and for once it does not ring for the dead."
   ],
   [
    "Deep gouges mar a doorframe at the edge of the village, and wet paw prints circle a cottage before vanishing into the trees. Something turned the beast away in the night. Moonhollow lives, but for how long?",
    "Every face is accounted for. Yet claw marks score the wall of a house, and the earth beneath its window is churned as if by a fierce struggle with an unseen hand. Tonight’s hunt has failed. The monsters will not forget.",
    "A tuft of grey fur hangs on a broken fence, and the blood beneath it is not human. Someone was watched over last night."
   ]
  ],
  "beats": [
   [
    "Crows gather on the rooftops in strange, silent rows, watching.",
    "Someone has painted a crude wolf in blood on the church door, and no one will admit to knowing who.",
    "A thick red moon climbs above the pines, and the very air seems to shiver.",
    "The well water has turned the color of rust, and the bucket came up with teeth marks.",
    "Every dog in the village has run away, all on the same night.",
    "A scarecrow has moved closer to the houses, and no one will say they moved it."
   ]
  ],
  "day": [
   [
    "The villagers gather in the square, eyes darting, hands clenched around pitchforks and prayers. One of the faces in this crowd belongs to a monster. It smiles with the rest, mourns with the rest, and plots in silence.",
    "Whispers spread like fire through the dry thatch of Moonhollow. Neighbors who shared bread yesterday now measure each other with cold suspicion.",
    "The market stalls stand empty, and no one meets another’s gaze. Every door in the village has a fresh iron bolt."
   ],
   [
    "Somewhere among you a murderer lies in plain sight. Make your accusations, and weigh every answer.",
    "Speak now, and speak plainly. In Moonhollow the guilty have always had the kindest smiles.",
    "Ask who was awake. Ask who was washing their hands before sunrise. Then decide who you believe."
   ]
  ],
  "vote": [
   [
    "The torches are lit and the gallows stands waiting in the square. The village can bear no more blood.",
    "The time for words is ended. A rope hangs from the gallows beam, swaying in the cold wind.",
    "The hangman has not worked in years, yet his hands remember the knot. The whole village has come to watch."
   ],
   [
    "Point your finger at the one you believe is a werewolf, and cast your vote.",
    "Choose who will answer for the horrors of the night, and vote."
   ]
  ],
  "hang": [
   [
    "The crowd drags the condemned to the gallows as the church bell tolls. The noose is drawn tight, the trapdoor drops, and the body jerks and twists against the dark sky until at last it hangs still.",
    "With torches roaring and voices raised, the mob hauls its choice up onto the scaffold. They plead, they curse, they weep, but the rope does not listen. A sharp crack, a final shudder, and the pleading is gone.",
    "The condemned climbs the ladder without a word. The drum stops, the ladder falls, and the rope draws straight."
   ],
   [
    "Silence falls over the square. The truth is known now, and it cannot be undone. The villagers shuffle home, and not one of them can say whether justice was done.",
    "The truth is revealed at last. Guilty or innocent, they will never speak again.",
    "The crows are already waiting. Whatever they were in life, the village has made its choice."
   ]
  ],
  "tie": [
   [
    "The square erupts into shouting, accusations flung like stones, and no side will yield.",
    "Hands point in every direction, and old grudges speak louder than reason. The hangman coils his rope and walks away."
   ],
   [
    "The torches gutter as the crowd breaks apart in angry confusion. No one will hang today, and somewhere in the trees the beast is surely laughing.",
    "The gallows stands empty tonight. Something among you is very pleased about it."
   ]
  ],
  "dusk": [
   [
    "The sun bleeds out behind the hills and the long shadows reach for the village once more. Doors are bolted, shutters nailed, children hushed in the dark. Night is coming.",
    "The smoke from the chimneys lies flat, and the birds have stopped singing. Evening takes the village by the throat."
   ],
   [
    "Return to your homes, and pray you wake again.",
    "Go home by the short road, and do not answer if something calls your name."
   ]
  ],
  "winV": [
   [
    "The last of the beasts lies broken in the mud, its human face returning in death. A cold dawn breaks over Moonhollow, and the surviving villagers weep in the ruins of their home. The nightmare is over, and the village will never be the same. The villagers win!",
    "The howling has stopped, and it will not return. Moonhollow buries its dead beneath the pines, and rings the bell for the living. The villagers win!"
   ]
  ],
  "winW": [
   [
    "Silence settles over Moonhollow, deep and final. The doors hang open, the lanterns have gone dark, and the last cries of the living have faded into the trees. The wolves have claimed the village as their own. The werewolves win!",
    "There is no one left to ring the bell. Only red eyes move between the cottages now, and the pines keep the secret. The werewolves win!"
   ]
  ],
  "winL": [
   [
    "Amid the ruin and the silence, two survivors remain, bound by an arrow and by blood. The monsters are gone, the village is dust, but love has outlasted fang and rope alike. The lovers win!"
   ]
  ],
  "alch": [
   [
    "The light of the angel passes over the rooftops and is gone. Alchemist, awaken.",
    "An owl calls twice from the churchyard wall, then thinks better of it. Alchemist, awaken."
   ],
   [
    "Two bottles wait beneath your floorboards, one for mercy and one for murder. Look at your device, and decide if tonight needs either.",
    "Green fire burns low beneath your cauldron. Look at your device, and learn what the night has done before you reach for a bottle."
   ]
  ],
  "poison": [
   [
    "In the lane behind the chapel lies one with no wound at all. Their lips are black, and a small glass bottle rolls against the wall.",
    "One door stays shut this morning. Inside, a neighbor sits upright at the table, stone cold, with a bitter smell rising from the cup."
   ]
  ],
  "hunter": [
   [
    "The dead one was a Hunter, and a Hunter never leaves a debt unpaid. One silver bolt is still waiting in the crossbow. Hunter, name your mark.",
    "Around the Hunter’s neck hangs a wire, and the wire runs to a trap set long ago. Hunter, choose who it closes on."
   ]
  ],
  "shot": [
   [
    "The string snaps, and the bolt crosses the square before anyone can scream. Someone in the crowd looks down at their own chest, and folds.",
    "Iron jaws close somewhere in the crowd. When the screaming stops, there is one more grave to dig."
   ]
  ]
 },
 "pirate": {
  "welcome": [
   [
    "Welcome aboard the Salty Siren, a weathered brig adrift in endless fog, weeks from any port. The food has begun to spoil, the water tastes of rust, and the crew has stopped speaking of home.",
    "The Salty Siren has no captain now, only a locked cabin and a stain beneath the door. The compass has pointed at nothing for nine days."
   ],
   [
    "A stranger’s coat hangs in the galley, still wet, and it is far too large for any man here. Muster on deck, and trust your eyes.",
    "~Something came aboard in the last harbor, something that wears a sailor’s face and hungers for more than rum. Gather on deck, and learn who among you can be trusted.",
    "The ship’s book holds one name that nobody remembers writing. Come up on deck, and look hard at each other."
   ]
  ],
  "reveal": [
   [
    "The fog thickens until the lanterns are hazy ghosts, and the ship groans around you.",
    "Water drips somewhere below, slow as a heartbeat. You have kept something hidden since the day you came aboard."
   ],
   [
    "In the quiet of your own mind, a secret awakens. Look at your device and learn what you truly are. Tell no one, for aboard this ship a whispered word can mean the plank.",
    "Look at your device, and read your true name in the ship’s log. Let no one see your face when you do."
   ]
  ],
  "cupid": [
   [
    "Everyone, keep your eyes closed. Cupid, awaken. Two hearts aboard this ship are about to be tied with the same rope. Choose them.",
    "~Before the night truly begins, an older power stirs aboard the ship. Everyone, keep your eyes closed. Cupid, awaken. Choose two souls whose fates will be bound together by an arrow."
   ]
  ],
  "open": [
   [
    "Everyone, open your eyes. Look at your device, and do not let your face betray you.",
    "~Everyone, open your eyes. Look now at your device."
   ]
  ],
  "lovers": [
   [
    "Lovers, your phones will show whose heart is tied to yours. Cut one rope, and both of you go under.",
    "~Lovers, look at your phones to see who holds your heart. If one of you falls, the other will not long survive the grief."
   ]
  ],
  "wolves": [
   [
    "Night falls over the Salty Siren. The lanterns gutter, the timbers creak like dying men, and the black water slaps against the hull. The weary crew crawl into their hammocks and pull their coats about their ears.",
    "The tide turns black beneath a starless sky. Somewhere aft, a rope begins to swing though the sea is calm.",
    "The watch is changed, and the new watch does not speak. Salt crusts the rails like old bone.",
    "Lightning crawls without thunder along the horizon. The ship rolls, and every hammock rolls with it."
   ],
   [
    "Everyone, close your eyes. Up in the crow’s nest, a lookout grips the rail, and his fingernails sink into the wood.",
    "~Everyone, close your eyes. Below decks, a terrible transformation is taking place, bones twisting, fangs breaking through bleeding gums.",
    "Everyone, close your eyes. Behind the rum barrels, a sailor claws at his own ribs until something else climbs out.",
    "Everyone, close your eyes. In the bilge, among the rats, a pair of hands becomes a pair of paws."
   ],
   [
    "Werewolves, awaken. Silently choose which sailor will not see the sunrise.",
    "Werewolves, awaken. There is nowhere to swim and no one to hear. Choose your meat for the night."
   ]
  ],
  "seer": [
   [
    "The wolves creep back into the dark of the hold, their breath steaming.",
    "The hold falls quiet, except for the sound of something licking its teeth.",
    "Wet footsteps cross the deck above and fade toward the bow. Nobody follows them."
   ],
   [
    "Clairvoyant, awaken. The old sea spirits murmur in the rigging, and a name rises from the deep.",
    "Clairvoyant, awaken. A drowned man’s lantern swings before your eyes, and its light falls on one face after another."
   ],
   [
    "Point to the sailor you believe is a werewolf, and the sea will tell you the truth.",
    "Point to the one you doubt, and the tide will drag their secret up."
   ]
  ],
  "doc": [
   [
    "The vision drifts away like smoke on the wind. Guardian Angel, awaken.",
    "The sea spirits sink back into the deep. Guardian Angel, awaken, and settle on the highest mast."
   ],
   [
    "Unseen, you hover over the sleeping crew on pale wings, your light dim in the fog.",
    "Below you the hammocks sway like cradles, and death is counting them."
   ],
   [
    "Choose the hammock you will stand beside until the dark is over.",
    "~Choose the sailor you will shield from the claws tonight.",
    "Choose one sailor, and fold your wings around them until sunrise."
   ]
  ],
  "dead": [
   [
    "Dawn drags itself over the horizon in grey and sickly light, and a cry rings out from below decks. Someone has died, and not by storm or sickness. The hatch to the crew quarters lies torn from its hinges, and the planks are slick with blood. In a heap beside the overturned table lie the broken remains of a sailor, ribs cracked open and the face unrecognizable.",
    "A gull screams over the mast as the morning watch looks up and freezes. Something hangs in the rigging, and it used to be one of the crew. Blood drips from the ropes like rain, and hardened sailors vomit over the rail.",
    "The ship’s bell rings out in the pale dawn, tolling for the dead. In the galley a body lies sprawled across the butcher’s table, the walls and ceiling spattered with blood. The throat is a gaping ruin and one arm has been gnawed to the bone. The cold stench of wet fur lingers in the air.",
    "The nets are heavy when they are hauled in at dawn. There are no fish in them, only what is left of a shipmate.",
    "The helm is turning by itself this morning. The hand that held it is still there, but the rest has been dragged away."
   ],
   [
    "No wave or reef did this. A werewolf walks the decks of the Salty Siren.",
    "The thing that did this climbed, it dragged, and it dined, and it is still aboard.",
    "The wolves do not fear the sea, and the sea offers no escape.",
    "Stitch the sailcloth shut, and say the words quickly. The killer is standing among the mourners."
   ]
  ],
  "heart": [
   [
    "A sailor looks once at their beloved, lays a hand on their own chest, and simply stops. No surgeon could have mended it.",
    "Two hearts were lashed together, and one has gone down. The other follows before the wave has passed.",
    "~One heart, bound by the arrow of love, sees the broken body of another and falls to its knees. A single shuddering breath, a whimper, and the light goes out. Grief has killed what the claws could not.",
    "~The loss is too terrible to bear. A lover staggers, and collapses beside their beloved, their heart stopped cold. Taken by sorrow. Some wounds do not bleed."
   ]
  ],
  "spared": [
   [
    "Grey dawn creeps over the fog-bound deck, and the crew stagger up from below one by one, counting each other with trembling lips.",
    "The cook beats his pot for breakfast, and to his own surprise, every bowl is claimed."
   ],
   [
    "Every sailor lives. Yet the hatch is scarred with claw marks, and a trail of wet prints leads across the planks to the rail. Something spared the crew tonight, or something shielded them. The hunt is not ended.",
    "A broken claw is buried deep in the mainmast, as though something was struck down in the middle of a leap."
   ]
  ],
  "beats": [
   [
    "Out in the fog a ghostly bell tolls, though there is no other ship for miles.",
    "The ship’s cat has vanished, and a trail of bloody paw prints leads down into the hold.",
    "A violent storm tears at the sails, and in every flash of lightning the crew’s faces look less like men’s.",
    "Every mirror aboard has been smashed, and nobody will say who was afraid to look.",
    "A message in a bottle bumps against the hull. The paper inside says only, do not let it ashore.",
    "The ship’s rats have begun leaving by the anchor rope, straight into the open sea."
   ]
  ],
  "day": [
   [
    "The crew gathers on the deck beneath the dripping sails, wary eyes sliding from face to face.",
    "No one has touched the rum today, and that frightens the old hands most of all. Knives are worn outside the belt."
   ],
   [
    "One of these hard, weathered sailors is a monster. Speak your suspicions, and listen closely, for a liar’s voice always cracks at last.",
    "Someone here did not sleep in their own hammock. Name them, before the fog hides the evidence."
   ]
  ],
  "vote": [
   [
    "The gloom deepens and the plank juts out over the black water, waiting.",
    "The bosun lays the plank across the rail and tests it with his boot. It holds."
   ],
   [
    "The sea demands an answer, and so does the crew. Cast your vote, and send one soul over the side.",
    "Drop your marker in the hat, and drop it honestly. Vote for the sailor you want off this ship.",
    "~The crew can bear no more bloodshed. Point to the one you believe is a werewolf, and cast your vote."
   ]
  ],
  "hang": [
   [
    "The crew drag the accused to the end of the plank with the cold sea roaring below. A cutlass point prods them forward, and then they are gone: a splash, a scream cut short, a swirl of foam.",
    "With a rope about their wrists and a prayer on their lips, the accused is marched out upon the plank. Silence falls over the deck as the ship rocks. A shove, a plunge, and the black water swallows them whole.",
    "The accused spits at the rail and walks out alone. Three steps, then four, and then there is only water."
   ],
   [
    "The waves close over them, and the ship sails on, carrying its doubts.",
    "Bubbles rise and burst, and the sea keeps its secrets.",
    "The gulls circle once and lose interest. Nobody aboard feels any safer."
   ]
  ],
  "tie": [
   [
    "The crew shouts itself hoarse, no two voices agreeing. Cutlasses are drawn and sheathed and drawn again, but no one will walk the plank today.",
    "Half the crew blames the other half, and the plank stays dry. A fist lands, a tooth flies, and nothing is settled."
   ],
   [
    "The fog rolls over the deck like a smothering hand.",
    "Beneath the deck, something scratches out a slow and patient laugh."
   ]
  ],
  "dusk": [
   [
    "The sun sinks into the sea like a dying ember, and the fog thickens around the ship. Hatches are barred, lanterns turned low, and the crew retreat to their bunks with knives beneath their pillows.",
    "The last red light slides off the sails, and the cold comes up from below. No one offers to take the first watch."
   ],
   [
    "Sleep lightly, sailors. The dark has sharper teeth than any shark.",
    "Lash your door shut, and pray the knots hold until the morning bell.",
    "~Night is coming. Pray the morning finds you breathing."
   ]
  ],
  "winV": [
   [
    "The crew throws the last of the fur into the sea and scrubs the deck until noon. For the first time in weeks, somebody sings. The villagers win!",
    "~The last werewolf lies dead upon the deck, its human face returning in death. A cold wind tears the fog away, and ahead, at last, a thin line of land appears. The Salty Siren is free. The villagers win!",
    "The last beast goes over the rail with the anchor chain around its neck. The wind returns, and the Siren sails for home. The villagers win!"
   ]
  ],
  "winW": [
   [
    "The last cry fades beneath the black water, and silence takes the ship. The wheel turns by itself, the sails hang torn, and a long howl rolls out across the empty sea. The Salty Siren now belongs to the wolves. The werewolves win!",
    "The ship drifts on with her sails full and her hammocks empty. In the next harbor, hungry sailors will ask for work. The werewolves win!"
   ]
  ],
  "winL": [
   [
    "Two lovers stand alone at the wheel. The sea is wide, and nobody is left to follow. The lovers win!",
    "~Amid the ruin and the silence, two survivors remain, bound by an arrow and by blood. The monsters are gone, the village is dust, but love has outlasted fang and rope alike. The lovers win!"
   ]
  ],
  "alch": [
   [
    "The halo on the mast gutters out, and the stars do not replace it. Alchemist, awaken.",
    "The ship’s lamp swings twice with no hand to move it. Alchemist, awaken."
   ],
   [
    "In your sea chest, wrapped in wool, are two vials. One pulls a soul back from the deep, and one sends it there. Look at your device, and choose with care.",
    "The surgeon’s cabinet is open, and only you know which bottles are labeled falsely. Look at your device, and see who needs a doctor."
   ]
  ],
  "poison": [
   [
    "One hammock is still swinging, though the sailor in it is not. There is froth on their lips, and the rum beside them smells of almonds.",
    "A sailor is found at the mess table with a spoon in hand and eyes like glass. Even the rats have left the stew alone."
   ]
  ],
  "hunter": [
   [
    "The dead sailor was a Hunter, and their harpoon is still tied to its line. One pull will set it flying. Hunter, choose who it finds.",
    "In the Hunter’s cold hand is a flintlock, and the hammer is already back. Hunter, pick your target."
   ]
  ],
  "shot": [
   [
    "The harpoon sings across the deck and pins one more soul to the mast.",
    "The pistol cracks, the gulls scatter, and another sailor drops to the planks with a look of great surprise."
   ]
  ]
 },
 "space": {
  "welcome": [
   [
    "Welcome to Moon Base Lupus, a lonely outpost hidden in the grey dust of the lunar south pole, a quarter of a million miles from home.",
    "Moon Base Lupus was built for forty people, and most of its doors are now sealed. The Earth hangs above you, bright and much too far away."
   ],
   [
    "The last supply ship has not answered its calls in weeks. The air recyclers wheeze, the corridors flicker, and something slipped aboard in the crates from Earth, something that wears the faces of your crew. Gather now, and learn who you can trust.",
    "A sample container was opened from the inside last night. Assemble the crew, and check every face against its file."
   ]
  ],
  "reveal": [
   [
    "The station lights dim to their night cycle, and the walls hum with a low, uneasy vibration.",
    "A warning light blinks once on your wrist, then goes dark. No one else seems to have noticed."
   ],
   [
    "Your medical file has just been unlocked. Look at your device, and read the line that the doctors tried to hide.",
    "Your scan has come back with an anomaly. Look at your device, alone, and tell no one what it says.",
    "~In the stillness of your own thoughts, a secret stirs. Look at your device and learn who you truly are. Speak of it to no one, for out here a single whisper can be a death sentence."
   ]
  ],
  "cupid": [
   [
    "Everyone, keep your eyes closed. Cupid, awaken. Your arrow needs no gravity. Choose two of the crew to fall for each other.",
    "~Before the night truly begins, an older power stirs within the station. Everyone, keep your eyes closed. Cupid, awaken. Choose two crew members whose fates will be bound together by an arrow."
   ]
  ],
  "open": [
   [
    "Everyone, open your eyes. Check the message on your device, and keep your reaction off the record.",
    "~Everyone, open your eyes. Look now at your device."
   ]
  ],
  "lovers": [
   [
    "Lovers, your screens will show whose pulse is linked to yours. If one line goes flat, so will the other.",
    "~Lovers, look at your devices to see who holds your heart. If one of you falls, the other will not long survive the grief."
   ]
  ],
  "wolves": [
   [
    "The station falls into its night cycle. Emergency lamps cast long red shadows down the empty corridors, and the airlocks hiss softly in the dark. The weary crew seal themselves in their bunks and listen to their own breathing.",
    "The sun drops behind the crater wall, and the temperature falls two hundred degrees.",
    "The main screens power down one by one. In the black glass, every reflection looks a little wrong.",
    "The night alarm sounds, two soft tones and then nothing. Boots hurry down the corridor, and a lock turns."
   ],
   [
    "Everyone, close your eyes. Down in the reactor hall, a technician’s shadow stands up on its own, and it has a tail.",
    "~Everyone, close your eyes. Somewhere in the lower decks, a terrible transformation is taking place, bones snapping, claws tearing through glove and sleeve.",
    "Everyone, close your eyes. In the quarantine ward, a heartbeat on the monitor doubles, then doubles again.",
    "Everyone, close your eyes. Inside an empty pressure suit, something begins to grow until the seams split."
   ],
   [
    "Werewolves, awaken. Silently choose which crew member will not see the morning cycle.",
    "Werewolves, awaken. The cameras are blind and the doors are yours. Choose who will not answer the next roll call."
   ]
  ],
  "seer": [
   [
    "~The wolves slink back into the maintenance shafts, their eyes glowing in the dark.",
    "The motion sensors fall still, all except one.",
    "A vent cover clicks back into place. The corridor is empty again, or nearly."
   ],
   [
    "Clairvoyant, awaken. Static crawls across every screen, and a faint voice murmurs from the void.",
    "Clairvoyant, awaken. The signal from deep space has a voice tonight, and it is reading out the names of the crew."
   ],
   [
    "Point to a name on the crew list, and wait for the light beside it to change.",
    "~Point to the crew member you believe is a werewolf, and the dark will answer.",
    "Point to one of them, and the signal will tell you what the blood tests missed."
   ]
  ],
  "doc": [
   [
    "The signal dies, leaving only the hum of the reactors. Guardian Angel, awaken.",
    "The voice breaks up into static. Guardian Angel, awaken, and pass through the bulkheads like moonlight."
   ],
   [
    "The night shift is empty but for you. Choose one crew member, and stand between them and the door.",
    "~Unseen, you drift through the sleeping station like a pale light. Choose the one soul you will shield from the claws tonight.",
    "Every bunk shows a small green light, and one is about to turn red. Choose whose light you will keep burning."
   ]
  ],
  "dead": [
   [
    "~The morning cycle begins with an alarm, shrill and endless. Someone has died, and not from any malfunction. The door to the crew quarters has been ripped from its rails, and the floor is slick with blood that smears across the bulkheads in long, frantic streaks. In the corner, folded against the wall, lies what is left of a friend, the face frozen in a scream.",
    "An airlock cycles open at dawn, and the crew finds a body sprawled against the inner door, the suit torn open, the helmet cracked and filled with blood.",
    "A scream echoes through the hydroponics bay as the morning shift arrives. The plants are trampled and the water tanks are stained pink. Among the ruined greenery lie the remains of one of the crew, a trail of blood leading into the dark of the vents.",
    "The water from the showers runs red this morning. The engineers follow the pipe, and find one of your own folded inside the tank.",
    "One bunk does not answer the wake-up call, and there is blood on the ceiling above it. The door log shows it was opened at three, by hand."
   ],
   [
    "No machine and no accident did this. A werewolf is loose on Moon Base Lupus.",
    "Red droplets drift in the cold air from the vents. Something with claws, and teeth, and terrible patience hunts these corridors.",
    "The thing in the station walls has fed. It is hungry still, and it is close.",
    "Seal the body in the cold store, and check your own hands. The infection wears a uniform here."
   ]
  ],
  "heart": [
   [
    "Two heart monitors were beating in time. One has stopped, and with no fault in the wiring, the other stops too.",
    "They kneel beside the one they loved, and their own pulse slows to nothing. No alarm sounds for grief.",
    "~One heart, bound by the arrow of love, sees the broken body of another and falls to its knees. A single shuddering breath, a whimper, and the light goes out. Grief has killed what the claws could not.",
    "~The loss is too terrible to bear. A lover staggers, and collapses beside their beloved, their heart stopped cold. Taken by sorrow. Some wounds do not bleed."
   ]
  ],
  "spared": [
   [
    "The morning cycle begins, and the crew gather in the mess hall, pale and silent, counting each other twice.",
    "The wake-up tone plays through the corridors, and one after another, every voice on the crew answers it."
   ],
   [
    "A steel door has been bent inward, and the claws that bent it were stopped an arm’s length from a bunk.",
    "The life signs are all present, every one. Something left in a hurry through the vents, and it left bleeding.",
    "~Every face is accounted for. Yet the corridor doors are scarred by deep gouges, and long claw marks score the glass of the observation deck. Something prowled the station last night, and something stopped it. The hunt is not over."
   ]
  ],
  "beats": [
   [
    "A burst of static crosses the comms, and for one moment a voice that is not human laughs.",
    "The oxygen readings drop, and every crew member begins to watch the vents.",
    "Something large moves across the surface outside, leaving tracks that look like no machine’s.",
    "The chess computer has started playing against someone, and nobody admits to making the moves.",
    "A single handprint has appeared on the outside of the dome, and it has claws.",
    "The greenhouse plants have all turned to face the sleeping quarters."
   ]
  ],
  "day": [
   [
    "The crew assembles in the command hall beneath flickering lights, eyes narrowed, hands near the emergency tools. One of you is a monster. It breathes your air, shares your rations, and plots in silence.",
    "Someone has wiped the security footage, and wiped it well. The crew stand around the blank screens, not quite touching."
   ],
   [
    "Compare your stories, and check them against the clock. Someone’s night has an hour missing.",
    "Oxygen is limited, and so is patience. Say who you suspect, and say why.",
    "~Speak. Accuse. Defend yourselves. Time is running out."
   ]
  ],
  "vote": [
   [
    "The airlock stands ready, its heavy door open to the endless dark. The crew can bear no more.",
    "The computer asks for a name, and the cursor blinks. It will open the outer door for anyone you choose."
   ],
   [
    "One vote each, logged and final. Choose the crew member you believe is no longer human.",
    "Enter your vote, and stand clear of the inner door. The crew will act on the result at once.",
    "~Point to the one you believe is a werewolf, and cast your vote."
   ]
  ],
  "hang": [
   [
    "The crew drag their choice to the airlock as the warning lights pulse. The inner door seals with a thud, and the outer door opens with a shuddering roar. For a moment hands claw at the glass, then the void takes them, tumbling into the silent grey dust.",
    "Without a word the crew shove the accused into the airlock. The seal hisses, the lights flash red, and the vacuum rips them from the station in a spray of frost and breath.",
    "The accused puts a palm against the inner glass. Someone pulls the lever, and the palm is gone."
   ],
   [
    "The airlock cycles shut, and no one speaks.",
    "Space keeps its own silence, and offers no answers.",
    "The pressure gauge settles back to normal. On the monitor, a small shape goes on turning against the stars."
   ]
  ],
  "tie": [
   [
    "The crew erupts in angry voices, no two fingers pointing the same way.",
    "The count comes back split, and the computer refuses the command. Someone throws a wrench at the screen."
   ],
   [
    "The vote is void. Whatever hides inside these walls has bought itself another night.",
    "~Tempers flare and tools clatter to the floor. No one will be sent into the void today, and somewhere in the walls, something waits patiently.",
    "The airlock stays sealed. Something that should not be breathing breathes a sigh of relief."
   ]
  ],
  "dusk": [
   [
    "The cleaning robots return to their docks, and one of them is late. The corridors empty faster than they did yesterday.",
    "~The station dims into its night cycle and the red lamps wake in the corridors. Doors seal, bolts slam home, and the crew retreat to their bunks, clutching what weapons they can find.",
    "The Earth sets behind the antenna mast, and the last blue light leaves the windows. The heaters begin to fail."
   ],
   [
    "Stay in pairs if you can, and count your partner’s fingers before you turn out the light.",
    "~Night is coming. Pray the morning finds you alive.",
    "Check your locks twice, crew. Whatever is out there already knows the code."
   ]
  ],
  "winV": [
   [
    "The last werewolf lies dead in the corridor, its human face returning at last. The red lights flicker out and the stars shine in through the dome. Far away, a rescue ship answers the long-silent radio. Moon Base Lupus is saved. The villagers win!",
    "The scanners sweep every deck and find nothing but human hearts. Someone laughs, then everyone does, and the lights come up. The villagers win!"
   ]
  ],
  "winW": [
   [
    "Every seat in the command hall is empty, and every chair has been scratched to ribbons. The werewolves win!",
    "~The last cry cuts off, and silence reigns over Moon Base Lupus. The lights fade one by one, the airlocks hang open, and a long howl rolls through the empty corridors. The station now belongs to the pack. The werewolves win!",
    "The beacon still transmits, calm and friendly, asking for a rescue crew. Something sits beside the microphone, waiting. The werewolves win!"
   ]
  ],
  "winL": [
   [
    "One escape pod leaves the silent base with two aboard, hand in hand, and only one of them entirely human. The lovers win!",
    "~Amid the ruin and the silence, two survivors remain, bound by an arrow and by blood. The monsters are gone, the village is dust, but love has outlasted fang and rope alike. The lovers win!"
   ]
  ],
  "alch": [
   [
    "The pale light passes out through the hull and is lost among the stars. Alchemist, awaken.",
    "In the medical lab, a centrifuge winds slowly down. Alchemist, awaken."
   ],
   [
    "Two syringes lie in your tray, one blue and one black. Look at your device, and read the casualty report before you touch either.",
    "Your cabinet opens only to your thumbprint, and it holds one cure and one mistake. Look at your device, and make your decision."
   ]
  ],
  "poison": [
   [
    "A crew member is found strapped in their chair, calm and blue, with a needle mark behind one ear. The sensors list the cause of death as unknown.",
    "The air in one cabin reads as toxic, though only for the person who slept there. They will not be waking for this shift."
   ]
  ],
  "hunter": [
   [
    "The deceased was a Hunter, and their sidearm is still linked to the station’s targeting system. It needs one name. Hunter, give the order.",
    "A light on the Hunter’s belt begins to blink. The drone they programmed has one instruction left to fill. Hunter, transmit your target."
   ]
  ],
  "shot": [
   [
    "There is a flash, a smell of burnt metal, and one more empty uniform on the floor.",
    "The drone turns once, fires once, and returns politely to its charger. Someone in the crew does not get up."
   ]
  ]
 },
 "ski": {
  "welcome": [
   [
    "Welcome to Chateau Frostbite, an old stone lodge clinging to a snow-swept mountainside. A blizzard has buried the road, the telephone lines are dead, and the nearest town is a day’s march through killing cold.",
    "The cable car stopped at noon, halfway up the mountain, and no one is coming to start it. Chateau Frostbite has all of you now."
   ],
   [
    "A set of footprints leads up to the lodge, and halfway along they stop being human. Find a chair by the hearth, and choose your neighbors with care.",
    "~The fire burns low, shadows crowd the great hall, and one of the guests huddled around it is not what they seem. Gather close, and learn who you can trust.",
    "The guest book has one signature more than there are coats on the rack. Come in from the cold, and study your companions."
   ]
  ],
  "reveal": [
   [
    "The wind howls against the shutters, and the old timbers creak beneath the weight of the snow.",
    "Steam curls from your cup, and your reflection in it does not quite match your face."
   ],
   [
    "Look at your device, and learn what the snow has been hiding. Breathe no word of it, for sound carries in these halls.",
    "There is a note beneath your pillow in your own handwriting. Look at your device, and read what you wrote.",
    "~In the stillness of your own mind, a secret stirs. Look at your device and learn who you truly are. Speak of it to no one, for in this lodge a single whisper can be a death sentence."
   ]
  ],
  "cupid": [
   [
    "Everyone, keep your eyes closed. Cupid, awaken. Two guests have been stealing glances across the fire. Choose which two.",
    "~Before the night truly begins, an older power stirs within the lodge. Everyone, keep your eyes closed. Cupid, awaken. Choose two guests whose fates will be bound together by an arrow."
   ]
  ],
  "open": [
   [
    "Everyone, open your eyes. Read the note on your device, and give nothing away.",
    "~Everyone, open your eyes. Look now at your device."
   ]
  ],
  "lovers": [
   [
    "Lovers, your phones will show who keeps you warm. If one of you goes cold, the other will freeze beside them.",
    "~Lovers, look at your phones to see who holds your heart. If one of you falls, the other will not long survive the grief."
   ]
  ],
  "wolves": [
   [
    "Night falls over Chateau Frostbite. The fire dwindles to embers, the windows frost over, and the wind screams through the pines like a dying woman.",
    "The generator coughs twice and dies. Candles are lit, and the shadows they throw have too many legs.",
    "Snow piles against the windows until the lodge is blind. Upstairs, a floorboard creaks beneath a heavy step.",
    "The last log collapses in the grate with a sigh. One by one the guests say goodnight, and none of them mean it."
   ],
   [
    "Everyone, close your eyes. Beneath a frozen balcony, a guest howls at the pain, and then simply howls.",
    "~The guests retreat to their rooms and bar their doors. Everyone, close your eyes. Out in the snow, a terrible transformation is taking place, bones twisting, fur bursting through frozen skin, eyes glowing amber in the dark.",
    "Everyone, close your eyes. In the sauna, through the steam, a guest drops to all fours and does not get up again.",
    "Everyone, close your eyes. Among the ski jackets on the wall, one of them begins to breathe."
   ],
   [
    "Werewolves, awaken. Silently choose which guest will not see the dawn.",
    "Werewolves, awaken. The snow will cover any sound and any stain. Choose the guest you will visit tonight."
   ]
  ],
  "seer": [
   [
    "Paw prints fill slowly with fresh snow outside the kitchen door. Clairvoyant, awaken.",
    "A door clicks shut at the end of the east wing. Clairvoyant, awaken, and breathe upon the glass.",
    "~The wolves slip back into the storm, their breath steaming. Clairvoyant, awaken."
   ],
   [
    "The frost on the windows forms strange pictures, and a whisper rises from the cold.",
    "The tarot cards on the table are cold as ice, and one of them is facing up."
   ],
   [
    "Point to one of the sleepers upstairs, and the card will turn itself over.",
    "~Point to the guest you believe is a werewolf, and the winter will tell you the truth.",
    "Point to the guest who troubles you, and the frost will spell out the answer."
   ]
  ],
  "doc": [
   [
    "The cold whisper dies in the chimney. Guardian Angel, awaken, and step out of the painting on the landing.",
    "~The visions fade like melting snow. Guardian Angel, awaken. Unseen, you drift through the dark halls on pale wings.",
    "The frost melts from the window, and its pictures run like tears. Guardian Angel, awaken, and walk the halls without a footprint."
   ],
   [
    "A single candle must last until sunrise. Choose the guest you will light it for.",
    "~Choose the guest you will shield from the claws tonight.",
    "One of these doors will be tried before morning. Choose the guest whose door you will hold shut."
   ]
  ],
  "dead": [
   [
    "~Grey dawn seeps across the mountains, and a scream shatters the silence of the lodge. Someone has died, and not by cold or accident. A bedroom door hangs in splinters, and blood is sprayed across the walls and the white sheets in great ragged arcs. In the tangle of the bed lies one of the guests, throat torn out and chest ripped open.",
    "Dawn breaks pale over the mountains, and a trail of blood leads from the lodge across the snow. At its end, half buried in a crimson drift, the guests find one of their own. A scattering of bones, a shred of coat, one gloved hand still clutching at the white.",
    "The grandfather clock strikes dawn, and a guest stumbles into the great hall, white-faced and shaking. The guests find one of their own, opened from throat to belly, the stone floor swimming in blood.",
    "The breakfast gong is rung, and one chair stays empty. They find the missing guest in the ski room, hung neatly among the jackets.",
    "The bath on the second floor has overflowed, and it is running down the stairs in pink."
   ],
   [
    "No wild animal did this. A werewolf walks the halls of Chateau Frostbite.",
    "The snow has already begun to cover the scene, but nothing will cover the truth. The beast is among you, and the road is closed.",
    "The beast fed well tonight, and it is in no hurry to leave.",
    "Draw a sheet over it and lock the door. The one who did this will be pouring the coffee."
   ]
  ],
  "heart": [
   [
    "A guest reaches for a hand that has already gone cold, and the chill runs all the way to their own heart.",
    "The second heart breaks with a sound like ice giving way on a lake. No one could have reached them in time.",
    "~One heart, bound by the arrow of love, sees the broken body of another and falls to its knees. A single shuddering breath, a whimper, and the light goes out. Grief has killed what the claws could not.",
    "~The loss is too terrible to bear. A lover staggers, and collapses beside their beloved, their heart stopped cold. Taken by sorrow. Some wounds do not bleed."
   ]
  ],
  "spared": [
   [
    "The shutters are thrown open on a white and silent morning, and every guest comes down to breakfast.",
    "The cook counts the plates, and counts the guests, and this time the numbers agree.",
    "~Dawn breaks pale over the mountains, and the guests emerge from their rooms one by one, white-lipped and trembling, counting each other like frightened children."
   ],
   [
    "The cellar door has been clawed almost through, and the bolt is still warm to the touch. Everyone is alive, and nobody can explain it.",
    "~Every guest lives. Yet the great doors are scored with fresh gouges, and a trail of huge, wet prints circles the lodge before vanishing into the storm. Something turned the beast away tonight. The nightmare is not over.",
    "There is a wolf-shaped hole in the snow below a balcony, as though something had been thrown from it."
   ]
  ],
  "beats": [
   [
    "A fresh wall of snow slides across the mountain road, burying the only way out.",
    "Somewhere inside the walls, something scratches, patiently, all through the long night.",
    "The grandfather clock stops at midnight, and no one will touch it.",
    "The portraits on the staircase have all been turned to face the wall.",
    "A snowman has appeared on the terrace, wearing a scarf that nobody will claim.",
    "The piano in the music room plays one low note, over and over, with the lid closed."
   ]
  ],
  "day": [
   [
    "The guests gather around the dying fire, eyes darting, voices low and brittle.",
    "The guests have stopped sharing the armchairs, and nobody drinks from a cup they did not pour themselves."
   ],
   [
    "Speak. Accuse. Defend yourselves. The storm will not wait.",
    "Someone’s boots were wet this morning, and it had not snowed indoors. Ask whose they were."
   ]
  ],
  "vote": [
   [
    "The dinner bell is rung, though nobody has any appetite. It is time to settle the bill.",
    "~The wind howls and the fire hisses in the grate. The guests can bear no more blood.",
    "The heavy front door is unbolted, and the storm leans in to listen. There is room outside for one."
   ],
   [
    "Write the name in the frost, and stand by it. Vote for the guest you would put out in the snow.",
    "One guest checks out tonight, whether they have packed or not. Cast your vote.",
    "~Point to the one you believe is a werewolf, and cast your vote."
   ]
  ],
  "hang": [
   [
    "The guests drag their choice out into the howling blizzard, to the edge of the frozen cliff. A hand shoves, and the dark swallows them with a single long scream. A faint crash echoes up from the rocks below.",
    "Without a word the guests force the accused through the doors and into the storm, and bar the door behind them. Fists pound the wood, the pleas rising, then fading, then silent beneath the roar of the wind.",
    "They are given a lantern and no coat. The light goes bobbing down the slope, smaller and smaller, and then it goes out."
   ],
   [
    "The wind carries the sound away, and no one is certain they did the right thing.",
    "By morning the cold will have decided the rest.",
    "The door is bolted again. The guests warm their hands, and nobody will say the name aloud."
   ]
  ],
  "tie": [
   [
    "Accusations ricochet around the great hall, but no side will yield. Chairs overturn and tempers snap.",
    "Everyone has a theory, and no two of them fit. The argument burns out long before the fire does."
   ],
   [
    "~No one will be cast into the storm today, and somewhere in the drifts the beast waits.",
    "The door stays bolted, with the killer on the warm side of it."
   ]
  ],
  "dusk": [
   [
    "The sun drops behind the peaks and the cold deepens. Doors are barred, curtains drawn, and the guests retreat to their rooms with fire pokers under their pillows.",
    "The peaks turn blue, then grey, then vanish altogether. Somewhere below the terrace, the snow begins to squeak."
   ],
   [
    "Take a candle up with you, and do not let it out of your sight.",
    "Put a chair beneath the door handle, and pray it is still there at sunrise.",
    "~Night is coming. Pray the morning finds you breathing."
   ]
  ],
  "winV": [
   [
    "The rescue party finds the front door open and coffee on the stove. The guests who are left walk out into the sunlight without looking back. The villagers win!",
    "~The last werewolf lies dead in the snow, its human face returning in the cold. The blizzard breaks, and a pale sun spills across the white peaks. Far below, the first plow rumbles up the road. Chateau Frostbite is saved. The villagers win!",
    "The last beast shrinks back into a guest, small and still upon the rug. The telephone rings, and someone remembers how to answer. The villagers win!"
   ]
  ],
  "winW": [
   [
    "Nobody is left to feed the fire, and nobody left in the lodge can feel the cold. They run together down the white slope beneath the moon. The werewolves win!",
    "~The last cry is swallowed by the wind, and Chateau Frostbite falls silent. The fire dies, the doors swing open to the storm, and a long howl rolls across the snowy peaks. The lodge belongs to the pack. The werewolves win!",
    "The chimney of Chateau Frostbite smokes again, and the beds are freshly made. New guests are expected on Friday. The werewolves win!"
   ]
  ],
  "winL": [
   [
    "Two lovers dance alone in the great hall, to no music at all. One of them casts the shadow of a wolf. The lovers win!",
    "~Amid the ruin and the silence, two survivors remain, bound by an arrow and by blood. The monsters are gone, the village is dust, but love has outlasted fang and rope alike. The lovers win!"
   ]
  ],
  "alch": [
   [
    "The footsteps no one heard have reached the end of the hall. Alchemist, awaken.",
    "Behind the bar, a row of glasses begins to ring very softly. Alchemist, awaken."
   ],
   [
    "Among the liqueurs are two bottles without labels. One warms the dead, and one chills the living. Look at your device, and decide what to pour.",
    "The kettle in your room has boiled, and the herbs are laid out in two neat piles. Look at your device, and see how the evening has gone."
   ]
  ],
  "poison": [
   [
    "A guest is found in the reading chair with a book in their lap and frost on their lips. The cocoa beside them has not been finished.",
    "Room nine does not answer. The guest inside is tucked in neatly, with a peppermint on the pillow and no pulse at all."
   ]
  ],
  "hunter": [
   [
    "The dead guest was a Hunter, and the rifle over the mantelpiece was never just for show. Hunter, choose who it is pointing at.",
    "The Hunter left a loaded flare gun in the umbrella stand, and a very clear set of instructions. Hunter, name the guest."
   ]
  ],
  "shot": [
   [
    "The shot rings off every peak in the valley. When the echo fades, the great hall is one guest quieter.",
    "A red light blooms inside the lodge, and then there is smoke, and then there is one coat too many on the rack."
   ]
  ]
 }
};
const PENDING=new Set(["13da0a0", "15c61e04", "1a9213c9", "21c67d82", "2be8597b", "2c66d7ef", "385b8b40", "39f60941", "3ee0137", "4488b2db", "44997fbc", "4d0e27aa", "4d724122", "4e390ca3", "4fa0208a", "4fb5bf48", "52749800", "5de435d9", "62a6ec20", "64be15fc", "73a466e8", "77ac4855", "7b9e28fd", "7d52e939", "7f03f007", "7f414115", "84f1b11c", "8bdf94b0", "90b36fdb", "9c2da52e", "9c9bfdfd", "9eb7a251", "9fa80e00", "a55d359c", "a968c1db", "b6b37d26", "b8aa81bc", "b95c6d5a", "ba28b308", "bc00fde3", "bc4b80fe", "bde28232", "c0b5ba96", "c42235a9", "cae76c88", "cb54d1da", "d86adfec", "d930fd90", "db231d48", "e3754850", "ee28600", "effaeb42", "f6c52bb", "fbb2fbf0", "fbbfada4", "fc332992", "fc5b6c98", "fc7a4cd9"]);
