// パンダのえんにち5番勝負の絵を作る
// 使い方: node tools/gen-images.js (tools/parts/*.js をつなげて、ブラウザのキャンバスで描く)
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "image");
const PARTS = path.join(__dirname, "parts");

(async () => {
	fs.mkdirSync(OUT, { recursive: true });
	const body = fs.readdirSync(PARTS).filter((f) => f.endsWith(".js")).sort().map((f) => fs.readFileSync(path.join(PARTS, f), "utf8")).join("\n");
	const only = process.argv[2] ? new RegExp(process.argv[2]) : null;
	const src = "(async () => { const out = {}; const OL = \"#3a1e2a\";\n" + body + "\nreturn out; })()";
	const b = await chromium.launch();
	const p = await b.newPage();
	const res = await p.evaluate(src);
	await b.close();
	let n = 0;
	Object.keys(res).forEach((k) => {
		if (only && !only.test(k)) return;
		fs.writeFileSync(path.join(OUT, k + ".png"), Buffer.from(res[k].split(",")[1], "base64")); n++;
	});
	console.log("wrote", n, "images");
})();
