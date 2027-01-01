'use strict';
/* Example plugin. Copy this folder and write your commands. */
module.exports = {
  commands: [
    {
      name: 'helloplugin',
      aliases: ['hiplugin'],
      category: 'Plugins',
      desc: 'Example plugin command',
      async run(ctx) {
        await ctx.reply('Hello from the example Nova plugin.');
      },
    },
  ],
  onLoad() {},
  onUnload() {},
};
