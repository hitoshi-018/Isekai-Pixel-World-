const express = require('express');
const app = express();
const PORT = 3000;

let players = {
    "alex": { name: "Воин Alex", gold: 100, lastSeen: Date.now() }
};

app.get('/', (req, res) => {
    res.send('<h1>Сервер AFK MMORPG успешно запущен в облаке! Ошибки больше нет.</h1>');
});

app.get('/status', (req, res) => {
    const player = players["alex"];
    const now = Date.now();
    const secondsPassed = Math.floor((now - player.lastSeen) / 1000);
    const goldEarned = secondsPassed * 5;

    player.gold += goldEarned;
    player.lastSeen = now;

    res.json({
        name: player.name,
        message: `Вы были не в сети: ${secondsPassed} сек.`,
        earned: `Добыто за это время: ${goldEarned} золота.`,
        total_gold: `Всего золота на сервере: ${player.gold}`
    });
});

app.listen(PORT, () => {
    console.log(`Сервер работает на порту ${PORT}`);
});
