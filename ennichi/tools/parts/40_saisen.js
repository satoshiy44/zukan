	// ======== 3. さいせんなげ(境内の参道を見下ろす。縦シューティング) ========
	{
		const [c, x] = mk(1280, 720);
		// 砂利
		x.fillStyle = "#e6dcc6"; x.fillRect(0, 0, 1280, 720);
		seed = 31; for (let k = 0; k < 900; k++) ell(x, rnd() * 1280, rnd() * 720, 2 + rnd() * 3, 1.5 + rnd() * 2, rnd() < 0.5 ? "#d6cbb2" : "#f2ebda");
		// 奥の拝殿(上)
		x.fillStyle = "#4a2418"; x.fillRect(330, 0, 620, 70);
		for (let k = 0; k < 6; k++) rr(x, 340 + k * 116, 0, 26, 78, 0, "#d8402a", OL, 4);
		for (let k = 0; k < 5; k++) rr(x, 372 + k * 116, 6, 78, 58, 3, "#f4ead4", "#8a5a30", 3);
		rr(x, 300, 66, 680, 20, 4, "#c8893a", OL, 4);
		x.lineWidth = 14; x.strokeStyle = "#e8d08a"; x.beginPath(); x.moveTo(330, 90); x.quadraticCurveTo(640, 126, 950, 90); x.stroke();
		for (let k = 0; k < 5; k++) { const sx = 400 + k * 120; poly(x, [[sx - 7, 100 + Math.sin(k) * 4], [sx + 7, 100], [sx + 7, 114], [sx - 2, 114], [sx - 2, 128], [sx + 7, 128], [sx + 7, 142], [sx - 7, 142]], "#ffffff", OL, 2); }
		// 石だん
		for (let k = 0; k < 3; k++) rr(x, 360 - k * 20, 150 + k * 22, 560 + k * 40, 22, 2, "#cfc6b4", "#8a8070", 3);
		// 参道(石だたみ)
		x.fillStyle = "#c8bfae"; x.beginPath(); x.moveTo(470, 216); x.lineTo(810, 216); x.lineTo(900, 720); x.lineTo(380, 720); x.closePath(); x.fill();
		for (let yy = 0; yy < 12; yy++) {
			const t0 = yy / 12, t1 = (yy + 1) / 12;
			const y0 = 216 + t0 * 504, y1 = 216 + t1 * 504;
			const l = 470 - 90 * t0, r = 810 + 90 * t0;
			for (let xx = 0; xx < 4; xx++) {
				const off = (yy % 2) * 0.5;
				const a0 = Math.max(0, (xx - off) / 4), a1 = Math.min(1, (xx + 1 - off) / 4);
				rr(x, l + (r - l) * a0 + 3, y0 + 3, (r - l) * (a1 - a0) - 6, y1 - y0 - 6, 4, yy % 2 ? "#d4ccbc" : "#cbc2b0", "rgba(90,80,70,0.45)", 2);
			}
		}
		// 石灯籠(左右に3つずつ)
		const toro = (tx, ty, s) => {
			ell(x, tx, ty + 70 * s, 36 * s, 12 * s, "rgba(0,0,0,0.15)");
			rr(x, tx - 26 * s, ty + 50 * s, 52 * s, 18 * s, 3, "#a8a090", OL, 3);
			rr(x, tx - 10 * s, ty + 10 * s, 20 * s, 42 * s, 2, "#b8b0a0", OL, 3);
			rr(x, tx - 24 * s, ty - 20 * s, 48 * s, 32 * s, 4, "#c8c0b0", OL, 3);
			rr(x, tx - 12 * s, ty - 12 * s, 24 * s, 16 * s, 2, "#ffe48a", OL, 2);
			poly(x, [[tx - 40 * s, ty - 18 * s], [tx, ty - 46 * s], [tx + 40 * s, ty - 18 * s]], "#9a9282", OL, 3);
			ell(x, tx, ty - 50 * s, 7 * s, 7 * s, "#9a9282", OL, 2);
		};
		[[300, 260, 0.8], [250, 420, 1.0], [190, 600, 1.2]].forEach(([tx, ty, s]) => { toro(tx, ty, s); toro(1280 - tx, ty, s); });
		// 木
		const tree = (tx, ty, r) => {
			ell(x, tx + 10, ty + 20, r, r * 0.5, "rgba(0,0,0,0.12)");
			[[0, 0, 1], [-0.5, 0.2, 0.7], [0.5, 0.25, 0.7], [0, -0.35, 0.65]].forEach(([dx, dy, k]) => ell(x, tx + dx * r, ty + dy * r, r * k, r * k * 0.9, "#3a8a4a", OL, 4));
			[[-0.2, -0.2], [0.3, -0.1], [0, 0.2]].forEach(([dx, dy]) => ell(x, tx + dx * r, ty + dy * r, r * 0.2, r * 0.16, "rgba(255,255,255,0.18)"));
		};
		tree(80, 140, 110); tree(1200, 130, 110); tree(60, 470, 90); tree(1220, 500, 90); tree(140, 700, 80); tree(1150, 710, 80);
		save("saisen_bg", c);
	}
	// さいせん箱
	{
		const [c, x] = mk(320, 190);
		poly(x, [[20, 40], [300, 40], [284, 184], [36, 184]], "#a8662a", OL, 6);
		poly(x, [[8, 20], [312, 20], [300, 50], [20, 50]], "#c88a4a", OL, 5);
		x.save(); x.beginPath(); x.rect(24, 24, 272, 22); x.clip();
		for (let k = 0; k < 12; k++) { rr(x, 30 + k * 23, 22, 12, 30, 2, "#5a3218", OL, 2); }
		x.restore();
		[[20, 50], [300, 50]].forEach(([px, py]) => rr(x, px - 14, py - 34, 28, 30, 3, "#ffd040", OL, 3));
		rr(x, 30, 172, 260, 14, 3, "#ffd040", OL, 3);
		rr(x, 110, 80, 100, 72, 6, "#fff6e4", OL, 4);
		x.font = "bold 48px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#e8402a"; x.fillText("賽銭", 160, 117);
		save("saisen_box", c);
	}
	// お金(ゲーム用のかわいい絵)
	const coin = (name, r, fill, edge, txt, hole, tcol) => {
		const [c, x] = mk(r * 2 + 8, r * 2 + 8);
		const cx = r + 4;
		ell(x, cx, cx, r, r, edge, OL, 3);
		ell(x, cx, cx, r * 0.84, r * 0.84, fill);
		ell(x, cx - r * 0.3, cx - r * 0.35, r * 0.3, r * 0.18, "rgba(255,255,255,0.55)", null, 0, -0.5);
		if (hole) ell(x, cx, cx, r * 0.22, r * 0.22, "#000000", OL, 2), (x.globalCompositeOperation = "destination-out", ell(x, cx, cx, r * 0.2, r * 0.2, "#000"), x.globalCompositeOperation = "source-over");
		x.font = "bold " + Math.round(r * (txt.length > 2 ? 0.62 : 0.8)) + "px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle";
		x.fillStyle = tcol; x.fillText(txt, cx, hole ? cx + r * 0.52 : cx + 2);
		save(name, c);
	};
	// coin("coin0", 26, "#e8eef4", "#b8c4d0", "1", false, "#7a8a9a");
	coin("coin1", 28, "#ffd860", "#d8a020", "5", true, "#8a5a10");
	// coin("coin2", 28, "#e89060", "#b86030", "10", false, "#6a2a10");
	// coin("coin3", 28, "#f0f4f8", "#b8c4d0", "50", true, "#6a7a8a");
	// coin("coin4", 30, "#f4f6fa", "#a8b4c4", "100", false, "#5a6a7a");
	// coin("coin5", 32, "#ffe070", "#d0a020", "500", false, "#8a5a10");
	// パンダのうしろ姿(右手をふりあげて投げる)
	const throwPose = (name, up) => {
		const [c, x] = mk(360, 330);
		const cx = 180;
		plush(x, cx, 370, 150, 110, WHT, { seam: true });
		// 右うで
		if (up) plushLimb(x, cx + 100, 250, cx + 150, 60, 44, BLK); else plushLimb(x, cx + 100, 260, cx + 160, 150, 44, BLK);
		plushLimb(x, cx - 100, 260, cx - 140, 320, 44, BLK);
		[-1, 1].forEach((k) => plush(x, cx + k * 82, 154, 30, 28, BLK, { seam: true }));
		plush(x, cx, 224, 110, 90, WHT, { seam: true });
		plush(x, cx, 304, 104, 20, RED, { fuzz: false });
		if (up) plush(x, cx + 150, 56, 28, 26, BLK, { seam: true }); else plush(x, cx + 160, 146, 28, 26, BLK, { seam: true });
		save(name, c);
	};
	throwPose("panda_throw0", false);
	throwPose("panda_throw1", true);
	// ハト(横から、右向き)。2コマではばたく
	const hato = (name, up) => {
		const [c, x] = mk(130, 100);
		ell(x, 60, 58, 38, 24, "#a8b0c8", OL, 3);
		ell(x, 92, 40, 17, 16, "#9aa2bc", OL, 3);
		ell(x, 84, 54, 10, 8, "#7ac8a8"); ell(x, 80, 58, 10, 6, "#b88ac8");
		poly(x, [[106, 38], [120, 42], [106, 46]], "#ffb040", OL, 2);
		ell(x, 96, 36, 4, 4, "#ff5a3a", OL, 1.5); ell(x, 96, 36, 1.6, 1.6, OL);
		poly(x, [[24, 54], [4, 46], [8, 66]], "#7a829c", OL, 3);
		if (up) poly(x, [[46, 50], [36, 6], [76, 44]], "#c8d0e4", OL, 3); else poly(x, [[46, 56], [30, 94], [76, 60]], "#c8d0e4", OL, 3);
		rr(x, 54, 80, 4, 12, 2, "#ff8a5a"); rr(x, 66, 80, 4, 12, 2, "#ff8a5a");
		save(name, c);
	};
	hato("hato0", true); hato("hato1", false);
	// カラス(上から見た、下向きにとんでくる)。2コマ
	const karasu = (name, up) => {
		const [c, x] = mk(150, 120);
		const w = up ? 70 : 54, wy = up ? 30 : 56;
		[-1, 1].forEach((k) => poly(x, [[75 + k * 14, 50], [75 + k * w, wy], [75 + k * (w - 10), wy + 22], [75 + k * 16, 72]], "#2a2838", OL, 3));
		ell(x, 75, 60, 20, 32, "#33303f", OL, 3);
		poly(x, [[62, 30], [75, 14], [88, 30]], "#2a2838", OL, 3);
		ell(x, 75, 92, 15, 14, "#33303f", OL, 3);
		poly(x, [[69, 102], [75, 118], [81, 102]], "#5a5a68", OL, 2);
		[-1, 1].forEach((k) => { ell(x, 75 + k * 7, 92, 4, 4, "#ffffff", OL, 1.5); ell(x, 75 + k * 7, 93, 2, 2, OL); });
		[-1, 1].forEach((k) => thread(x, () => { x.moveTo(75 + k * 12, 84); x.lineTo(75 + k * 4, 88); }, OL, 3));
		save(name, c);
	};
	karasu("karasu0", true); karasu("karasu1", false);
