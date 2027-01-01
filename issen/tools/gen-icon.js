// gen-icon.py が作った写真に「神速で 反射せよ」をのせて icon.png にする
// 使い方: node tools/gen-icon.js <写真.png> <フォント.ttf> [出力.png]
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
(async () => {
	const base = fs.readFileSync(process.argv[2]).toString("base64");
	const font = fs.readFileSync(process.argv[3]).toString("base64");
	const out = process.argv[4] || path.join(__dirname, "..", "icon.png");
	const b = await chromium.launch(); const p = await b.newPage();
	const url = await p.evaluate(async ([base, font]) => {
		const ff = new FontFace("IconFont", "url(data:font/ttf;base64," + font + ")"); await ff.load(); document.fonts.add(ff);
		const img = new Image(); img.src = "data:image/png;base64," + base; await img.decode();
		const c = document.createElement("canvas"); c.width = 320; c.height = 320; const x = c.getContext("2d");
		x.drawImage(img, 0, 0);
		const t = (s, size, y, fill) => {
			x.font = size + "px IconFont"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
			let sz = size; while (x.measureText(s).width > 300) { sz -= 2; x.font = sz + "px IconFont"; }
			x.lineWidth = 16; x.strokeStyle = "#2a0a00"; x.strokeText(s, 160, y);
			x.fillStyle = fill; x.fillText(s, 160, y);
		};
		t("神速で", 100, 60, "#ffe040");
		t("反射せよ", 100, 262, "#ff4050");
		return c.toDataURL("image/png");
	}, [base, font]);
	fs.writeFileSync(out, Buffer.from(url.split(",")[1], "base64"));
	await b.close();
})();
