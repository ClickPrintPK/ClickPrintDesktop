const { detectLanguage } = require("./whatsappChatFlow");
const { instructionsFor } = require("./whatsappInstructions");

function createChatHelp(core) {
	async function receive(shopId, customer, { text = "" }, send) {
		const command = String(text).normalize("NFKC").trim().replace(/^\*|\*$/g, "");
		if (!/^(instructions|ہدایات)[.!?؟\s]*$/i.test(command)) return { stop: false };
		const key = core.keyOf(shopId, customer.number);
		core.expire(key);
		const language = detectLanguage(text) || core.getEntry(key)?.language || "en";
		await send(instructionsFor(language));
		return { stop: true };
	}
	return { receive };
}

module.exports = { createChatHelp };
