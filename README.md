# Happy Birthday, Basma ♥

A small static website: open `index.html` in any browser to preview it.

## What to edit

| What | Where |
|---|---|
| **Video link** | `script.js`, very top: `const VIDEO_URL = "";` paste the link between the quotes |
| Short note on the first screen | `index.html`, search for `EDIT THE SHORT NOTE` |
| Longer letter | `index.html`, search for `EDIT THE LONGER LETTER` |
| Photo captions | `index.html`, the text inside each `<figcaption>` |
| Photos | the `photos/` folder (keep the same file names, or change them in `index.html`) |

### About the video
* **YouTube** (easiest, best on phones): upload it (it can be *Unlisted*), then paste the share link.
* **Google Drive**: set sharing to *Anyone with the link*, then paste the link.
* GitHub cannot host files over 100 MB, so the full 1 GB birthday video must go on YouTube or Drive.
  The smaller song video (about 11 MB) could go in a `video/` folder here, with `VIDEO_URL = "video/song.mp4"`.

## Publish on GitHub Pages (no coding needed)

1. Sign in at https://github.com and click **New repository** (top right **+**).
2. Name it, for example `basma`. Choose **Public** (free GitHub Pages needs a public repository), then **Create repository**.
3. On the new repository page click **uploading an existing file**.
4. Open this `website` folder on your computer, select **everything inside it** (`index.html`, `style.css`, `script.js`, `README.md` and the `photos` folder) and drag it into the browser. Click **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
6. Wait 1 to 2 minutes and refresh. The link appears at the top of that page, like
   `https://YOUR-USERNAME.github.io/basma/`.

To change something later (for example the video link): open the file on GitHub, click the pencil ✏️, edit, and **Commit changes**. The site updates in a minute or two.

Note: anyone who has the link can see the page and the photos.
