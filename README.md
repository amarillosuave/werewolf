# Werewolf: Night in Moonhollow

A Werewolf (Mafia-style) party game for 4 to 20 players, each on their own phone, with a recorded narrator.

## Play

Site: `https://amarillosuave.github.io/werewolf/`

1. One person enters their name and taps **Host a new game**. Their phone runs the game, so keep the page open.
2. Everyone else opens the invite link, or enters the 4-letter room code.
3. Turn the narrator on for one phone only.
4. In a vote, players can change or cancel their choice, or tap **Don’t vote this round**. Once everyone has decided, there are 5 seconds to fix a mistake.
5. With two or more werewolves, a private pack chat opens on their phones during their turn.
6. Anyone who closes the page can open it again and tap **Rejoin**. The host can tap **Return to the game you're hosting** from the same browser.
7. The host can remove a player who has left, from the list of names.
8. The host can tap **End game** at any point to stop, reveal every role and start again.

Four stories: a cursed village, a haunted ship, a moon base and a snowed-in lodge. **Premium Version** (password, set by the host in the lobby) announces deaths by name for players whose names are recorded. Moonhollow also has **Creature Cabaret**, a campy retelling in rhyme. Roles: Werewolf, Clairvoyant, Guardian Angel, Villager and, with 5 or more players, an optional Cupid. No accounts are needed.

Phones connect directly to the host's phone. The free public PeerJS service introduces them. Some mobile networks block direct connections, so the same Wi-Fi works best.

## The narrator

`voice/` holds one clip per passage in `lines.json`, named by that passage's `id` (`.mp3`, or `.wav`). The narration never says a player's name, so every passage can be recorded. Names and roles appear on screen. A passage with no clip is shown but not spoken.

If you change the story text in `index.html`, the matching lines need new entries in `lines.json` and new clips.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole game |
| `sounds/` | Distant wolf howls, played every 2 minutes while ambience is on (made for this game) |
| `images/` | Backgrounds: `home.jpg` for the home page and Moonhollow, `salty-siren.jpg`, `moon-base.jpg` (ESA/Foster + Partners) and `chateau-frostbite.jpg` for the other stories |
| `fonts/` | Pirata One, SIL Open Font License |
| `story.js` | The narration, in mix-and-match parts for each location |
| `lines.json` | Every narrated passage and its clip name |
| `peerjs.min.js` | [PeerJS](https://peerjs.com) 1.5.4, MIT licence (`peerjs.LICENSE.txt`) |
