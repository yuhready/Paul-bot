import { Client, GatewayIntentBits, Events } from "discord.js";
import dotenv from "dotenv";
dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers // needed to detect joins
  ],
});

const TOKEN = process.env.DISCORD_BOT_TOKEN;
const AUTO_ROLE_ID = process.env.AUTO_ROLE_ID;

client.once(Events.ClientReady, (c) => {
  console.log(`✅ Logged in as ${c.user.tag}`);
});

client.on(Events.GuildMemberAdd, async (member) => {
  if (member.user.bot) return; // skip bots
  try {
    const role = member.guild.roles.cache.get(AUTO_ROLE_ID);
    if (!role) {
      console.error("❌ Role not found. Check AUTO_ROLE_ID.");
      return;
    }
    await member.roles.add(role, "Auto-assign on join");
    console.log(`🎉 Assigned ${role.name} to ${member.user.tag}`);
  } catch (err) {
    console.error("Failed to assign role:", err);
  }
});

client.login(TOKEN);
