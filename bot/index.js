import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { Telegraf } from 'telegraf';
import { GAME_CONFIG } from '../shared/config.js';

const BOT_USERNAME = 'Nevercoin_bot';
const BOT_LINK = `https://t.me/${BOT_USERNAME}`;
const MINI_APP_URL = process.env.MINI_APP_URL?.trim() || GAME_CONFIG.miniAppUrl || `${BOT_LINK}/app?startapp=1`;
const START_APP_URL = MINI_APP_URL;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
dotenv.config({ path: path.join(projectRoot, '.env') });

const token = process.env.BOT_TOKEN?.trim();

function getMainKeyboard() {
  return {
    inline_keyboard: [
      [{ text: '🚀 باز کردن Never Island', web_app: { url: START_APP_URL } }],
      [{ text: '🧭 شروع ماجراجویی', web_app: { url: START_APP_URL } }],
      [{ text: '👤 ساخت شخصیت', web_app: { url: START_APP_URL } }],
      [{ text: '❓ راهنما', callback_data: 'help' }]
    ]
  };
}

if (!token) {
  console.log('Bot token not configured; skipping Telegram bot launch.');
} else {
  const bot = new Telegraf(token);

  bot.start((ctx) => {
    const text = 'سلام! به Never Island خوش آمدی. برای شروع کاراکتر و ورود به مینی‌اپ، روی دکمه زیر بزن.';
    return ctx.reply(text, { reply_markup: getMainKeyboard() });
  });

  bot.command('start', (ctx) => {
    return ctx.reply('به Never Island خوش آمدی.', { reply_markup: getMainKeyboard() });
  });

  bot.command('help', (ctx) => {
    const helpText = [
      'دستورات ربات:',
      '/start - ورود به منوی اصلی',
      '/play - باز کردن مینی‌اپ',
      '/help - راهنمای دستورات',
      '/profile - نمایش اطلاعات کاربر'
    ].join('\n');
    return ctx.reply(helpText, { reply_markup: getMainKeyboard() });
  });

  bot.command('play', (ctx) => {
    return ctx.reply('در حال باز کردن Never Island…', {
      reply_markup: getMainKeyboard()
    });
  });

  bot.command('profile', (ctx) => {
    const name = ctx.from?.first_name || 'کاربر';
    return ctx.reply(`سلام ${name}! برای ساخت شخصیت و ورود به پروفایل، روی دکمه زیر بزن.`, {
      reply_markup: getMainKeyboard()
    });
  });

  bot.action('help', (ctx) => {
    return ctx.answerCbQuery('راهنمای بازی').then(() => ctx.reply('برای شروع، روی دکمه باز کردن Never Island بزن.'));
  });

  bot.launch();
  console.log('Bot started');
}
