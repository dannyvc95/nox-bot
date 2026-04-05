import {EmbedBuilder, type ColorResolvable} from 'discord.js';

export type NotificationType = 'info' | 'success' | 'error' | 'warning' | 'help';

const notifications = {
  error: {
    color: '#da1e28',
    // eslint-disable-next-line max-len
    iconUrl: 'https://media.discordapp.net/attachments/1490185741345755197/1490196000546230403/error.png?ex=69d32cad&is=69d1db2d&hm=47c552a905ba4a9b6c478d0fbd3282eb64e898048ebc71384fe008e9dc9e4e8d&=&format=webp&quality=lossless&width=1208&height=1208'
  },
  warning: {
    color: '#f1c21b',
    // eslint-disable-next-line max-len
    iconUrl: 'https://media.discordapp.net/attachments/1490185741345755197/1490196001808449566/warning.png?ex=69d32cad&is=69d1db2d&hm=b9b3cfb8b77fdd5ecc5e2fb095832a83142fda0cfa5f044a30abdc240be066fc&=&format=webp&quality=lossless&width=1208&height=1208'
  },
  success: {
    color: '#24a148',
    // eslint-disable-next-line max-len
    iconUrl: 'https://media.discordapp.net/attachments/1490185741345755197/1490196000206229544/done.png?ex=69d32cac&is=69d1db2c&hm=d8ee78ab7e63730be6a9de947d91a69cb5e0709f91bc7e4e41ce53afa1e891a8&=&format=webp&quality=lossless&width=1208&height=1208'
  },
  info: {
    color: '#0043ce',
    // eslint-disable-next-line max-len
    iconUrl: 'https://media.discordapp.net/attachments/1490185741345755197/1490196001301200978/information.png?ex=69d32cad&is=69d1db2d&hm=45d88afa50e14acabba5d4773d67a8cd75d1e549033d0cffb5fbba88d68703f8&=&format=webp&quality=lossless&width=1208&height=1208'
  },
  help: {
    color:'#8a3ffc',
    // eslint-disable-next-line max-len
    iconUrl: 'https://media.discordapp.net/attachments/1490185741345755197/1490196000906674176/help.png?ex=69d32cad&is=69d1db2d&hm=751ac5b4329b35c97df5be63205681e04353aa534d14334a643defbf5fbab4e3&=&format=webp&quality=lossless&width=1208&height=1208'
  }
} as const satisfies Record<NotificationType, {color: ColorResolvable, iconUrl: string}>;

export interface NotificationEmbedProps {
    kind: NotificationType;
    title: string;
    subtitle?: string;
}

const NotificationEmbed = ({
  kind = 'info',
  title,
  subtitle = '',
}: NotificationEmbedProps) => {
  const {color, iconUrl} = notifications[kind as NotificationType];

  return new EmbedBuilder()
    .setColor(color)
    .setAuthor({name: title, iconURL: iconUrl})
    .setDescription(`${subtitle}\n‎`)
    .setTimestamp(new Date());
};

export default NotificationEmbed;
