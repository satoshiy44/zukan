	// ======== 3. さいせんなげ(拝殿の前、パンダのうしろから) ========
	{
		const [c, x] = mk(1280, 720);
		const g = x.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, "#6ab8ff"); g.addColorStop(1, "#e0f2ff");
		x.fillStyle = g; x.fillRect(0, 0, 1280, 300);
		// 屋根
		poly(x, [[-40, 150], [200, 30], [1080, 30], [1320, 150], [1320, 190], [-40, 190]], "#3a4a5a", OL, 6);
		for (let k = 0; k < 26; k++) { x.strokeStyle = "rgba(255,255,255,0.12)"; x.lineWidth = 3; x.beginPath(); x.moveTo(k * 52, 60); x.lineTo(k * 52 - 20, 186); x.stroke(); }
		rr(x, -10, 180, 1300, 26, 0, "#c8893a", OL, 5);
		// 建物(柱とかべ)
		x.fillStyle = "#4a2418"; x.fillRect(0, 206, 1280, 240);
		for (let k = 0; k < 6; k++) { rr(x, 60 + k * 240, 206, 40, 250, 0, "#d8402a", OL, 5); }
		for (let k = 0; k < 5; k++) {
			rr(x, 108 + k * 240, 236, 184, 190, 4, "#f4ead4", "#8a5a30", 5);
			x.strokeStyle = "#8a5a30"; x.lineWidth = 3;
			for (let m = 1; m < 6; m++) { x.beginPath(); x.moveTo(108 + k * 240, 236 + m * 32); x.lineTo(292 + k * 240, 236 + m * 32); x.stroke(); }
			for (let m = 1; m < 4; m++) { x.beginPath(); x.moveTo(108 + k * 240 + m * 46, 236); x.lineTo(108 + k * 240 + m * 46, 426); x.stroke(); }
		}
		// しめなわと紙垂
		x.lineWidth = 26; x.strokeStyle = "#e8d08a"; x.beginPath(); x.moveTo(0, 214); x.quadraticCurveTo(640, 290, 1280, 214); x.stroke();
		x.lineWidth = 4; x.strokeStyle = OL; x.beginPath(); x.moveTo(0, 201); x.quadraticCurveTo(640, 277, 1280, 201); x.stroke();
		x.beginPath(); x.moveTo(0, 227); x.quadraticCurveTo(640, 303, 1280, 227); x.stroke();
		for (let k = 0; k < 7; k++) {
			const sx = 90 + k * 183, sy = 226 + Math.sin(sx / 1280 * Math.PI) * 38;
			poly(x, [[sx - 10, sy], [sx + 10, sy], [sx + 10, sy + 20], [sx - 4, sy + 20], [sx - 4, sy + 40], [sx + 10, sy + 40], [sx + 10, sy + 60], [sx - 10, sy + 60]], "#ffffff", OL, 2.5);
		}
		// 石だん
		x.fillStyle = "#b8b0a0"; x.fillRect(0, 446, 1280, 110);
		for (let k = 0; k < 4; k++) rr(x, -20 + k * 10, 446 + k * 26, 1320 - k * 20, 28, 2, k % 2 ? "#c8c0b0" : "#d8d0c0", "#8a8070", 3);
		// 石だたみ
		x.fillStyle = "#b8b0a0"; x.fillRect(0, 550, 1280, 170);
		for (let yy = 0; yy < 5; yy++) for (let xx = 0; xx < 12; xx++) {
			rr(x, xx * 112 - (yy % 2) * 56 + 4, 556 + yy * 34, 104, 28, 4, yy % 2 ? "#c8c0b0" : "#d0c8b8", "rgba(90,80,70,0.5)", 2);
		}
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
	// 鈴と鈴緒(上の金具が (60, 0))
	{
		const [c, x] = mk(120, 380);
		ell(x, 60, 70, 52, 50, "#ffcc30", OL, 5);
		ell(x, 44, 54, 16, 12, "rgba(255,255,255,0.6)");
		rr(x, 14, 66, 92, 8, 3, "#c8962a", OL, 2);
		rr(x, 36, 92, 48, 10, 5, "#3a1e2a");
		rr(x, 48, 6, 24, 20, 4, "#c8962a", OL, 3);
		for (let k = 0; k < 9; k++) {
			const yy = 124 + k * 28;
			x.save(); x.translate(60, yy + 14); x.rotate(0.5);
			rr(x, -14, -14, 28, 28, 6, k % 3 === 0 ? "#ff4a5a" : k % 3 === 1 ? "#ffffff" : "#5a8ae0", OL, 2.5);
			x.restore();
		}
		save("suzu", c);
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
	coin("coin0", 26, "#e8eef4", "#b8c4d0", "1", false, "#7a8a9a");
	coin("coin1", 28, "#ffd860", "#d8a020", "5", true, "#8a5a10");
	coin("coin2", 28, "#e89060", "#b86030", "10", false, "#6a2a10");
	coin("coin3", 28, "#f0f4f8", "#b8c4d0", "50", true, "#6a7a8a");
	coin("coin4", 30, "#f4f6fa", "#a8b4c4", "100", false, "#5a6a7a");
	coin("coin5", 32, "#ffe070", "#d0a020", "500", false, "#8a5a10");
	{
		const [c, x] = mk(84, 112);
		ell(x, 42, 56, 36, 50, "#ffcc30", OL, 4);
		ell(x, 42, 56, 28, 42, null, "#d89a20", 3);
		for (let k = 0; k < 7; k++) { x.strokeStyle = "rgba(160,100,10,0.5)"; x.lineWidth = 2; x.beginPath(); x.moveTo(20, 24 + k * 10); x.lineTo(64, 24 + k * 10); x.stroke(); }
		x.font = "bold 22px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#8a4a10"; x.fillText("小", 42, 44); x.fillText("判", 42, 70);
		ell(x, 30, 30, 8, 12, "rgba(255,255,255,0.6)", null, 0, 0.4);
		save("coin6", c);
	}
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
