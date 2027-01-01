# demeps.github.io

My portfolio: <https://demeps.github.io/>. Plain HTML, CSS and JavaScript, with no build step.

Run it locally:

```bash
python3 -m http.server 8000
```

- `index.html`: all the content
- `style.css`: light and dark themes
- `img/story.png`: the illustration, also used in my GitHub profile
- `i18n.js`: the French version; add `?lang=fr` or `?lang=en` to a link to choose the language
- `demo.js`: the scripted approval demo
- `fonts/`: Inter and Space Grotesk, self-hosted (licences alongside)

After changing the CSS or a script, raise the `?v=` numbers in `index.html`, or returning visitors keep the old file for 10 minutes.
