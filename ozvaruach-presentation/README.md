# What AI needs to know — HiBob BT Platform

A static, interactive presentation. No build step, package installation, backend, or ChatGPT login is required.

## Preview

Open `index.html` in a browser. For a local web preview, run:

```sh
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Upload manually to GitHub Pages

1. Unzip this package.
2. Upload the **contents** of the `static-demo-site` folder to your repository. Keep `index.html`, `deck.css`, `deck.js`, and `assets/` together at the repository root. Include `.nojekyll` if your upload method supports hidden files.
3. Commit the uploaded files.
4. Open repository **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select your branch and **/ (root)** and save.
5. Open the published Pages URL once deployment completes.

Any static web host can serve the same files. Relative asset paths also support hosting under a repository subpath.

## Presentation controls

- Use Back / Next, arrow keys, Page Up / Page Down, or Space to navigate.
- Use Notes for speaker notes and Full screen for presentation mode.
- The team intro has sound controls; browsers may require a click before playing audio.
- Pizza messages, the invoice reveal, and architecture layers remain interactive.
- Slide URLs use hashes, for example `#brain`.
- Browser Print includes all slides.

## External resources

The original Gotham fonts load from `new.hibob.com`. Without internet access, the page uses installed fallback fonts. All images and audio are included locally. The AWS source link opens YouTube and needs internet access.

The package preserves the original demo content and design. It contains no Git credentials or ChatGPT deployment configuration.
