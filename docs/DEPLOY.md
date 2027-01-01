# Deploy NOVA

First get your Session ID: https://novapair.duckdns.org
Paste it in `config.js`, or add `SESSION_ID` where Nova runs.
Warning: if both are set, the one in `config.js` wins at startup and
`SESSION_ID` is ignored — leave `sessionId` blank to use `SESSION_ID`.
Change `config.js` any time — it applies at once, no restart.
(Plugins are the exception: turning `pluginsEnabled` back on after
starting with it off needs a restart to load them again.)

Nova needs **Node 22.18 or newer**. The audio/video effects and the
sound/video sticker commands also need **ffmpeg** installed where
Nova runs; without it those commands fail and the rest still works.

After deploying, `.update` looks for a newer Nova and
`.update now` updates Nova in place. Your `config.js`, session,
settings and plugins stay as they are.

## Keeping your settings

Nova keeps settings in `data/`, the login session in `session/`, and
installed plugins in `plugins/`. On most hosts the filesystem is
wiped on redeploy or restart: your Session ID can fetch the session
again, but settings and installed plugins are lost unless the host
keeps those folders. Attach a persistent disk or volume for `data/`
and `plugins/` (and `session/` where you can) on any host that
offers one.

## Panels
Node 22.18 or newer, with ffmpeg installed if the panel allows it.
Upload Nova, install the packages first (`npm install`, or the
panel's install button), start file `index.js`, add `SESSION_ID`
and `OWNER_NUMBER` (your number with country code), then start.
Keep the `data/`, `session/` and `plugins/` folders when you update.

## Heroku
Use the button in the README. Add `SESSION_ID`, turn on the worker.
Heroku dynos do not keep files: settings and installed plugins are
lost on restart, and ffmpeg needs an extra buildpack.

## Render
New Web Service from the Nova download. Add `SESSION_ID`, deploy.
Attach a persistent disk for `data/` and `plugins/` if you want
settings and plugins to survive deploys.

## Railway
New Project from the Nova download. Add `SESSION_ID`, deploy.
The included `nixpacks.toml` installs Node and ffmpeg. Attach a
volume for `data/` and `plugins/` to keep settings and plugins.

## Replit
Import the Nova download, add `SESSION_ID` in Secrets, press Run.
The included `replit.nix` installs Node and ffmpeg.

## Koyeb
Create Service from the Nova download. Add `SESSION_ID`, deploy.
Attach a volume for `data/` and `plugins/` to keep settings and
plugins across deploys.

## Fly.io
`fly launch`, then `fly secrets set SESSION_ID=your-session-id`, then `fly deploy`.
The included Dockerfile installs Node and ffmpeg. Machine files are
wiped on redeploy — see the volume notes in `fly.toml`.

## Termux
```bash
pkg update && pkg install nodejs git ffmpeg -y
git clone https://github.com/Venomtechwrld/NOVA
cd NOVA && npm install
nano config.js   # paste your Session ID, save
node index.js
```

## VPS
Install Node 22.18 or newer and ffmpeg first (for example
`sudo apt install ffmpeg` on Debian/Ubuntu), then:
```bash
git clone https://github.com/Venomtechwrld/NOVA
cd NOVA && npm install
nano config.js   # paste your Session ID, save
node index.js
```
Keep it running: `npm install -g pm2 && pm2 start index.js --name nova`

## Docker
`docker compose up -d` after pasting your Session ID in `config.js`.
The image includes Node and ffmpeg, and `docker-compose.yml` keeps
`config.js`, `data/`, `session/` and `plugins/` on your machine, so
settings and installed plugins survive rebuilds.
