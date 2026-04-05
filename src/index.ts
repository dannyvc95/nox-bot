import dotenv from 'dotenv';
dotenv.config();

import {
  type CacheType,
  Client,
  Events,
  GatewayIntentBits,
  type Interaction,
} from 'discord.js';

import './deployCommands';

import {handleInteractionCreate} from './events/interactionCreate';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ]
});

client.once(Events.ClientReady, async (clientReady) => {
  console.log(`Bot logged in as ${clientReady.user.tag}!`);
});

client.on(Events.InteractionCreate, async (interactionCreate: Interaction<CacheType>) => {
  try {
    await handleInteractionCreate(interactionCreate);
  } catch (error) {
    console.error(error);
  }
});

client.login(process.env.DISCORD_BOT_TOKEN);
