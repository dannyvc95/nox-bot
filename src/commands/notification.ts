import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
} from 'discord.js';

import NotificationEmbed, {type NotificationType} from '../embeds/notificationEmbed';

export const notificationCommand = new SlashCommandBuilder()
  .setName('notification')
  .setDescription('Send a notification to the channel')
  .addStringOption(option => option
    .setName('kind')
    .setDescription('Kind')
    .setRequired(true)
    .addChoices(
      {name: 'Info', value: 'info'},
      {name: 'Success', value: 'success'},
      {name: 'Error', value: 'error'},
      {name: 'Warning', value: 'warning'},
      {name: 'Help', value: 'help'}
    )
  )
  .addStringOption(option => option
    .setName('title')
    .setDescription('Title')
    .setRequired(true)
  )
  .addStringOption(option => option
    .setName('subtitle')
    .setDescription('Subtitle (optional)')
    .setRequired(false)
  );

export async function executeNotificationCommand(interaction: ChatInputCommandInteraction) {
  const kind = interaction.options.getString('kind', true) as NotificationType;
  const title = interaction.options.getString('title', true);
  const subtitle = interaction.options.getString('subtitle') || undefined;

  return await interaction.reply({embeds: [NotificationEmbed({kind, title, subtitle})]});
}
