import { Client, GatewayIntentBits } from 'discord.js';
import dotenv from 'dotenv';
dotenv.config();

const client = new Client ({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
    ],
});

client.once('ready', () => {
    console.log(`Bot contactodo como ${client.user.tag}`);
});

client.on('guildMemberAdd', async member => {
    const channel = member.guild.channels.cache.get('1428873334908653589');
    if (!channel) return;

    await channel.send(`Bienveido ${member} a **Vice Roleplay** 🌴`);
});

client.login(process.env.TOKEN)