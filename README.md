# Math Bowl

A football-themed math course for ages 6 to 8 (grades 1, 2 and 3). Kids read short picture lessons, answer questions to drive the ball down the field, win games and collect player cards.

- 3 seasons (one per grade), 12 games, 48 lessons, 3 championship bowls
- Every lesson, question and explanation is read aloud in a recorded natural voice
- Progress is saved in the browser. Use the grown-ups page (people icon) for a backup code to move it to another device.

## Files
- `index.html`: the built app (this is what GitHub Pages serves)
- `voice/`: recordings, one mp3 per lesson, plus `index.json`, which lists where each sentence starts
- `src/`: source. `core.js` (helpers and pictures), `c1.js` `c2.js` `c3.js` (lessons by grade), `bank.js` (the recorded question set), `app.js` (the app), `shell.html` (page and styles)
- `build.py`: rebuilds `index.html`
- `test/run.js`: checks the math in every question. `test/ui.py`: plays a season in a browser.

After editing: `python3 build.py && node test/run.js`

If you change any wording or questions, the recordings need redoing: `test/voice_text.py` lists the sentences, `test/record.py` records them, `test/pack.py` builds `voice/`. Sentences without a recording use the device's own voice.

Voice: [Kokoro](https://github.com/hexgrad/kokoro) (Apache 2.0), voice `af_heart`. Fonts: Graduate and Lexend (SIL Open Font License).
