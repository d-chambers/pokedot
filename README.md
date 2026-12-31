# Polkadot's Rodent Utopia

A browser game about Polkadot, a cat who thinks rodents need a job and an education, not a trap. Knock them dizzy, scoop them up with a net, and chase off the bugs. Later they will build a city in the chicken coop.

Play it at https://derchambers.com/pokedot/

It is half finished. The opening, the chicken coop, the crawl space, Grandpa's Shop and Royal's Rabbit House can be played. The city is still being planned, and `concepts/` has nine small mock-ups of it to try: https://derchambers.com/pokedot/concepts/

It works on a computer or a phone (held sideways for the fights), and saves by itself in the browser. Added to the home screen of a phone, it opens without the browser around it. There is nothing to install or build: open `index.html` in a browser to play from a copy. Run the tests with `node --test test/*.test.mjs`. Every push to `main` runs them and publishes the game.

The voices are computer voices made with [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) and, for the shadow in the crawl space, [Kokoro](https://github.com/hexgrad/kokoro) (both Apache 2.0). A few are copied from recordings that people made for this game.

The scenes between the levels are written in `story.js` and drawn by `between.js`. Each one has its own link: `scene.html?playdough`, `scene.html?carpenter` and `scene.html?buck`. The last one is not in the game yet, because its level is not built.

While the game is unfinished, the front page has a Dev button. It opens `dev.html`, where every level, scene, character, animation and recording can be tried. It also lists the levels and scenes that are only planned. Everything there has room for notes, typed or spoken (the browser turns speech into text, and may send the sound to Google or Apple for that), and the scripts of the scenes can be changed. Save notes puts it all in a JSON file, together with the commit of the version that was played. Nothing done from there changes a saved game. To hide the button, set `SHOW_DEV` to `false` in `home.js`.
