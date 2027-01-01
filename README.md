# Polkadot's Rodent Utopia

A browser game about Polkadot, a cat who thinks rodents need a job and an education, not a trap. Knock them dizzy, scoop them up with a net, and chase off the bugs. Between the levels they build a town in the chicken coop. By day you build it, and by night slingshots, bedsprings and garden hoses keep the bugs away from the food.

Play it at https://derchambers.com/pokedot/

The whole story can be played: thirteen levels with a scene after each, Rodent Town, and the ending. It is still being tested and polished. `concepts/` has nine older mock-ups of the town: https://derchambers.com/pokedot/concepts/

It works on a computer or a phone (held sideways for the fights), and saves by itself in the browser. Added to the home screen of a phone, it opens without the browser around it. There is nothing to install or build: open `index.html` in a browser to play from a copy. Run the tests with `node --test test/*.test.mjs`. Every push to `main` runs them and publishes the game.

The voices are computer voices made with [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) and, for the shadow in the crawl space, [Kokoro](https://github.com/hexgrad/kokoro) (both Apache 2.0). A few are copied from recordings that people made for this game.

The rules of the first four levels are in `levels.js`. The later ones have three files each, for example `rules-pond.js`, `look-pond.js` and, for the scene after it, `tale-pond.js`. The earlier scenes are in `story.js` and `between.js`. Rodent Town is `town-rules.js`, `town-look.js`, `town-play.js` and `town-says.js`. Every scene has its own link, such as `scene.html?playdough`.

While the game is unfinished, the front page has a Dev button. It opens `dev.html`, where every level, scene, character, animation and recording can be tried. Everything there has room for notes, typed or spoken (the browser turns speech into text, and may send the sound to Google or Apple for that), and the scripts of the scenes can be changed. Save notes puts it all in a JSON file, together with the commit of the version that was played. Nothing done from there changes a saved game. To hide the button, set `SHOW_DEV` to `false` in `home.js`.
