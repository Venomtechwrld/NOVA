<div align="center">

<img src="assets/nova-logo.svg" width="140" alt="NOVA">

# NOVA — WhatsApp Bot

669 commands. Pair, paste your Session ID, start.

[![Get Session ID](https://img.shields.io/badge/Get%20Session%20ID-10B981?style=for-the-badge)](https://novapair.duckdns.org)
[![Download NOVA](https://img.shields.io/badge/Download%20NOVA-111827?style=for-the-badge)](https://github.com/Venomtechwrld/NOVA)

</div>

## Start

1. Get your Session ID: **https://novapair.duckdns.org**
2. Paste it in `config.js` (`sessionId`), and set your name and number
   there too. Or set `SESSION_ID` where Nova runs instead — if both
   are set, the one in `config.js` wins at startup, so leave it blank
   to use `SESSION_ID`.
3. Deploy below, or download Nova and run `npm install`, then
   `node index.js`. Nova needs Node 22.18 or newer; the audio and
   video commands also need ffmpeg installed where Nova runs.
4. Send `.menu` in WhatsApp.

Each pairing gives a new Session ID, and you can have more than one
for the same number — use one for each Nova you run. To disconnect:
WhatsApp → Settings → Linked devices → Log out.

Settings in `config.js` apply at once while Nova is online, no
restart. The default prefix is `.` only. Set more than one prefix
there, e.g. `prefixes: ['.', '!', '#']` — every one works. No
prefix is off unless you add `none`: `.setprefix none` for no
prefix only, or `.setprefix . ! # none` so `.ping`, `!ping` and
`ping` all answer. Rename your bot with
`.setbotname Your Name`, or set `botName` in `config.js` — the new
name shows everywhere at once, sticker pack included. Change the
menu picture with `logoUrl`, or reply to an image with `.setmenupic`.

Settings live in `data/` and installed plugins in `plugins/`. On
hosts that wipe files on redeploy, attach a persistent disk or
volume for those folders or settings and plugins will be lost —
see [docs/DEPLOY.md](docs/DEPLOY.md).

## Talk to NOVA

Call Nova directly, like an assistant — no prefix needed:

- `Nova` — Nova replies: Hello.
- `Nova play a song` — Nova does the task
- `Nova set reminder 10 minutes` — Nova asks what to remind you about, then sets it
- `Nova what command changes the group profile picture?` — Nova lists the command
- `Nova turn on anti-link` — Nova asks: delete, warn or kick?
- `Nova search weather`, `Nova show group commands`, `Nova list all commands`
- `Nova in 10 minutes close group` — Nova schedules the command and runs it then
- Any menu command works by name too, for example `Nova menu` or `Nova ping`

Call Nova directly — `Nova …`, `Hey Nova …` or `Hi Nova …`.
No `.nova` command is needed. Nova has full control of the bot:
every command and setting can be done by calling Nova. Nova Siri
does bot tasks only. If something is unclear, Nova asks one short
question and remembers your answer.
Turn it off with `guide: false` in `config.js`.

Nova never answers ordinary chat. Chat replies are off until you turn
them on with `.chatbot on` in a chat (or `chatbot: true` in
`config.js` for the default), and even then Nova chats only when
called directly, mentioned, or replying to Nova's question. Tasks always need
Nova called directly, in public mode too.

## What Nova can do

- **Groups** — welcome and goodbye messages, anti-bot, anti-link, anti-spam
  and the rest of group protection, warnings, mute, kick, join
  requests, group settings and polls. Chat theme for everyone:
  `.theme royal blue`, `.chatwallpaper sunset` (or reply to a photo),
  `.bubble pink`, `.defaulttheme` and `.resettheme` to delete it.
- **Filter** — `.filter pair | Write the reply here` saves a keyword
  for the group and Nova replies automatically, with text or media.
  `.filter contains` and `.filter all` widen where it fires;
  `.filters`, `.delfilter` and `.filteroff` manage them.
- **Anti-delete and anti-edit** — on automatically where Nova is
  active: groups, status, channels and private chats. Deleted and edited
  messages go to the owner private chat only, resent exactly as
  they were sent, with who sent, deleted or edited them and where.
  `.deleted` sends the deleted message itself, any type, and
  nothing else.
- **View-once** — pair once with `.vvpair`, then reply with `.vv`
  to open it in that chat, or `.vv2` to save it in your private
  chat silently. Reacting 👀 to a view-once message, or replying
  👀, also saves it in your private chat. Anti-view-once saves
  every view-once message to the owner private chat only. Send
  your own view-once text with `.vvt Your secret text`, and
  spoiler text that stays hidden until tapped with
  `.spoiler The ending is secret`.
- **Stickers** — image, text and video stickers with your pack name
  and author (`.sticker`, `.take`), sticker packs of up to 60,
  Telegram sticker packs including animated ones (`.tgstickers`),
  stickers with sound (`.audiosticker`), and a saved sticker can
  run a command when you send it (`.setcmd`). React to a message
  with a sticker: reply to a sticker with `.stickerreact` to save
  it, then reply to any message with `.stickerreact`.
- **Media** — download songs, videos and pictures, convert between
  formats, and edit audio, video and images.
- **AI and tools** — one `.ai` command for questions, plus writing,
  code help, image creation and editing, image reading, speech,
  transcription, a short melody and a short animated video.
  Translate, search, calculate, and hundreds of everyday tools
  are in `.menu`.
- **Your account and channel** — profile, privacy, status and
  channel commands and broadcast lists.
- **Owner control** — `.mode` manages Nova mode: `.mode public`
  is public mode, `.mode private` is private mode, `.mode dm`
  is private chat mode, `.mode group` is group mode, and
  `.mode here`, `.mode add`, `.mode remove` and `.mode list`
  manage specific chats and groups. Sudo users
  are managed with `.addsudo`, `.removesudo` and `.sudo`; `.sudo`
  shows the list in the current chat. The
  number set as `ownerNumber` in `config.js` controls Nova, even
  if the connected session is a different number.
- **Auto bio** — `.autobio on` updates the WhatsApp bio every
  minute when it changes. `.autobio your template` sets the words
  and turns it on. Placeholders: `{time}`, `{date}`, `{day}`,
  `{bot}`, `{owner}`, `{uptime}` and `{commands}`. `.autobio off`
  stops it and restores the previous bio when Nova saved it.
- **Completely free** — there is no premium command and no
  command limit.
- **Owner settings** — `.settings` shows mode, prefixes, chatbot,
  auto settings, anti-bug, command reactions, language and timezone.
  `.autotyping` shows typing; `.recordingmode` shows recording instead.
  `.autoviewstatus` views statuses automatically. There is no all-chat
  broadcast command; use `.announce` in a group or `.sendtolist`
  for a named broadcast list.
- **Anti-bug** — on by default. `.antibug`, `.antibug on` and
  `.antibug off` manage it. A bug message in private chat blocks
  the sender and clears that chat; in a group, that group chat is
  cleared from the bot account. The owner gets a private notice
  without the bug payload.
- **Plugins** — add new commands later with `.install <link>`, and
  delete one with `.delplugin <name>`. Only install plugins you
  trust. Guide: [docs/PLUGINS.md](docs/PLUGINS.md)
- **Updates** — `.update` looks for a newer Nova, and
  `.update now` updates Nova.

## Deploy

[![Heroku](https://www.herokucdn.com/deploy/button.svg)](https://heroku.com/deploy?template=https://github.com/Venomtechwrld/NOVA)
[![Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Venomtechwrld/NOVA)
[![Railway](https://railway.app/button.svg)](https://railway.app/new/template?template=https://github.com/Venomtechwrld/NOVA)
[![Koyeb](https://www.koyeb.com/static/images/deploy/button.svg)](https://app.koyeb.com/deploy?type=git&repository=github.com/Venomtechwrld/NOVA&branch=main&name=nova-whatsapp-bot)

Panels, Replit, Termux, VPS and more: [docs/DEPLOY.md](docs/DEPLOY.md)

## License

MIT — see [LICENSE](LICENSE).

---

© VENOM TECH WRLD
