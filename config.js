'use strict';
/*
 * NOVA settings.
 * Change anything here and save — Nova uses it at once, no restart.
 * Two exceptions: pluginsEnabled needs a restart to load plugins
 * again after starting with it off, and language is only stored for
 * now (replies stay in English).
 * Get your Session ID at https://novapair.duckdns.org
 */
module.exports = {
  // Paste your Session ID here, OR set SESSION_ID where Nova runs.
  // Warning: if both are set, this one wins at startup and the
  // SESSION_ID value is ignored — leave this blank to use that one.
  sessionId: '',
  botName: 'NOVA', // change it here, or send .setbotname Your Name — it changes everywhere
  logoUrl: 'https://files.catbox.moe/4mok15.jpg', // paste your own image link, or reply to an image with .setmenupic
  menuCaption: '',            // leave empty for the standard menu
  menuStyle: 'full',          // full or short
  updateUrl: 'https://github.com/Venomtechwrld/NOVA/archive/refs/heads/main.zip', // official Nova update file for .update

  ownerName: 'VENOM TECH WRLD',
  ownerNumber: '',            // owner number with country code — this person controls Nova, even if the connected session is another number
  ownerUsername: '',          // your username, no @
  sudoNumbers: [],            // extra trusted numbers

  prefixes: ['.'],            // default '.' only — add more, e.g. ['.', '!', '#']; add 'none' for no prefix too, e.g. ['.', '!', '#', 'none'] or ['none']
  mode: 'public',             // public: everyone can use Nova; private: owner only — change with .mode private / .mode public
  activeScope: 'all',         // all, private, groups or specific — change with .mode
  allowedChats: [],           // specific chats/groups Nova may work in, added with .mode add
  excludedChats: [],          // chats/groups Nova stays silent in
  antiBug: true,              // automatically delete bug messages and clear that chat (.antibug)
  language: 'en',             // stored only for now — replies stay in English
  timezone: 'UTC',
  welcomeMessage: 'Welcome @user to @group.',
  goodbyeMessage: '@user left @group.',

  autoRead: false,
  autoTyping: false,
  recordingMode: false,       // true: show recording before voice/audio replies (.recordingmode on/off)
  autoReact: false,
  commandReact: true,   // slow commands react ⏳ while working, then ✅ done / ❌ error — .cmdreact on/off
  autoStatusView: false,
  autoLikeStatus: false,
  antiViewOnce: false,        // true: view-once media is saved to the owner private chat only (.antiviewonce on/off)
  viewOnceTrigger: true,      // react 👀 to view-once (or reply 👀) to save it privately, silently
  viewOnceTriggerEmoji: '👀', // change the trigger emoji, or set viewOnceTrigger: false
  ownerMentionReact: false,   // react when the owner is mentioned — set it with .mention
  ownerMentionAction: 'react', // react, text or sticker
  ownerMentionReaction: '🤍',  // reaction emoji for owner mentions
  ownerMentionText: '',        // text sent when the owner is mentioned (.mention -text)
  antiCall: false,
  pmBlocker: false,
  autoBio: false,             // true: update the WhatsApp bio automatically (.autobio on/off)
  autoBioTemplate: '',        // empty uses "{bot} • {time} • {owner}"; placeholders: {time} {date} {day} {bot} {owner} {uptime} {commands}
  chatbot: false,             // chat replies on/off by default — even on, Nova chats only when called directly, mentioned, or replying to Nova's question (.chatbot on/off per chat)
  guide: true,                // Siri tasks: call Nova directly — "Nova play a song", "Hey Nova ...", "Hi Nova ..."
  assistant: false,           // Nova Assistant on/off — off by default; turn it on with .assistant on
  pluginsEnabled: true,       // false: no plugins load at startup and .install is refused; turning it back on after starting off needs a restart

  channelLink: '',            // your WhatsApp channel link, for .tochannelstatus
  banCheckerApiKey: '',       // your Ban Checker API key for .cban (ban check) — paste your own key here, or set BAN_CHECKER_API_KEY where Nova runs; leave empty and ban check stays off
  acrAccessKey: '',           // optional, for .shazam song identification
  acrAccessSecret: '',        // optional, for .shazam song identification
  auddApiToken: '',           // optional, AudD token for .shazam fallback — paste your own, or set AUDD_API_TOKEN where Nova runs; leave empty if you do not use it

  telegramBotToken: '',       // optional own token for .tgstickers — leave empty to use the standard one
  stickerPack: 'NOVA',        // sticker pack name — write your own, or rename the bot and it follows (max 100 characters, longer is cut)
  stickerAuthor: 'VENOM TECH WRLD', // sticker author — change it to your own (max 100 characters, longer is cut)
};
