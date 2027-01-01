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
  logoUrl: 'https://novapair.duckdns.org/assets/nova-logo.jpg', // paste your own image link, or reply to an image with .setmenupic
  menuCaption: '',            // leave empty for the standard menu
  menuStyle: 'full',          // full or short
  updateUrl: 'https://github.com/Venomtechwrld/NOVA/archive/refs/heads/main.zip', // official Nova update file for .update

  ownerName: 'VENOM TECH WRLD',
  ownerNumber: '',            // owner number with country code — this person controls Nova, even if the connected session is another number
  ownerUsername: '',          // your username, no @
  sudoNumbers: [],            // extra trusted numbers

  prefixes: ['.'],            // default '.' only — add more, e.g. ['.', '!', '#']; add 'none' for no prefix too, e.g. ['.', '!', '#', 'none'] or ['none']
  mode: 'public',             // public or private
  language: 'en',             // stored only for now — replies stay in English
  timezone: 'UTC',
  welcomeMessage: 'Welcome @user to @group.',
  goodbyeMessage: '@user left @group.',

  autoRead: false,
  autoTyping: false,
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
  chatbot: false,             // chat replies on/off by default — even on, Nova chats only when called directly, mentioned, or replying to Nova's question (.chatbot on/off per chat)
  guide: true,                // Siri tasks: call Nova directly — "Nova play a song", "Hey Nova ...", "Hi Nova ..."
  pluginsEnabled: true,       // false: no plugins load at startup and .install is refused; turning it back on after starting off needs a restart

  channelLink: '',            // your WhatsApp channel link, for .tochannelstatus
  acrAccessKey: '',           // optional, for .shazam song identification
  acrAccessSecret: '',        // optional, for .shazam song identification

  telegramBotToken: '',       // optional own token for .tgstickers — leave empty to use the standard one
  stickerPack: 'NOVA',        // sticker pack name — write your own, or rename the bot and it follows (max 100 characters, longer is cut)
  stickerAuthor: 'VENOM TECH WRLD', // sticker author — change it to your own (max 100 characters, longer is cut)
};
