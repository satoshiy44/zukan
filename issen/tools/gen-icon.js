// gen-icon.py が作った写真に、太い「神速で 反射せよ」をのせて icon.png にする
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
(async () => {
	const base = fs.readFileSync(process.argv[2]).toString("base64");
	const b = await chromium.launch(); const p = await b.newPage();
	const url = await p.evaluate(async (base) => {
		const img = new Image(); img.src = "data:image/png;base64," + base; await img.decode();
		const c = document.createElement("canvas"); c.width = 320; c.height = 320; const x = c.getContext("2d");
		x.drawImage(img, 0, 0);
		const t = (s, size, y, fill) => {
			x.font = "900 " + size + "px sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
			x.lineWidth = 18; x.strokeStyle = "#2a0a00"; x.strokeText(s, 160, y);
			x.fillStyle = fill; x.fillText(s, 160, y);
		};
		t("神速で", 96, 58, "#ffe040");
		t("反射せよ", 76, 270, "#ff4050");
		return c.toDataURL("image/png");
	}, base);
	fs.writeFileSync(path.join(__dirname, "..", "icon.png"), Buffer.from(url.split(",")[1], "base64"));
	await b.close();
})();
