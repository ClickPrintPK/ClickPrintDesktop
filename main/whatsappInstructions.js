const INSTRUCTIONS_HINT = "To read instructions, type *instructions*.";

const T = {
	en: {
		common: [
			"*ClickPrint instructions*",
			"• To print: tap 📎 *Attach → Document*, choose your file and send it.",
		],
		chat: [
			"• Send your print settings: paper size, B&W/colour, sides and copies.",
			"• Review the total, reply *confirm*, then choose a payment option.",
			"• Remove a draft file: *remove notes.pdf* or *remove file 2*.",
			"• View active jobs: *list my jobs*.",
			"• Cancel a job: *cancel 0061*, then reply *yes* when asked to confirm.",
		],
	},
	roman_urdu: {
		common: [
			"*ClickPrint instructions*",
			"• Print ke liye 📎 *Attach → Document* chunen, file select karke bhejen.",
		],
		chat: [
			"• Print settings batayen: paper size, B&W/colour, sides aur copies.",
			"• Total dekh kar *confirm* likhen, phir payment option chunen.",
			"• Draft ki file hatayen: *remove notes.pdf* ya *remove file 2*.",
			"• Current jobs dekhen: *list my jobs*.",
			"• Job cancel karen: *cancel 0061*, phir tasdeeq ke liye *yes* likhen.",
		],
	},
	urdu: {
		common: [
			"*ClickPrint ہدایات*",
			"• پرنٹ کے لیے 📎 *Attach → Document* منتخب کریں، فائل چن کر بھیجیں۔",
		],
		chat: [
			"• پرنٹ سیٹنگز بتائیں: کاغذ کا سائز، رنگین/سیاہ سفید، سائیڈز اور کاپیاں۔",
			"• کل رقم دیکھ کر *confirm* لکھیں، پھر ادائیگی کا آپشن منتخب کریں۔",
			"• ڈرافٹ کی فائل ہٹائیں: *remove notes.pdf* یا *remove file 2*۔",
			"• موجودہ جابز دیکھیں: *list my jobs*۔",
			"• جاب منسوخ کریں: *cancel 0061*، پھر تصدیق کے لیے *yes* لکھیں۔",
		],
	},
};

function instructionsFor(language = "en") {
	const t = T[language] || T.en;
	return [...t.common, ...t.chat].join("\n");
}

module.exports = { INSTRUCTIONS_HINT, instructionsFor };
