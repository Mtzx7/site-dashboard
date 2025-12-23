const { Client, GatewayIntentBits } = require('discord.js');
const config = require('./config.json');
const axios = require("axios");
const os = require("os");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.DirectMessages]
});

client.once('ready', () => {
  console.log(`🤖 Logado como ${client.user.tag}`);

  async function enviarStatus() {
    try {
      await axios.post("http://localhost:3000/api/status", {
        bot: "Bot de Vendas",
        status: "online",
        ram: (process.memoryUsage().rss / 1024 / 1024).toFixed(1) + "MB",
        cpu: os.loadavg()[0].toFixed(2),
        ping: client.ws.ping
      });
      console.log("✅ Status enviado: Bot de Vendas");
    } catch (e) {
      console.log("❌ Erro ao enviar status:", e.message);
    }
  }

  // Envia a cada 5 segundos
  setInterval(enviarStatus, 5000);

  // Envia imediatamente
  enviarStatus();
});

client.login(config.token);
