import {
  type CacheType,
  ChatInputCommandInteraction,
  type Interaction,
} from 'discord.js';
import {
  executeNotificationCommand,
} from '../commands/notification';

export const handleInteractionCreate = async (interaction: Interaction<CacheType>) => {
  try {
    if (!interaction.isChatInputCommand() || !interaction.isCommand()) {
      return;
    }

    const command = interaction as ChatInputCommandInteraction;

    if (command.commandName === 'notification') {
      await executeNotificationCommand(command);
      return;
    }
  } catch (error) {
    console.error(error);
  }
};
