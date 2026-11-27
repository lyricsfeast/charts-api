// A /charts command for a Discord bot (discord.js v14): the top 10 songs in a
// country on Apple Music, each with a link to its lyrics.
//   npm install discord.js
//   DISCORD_TOKEN=... node discord-bot.js
const { Client, GatewayIntentBits, SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const COUNTRIES = ['us', 'de', 'it', 'fr', 'es', 'mx', 'br'];
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', async () => {
  await client.application.commands.set([
    new SlashCommandBuilder()
      .setName('charts')
      .setDescription('Top 10 songs on Apple Music, with lyrics')
      .addStringOption(o => o.setName('country').setDescription('Country')
        .addChoices(...COUNTRIES.map(c => ({ name: c.toUpperCase(), value: c }))))
  ]);
  console.log(`Ready as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand() || interaction.commandName !== 'charts') return;
  const country = interaction.options.getString('country') || 'us';
  const res = await fetch(`https://lyricsfeast.com/charts/v1/apple-music/${country}.json`);
  const chart = await res.json();
  const lines = chart.songs.slice(0, 10).map(s =>
    `**${s.rank}.** [${s.title}](${s.apple_music_url || s.lyrics_url}) – ${s.artist} · [lyrics](${s.lyrics_url})`);
  const embed = new EmbedBuilder()
    .setTitle(chart.title)
    .setDescription(lines.join('\n'))
    .setFooter({ text: 'Charts: Apple Music · Lyrics: LyricsFeast' });
  await interaction.reply({ embeds: [embed] });
});

client.login(process.env.DISCORD_TOKEN);
