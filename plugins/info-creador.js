let handler = async (m, { conn }) => {
  const botname = global.botname || "DeyBot";

  let message = `
✨ *Información del Creador* ✨

👤 *Nombre:* ꧁༺ 𝓟𝓮𝓭𝓻𝓸 ༻꧂ 
📱 *Número:* +52 50947298472
🌎 *País:* Perù
💻 *Repositorio:* https://github.com/Pedro18ff/SoyPedro_7
🤖 *Bot:* ${botname}

🔹 Este bot fue creado para ofrecer herramientas y diversión en WhatsApp.
🔹 Puedes contactar al creador para soporte, dudas o sugerencias.
`;

  await conn.sendMessage(m.chat, { text: message }, { quoted: m });
};

// Configuración del comando
handler.help = ['creador', 'owner'];
handler.tags = ['info'];
handler.command = ['creador', 'owner', 'propietario'];

export default handler;
