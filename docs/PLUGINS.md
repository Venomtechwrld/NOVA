# Plugins

Plugins add new commands to Nova. Only install plugins you trust —
a plugin runs with the same access as Nova itself.

Owner commands: `.install <https-link>` · `.delplugin <name>`

You can also reply to a message containing the plugin link with
`.install`, and Nova will install it from that link. The link must
be a public `https://` link to one plugin file (at most 512 KB).
Delete a plugin with `.delplugin <name>`.

Plugins only load when `pluginsEnabled: true` in `config.js`. With
it off, nothing loads at startup and `.install` is refused; turning
it back on after starting with it off needs a restart.

## Make a plugin

A plugin installed from a link is one `.js` file. It exports a
`manifest` and its `commands`. The manifest name must match the
name it is installed as — the file name in the link, or the name
written after the link, like `.install <link> myplugin`:

```js
'use strict';
module.exports = {
  manifest: {
    name: 'myplugin',
    version: '1.0.0',
    description: 'Say hello',
    author: 'Your name',
    commands: ['hello'],
  },
  commands: [{
    name: 'hello', category: 'Plugins', desc: 'Say hello',
    async run(ctx) { await ctx.reply('Hello.'); },
  }],
};
```

Command names and aliases must be plain words (letters, numbers,
`-` and `_`), must not repeat inside the plugin, and must not clash
with a command Nova already has. Plain wording for users, always.

Write the manifest exactly as plain text, like the example above —
name, version, description, author and command list written out in
the file. Nova reads and checks that manifest before installing,
and a file without one is refused. The link must be a public
`https://` link on the standard port.

## Plugin folder example

Nova also ships an example folder, `plugins/_example/`. Copy it,
rename the folder to the plugin name, and write your commands in
`index.js`. The folder name and the name in `plugin.json` must be
the same. This is the example's exact `plugin.json`:

```json
{
  "name": "example-hello",
  "version": "1.0.0",
  "description": "Example Nova plugin. Copy this folder, rename it, and make it yours.",
  "author": "VENOM TECH WRLD",
  "commands": ["helloplugin"]
}
```

So the copied folder is named `example-hello`, and its `index.js`
exports the `helloplugin` command named in `plugin.json`.
