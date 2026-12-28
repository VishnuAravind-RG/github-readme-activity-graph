# Build activity graph Markdown locally

This fork adds a local Markdown action to the [original activity graph project](https://github.com/Ashutosh00710/github-readme-activity-graph). The graph service and theme credits remain upstream. The changes here affect the static builder only.

1. Open `index.html` alongside `script.js` and `styles.css` in a modern browser.
2. Select **GitHub** or another theme, then enter `octocat` as the example username.
3. Choose **Markdown only**. The generated text should include `username=octocat` and an image description naming that account. No contribution request is made by this action.
4. Choose **Copy Markdown**. When the browser blocks clipboard access, use Ctrl+C or Command+C on the selected text.

**Build Graph** requests contribution data from the external service. Pressing Enter in the username field also submits for preview. Editing the username cancels a pending request and clears the previous result. A failed or empty preview leaves the generated Markdown available. The account format check cannot establish that the account exists.

The page includes external fonts, images and chart scripts. Rendering the generated image in a README also contacts the graph service. For an entirely offline check, use Node 20+ from this directory without installing packages.

```sh
node --check script.js
node --test test-builder.cjs
```

Expect five passing tests. The harness runs the actual builder script with a simulated DOM, chart library, clipboard and delayed responses. It does not verify visual layout or the live service.
