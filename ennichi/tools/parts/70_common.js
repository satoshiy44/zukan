	// ======== 共通: 境内の縁日(タイトル・つなぎ・結果) ========
	{
		const [c, x] = mk(1280, 720);
		const g = x.createLinearGradient(0, 0, 0, 440); g.addColorStop(0, "#4aa8ff"); g.addColorStop(1, "#ffe8c8");
		x.fillStyle = g; x.fillRect(0, 0, 1280, 720);
		[[160, 90], [1080, 70], [720, 150]].forEach(([cx, cy]) => [[0, 0, 56], [50, -14, 44], [96, 4, 36], [-44, 6, 36]].forEach(([dx, dy, r]) => ell(x, cx + dx, cy + dy, r, r * 0.6, "rgba(255,255,255,0.95)")));
		// 鳥居(おく)
		const tcx = 640, y0 = 170, w = 380, h = 240;
		rr(x, tcx - w / 2 + 20, y0, 26, h, 4, "#e8402a", OL, 5); rr(x, tcx + w / 2 - 46, y0, 26, h, 4, "#e8402a", OL, 5);
		rr(x, tcx - w / 2 - 30, y0 - 34, w + 60, 26, 8, "#2a1820", OL, 5);
		rr(x, tcx - w / 2 - 6, y0 - 8, w + 12, 20, 4, "#e8402a", OL, 5);
		rr(x, tcx - w / 2 + 6, y0 + 34, w - 12, 16, 4, "#e8402a", OL, 4);
		// 地面
		x.fillStyle = "#ead8b8"; x.fillRect(0, 410, 1280, 310);
		x.fillStyle = "#e0cca8"; x.beginPath(); x.moveTo(560, 410); x.lineTo(720, 410); x.lineTo(900, 720); x.lineTo(380, 720); x.closePath(); x.fill();
		// 屋台(左右に2つずつ)
		const stall = (sx, sy, s, col, txt) => {
			rr(x, sx - 120 * s, sy - 60 * s, 240 * s, 150 * s, 0, "#a06a38", OL, 5);
			rr(x, sx - 110 * s, sy - 50 * s, 220 * s, 90 * s, 0, "#4a2a20");
			for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? "#ffffff" : col; x.fillRect(sx - 132 * s + i * 44 * s, sy - 110 * s, 44 * s, 50 * s); }
			x.strokeStyle = OL; x.lineWidth = 4; x.strokeRect(sx - 132 * s, sy - 110 * s, 264 * s, 50 * s);
			rr(x, sx - 70 * s, sy - 150 * s, 140 * s, 44 * s, 6, "#fff6e4", OL, 4);
			x.font = "bold " + Math.round(32 * s) + "px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#e8402a"; x.fillText(txt, sx, sy - 128 * s);
			rr(x, sx - 126 * s, sy + 40 * s, 252 * s, 36 * s, 4, "#c88a4a", OL, 4);
		};
		stall(150, 400, 0.95, "#ff4a5a", "金魚"); stall(390, 360, 0.8, "#3a8ae0", "射的");
		stall(890, 360, 0.8, "#ff8a20", "わたあめ"); stall(1130, 400, 0.95, "#3ab05a", "羽根つき");
		// ちょうちんのひも
		x.strokeStyle = OL; x.lineWidth = 3; x.beginPath(); x.moveTo(0, 40); x.quadraticCurveTo(640, 150, 1280, 40); x.stroke();
		for (let i = 0; i < 13; i++) { const lx = 50 + i * 98, ly = 40 + Math.sin(i / 12 * Math.PI) * 54 + 26; chochin(x, lx, ly, 20, i % 2 ? "#ffffff" : "#ff5a4a"); }
		save("keidai_bg", c);
	}
	// 進み具合のちょうちん
	{ const [c, x] = mk(70, 90); chochin(x, 35, 45, 24, "#ff5a4a"); save("chochin_on", c); }
	{ const [c, x] = mk(70, 90); ell(x, 35, 45, 24, 30, "#8a7a7a", OL, 3); rr(x, 22, 12, 26, 7, 2, OL); rr(x, 22, 72, 26, 7, 2, OL); save("chochin_off", c); }
	// ひかり
	{
		// 小さく作って大きくして描く(ファイルを軽くするため)
		const [c, x] = mk(160, 160);
		const g = x.createRadialGradient(80, 80, 4, 80, 80, 80); g.addColorStop(0, "rgba(255,250,200,0.9)"); g.addColorStop(1, "rgba(255,220,120,0)");
		x.fillStyle = g; x.fillRect(0, 0, 160, 160); save("glow", c);
	}
	{
		const [c, x] = mk(800, 800);
		for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2; x.fillStyle = "rgba(255,240,170,0.55)"; x.beginPath(); x.moveTo(400, 400); x.arc(400, 400, 400, a, a + Math.PI / 30); x.fill(); }
		save("rays", c);
	}
	// タイミングの輪
	{
		const [c, x] = mk(200, 200);
		ell(x, 100, 100, 88, 88, null, OL, 14); ell(x, 100, 100, 88, 88, null, "#ffe840", 8);
		save("ring", c);
	}
