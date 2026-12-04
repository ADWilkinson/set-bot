const fs = require('node:fs');
const path = require('node:path');

function leaderboardFromDirectory(directory) {
  let message = '';
  const files = fs.readdirSync(directory);
  const reportArr = files.map((file) => {
    return JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
  });

  const sortedArr = reportArr.sort((a, b) => parseFloat(b.priceChange) - parseFloat(a.priceChange));

  message += '**Set Performance Leaderboard** 📈\n\n';
  sortedArr.forEach((set, index) => {
    // for aum | AUM: ${set.aum} -- Change (%): ${set.aumChange}\n
    if (index == 0) {
      message += `🥇 **${set.name}**\nPrice: ${set.price} | Change (%): ${set.priceChange}\n`;
    } else if (index == 1) {
      message += `🥈 **${set.name}**\nPrice: ${set.price} | Change (%): ${set.priceChange}\n`;
    } else if (index == 2) {
      message += `🥉 **${set.name}**\nPrice: ${set.price} | Change (%): ${set.priceChange}\n`;
    } else {
      message += `**${set.name}**\nPrice: ${set.price} | Change (%): ${set.priceChange}\n`;
    }
  });
  return message;
}

module.exports = { leaderboardFromDirectory };
