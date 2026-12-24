	// ======== 2. 射的(屋台の正面、景品だなは3段) ========
	const awning = (x, y0, h) => {
		for (let i = 0; i < 17; i++) {
			x.fillStyle = i % 2 ? "#ff4a5a" : "#ffffff";
			x.beginPath(); x.moveTo(i * 80, y0); x.lineTo(i * 80 + 80, y0); x.lineTo(i * 80 + 80, y0 + h); x.quadraticCurveTo(i * 80 + 40, y0 + h + 26, i * 80, y0 + h); x.closePath(); x.fill();
			x.lineWidth = 4; x.strokeStyle = OL; x.stroke();
		}
	};
	const chochin = (x, lx, ly, r, col, txt) => {
		const gg = x.createRadialGradient(lx, ly, 4, lx, ly, r * 3); gg.addColorStop(0, "rgba(255,220,140,0.55)"); gg.addColorStop(1, "rgba(255,220,140,0)");
		x.fillStyle = gg; x.fillRect(lx - r * 3, ly - r * 3, r * 6, r * 6);
		ell(x, lx, ly, r, r * 1.25, col, OL, 3);
		for (let k = -2; k <= 2; k++) { x.strokeStyle = "rgba(60,20,20,0.35)"; x.lineWidth = 2; x.beginPath(); x.ellipse(lx, ly + k * r * 0.4, r * Math.sqrt(1 - (k * 0.32) ** 2), r * 0.1, 0, 0, Math.PI); x.stroke(); }
		rr(x, lx - r * 0.55, ly - r * 1.4, r * 1.1, r * 0.3, 2, OL); rr(x, lx - r * 0.55, ly + r * 1.12, r * 1.1, r * 0.3, 2, OL);
		if (txt) { x.font = "bold " + Math.round(r * 0.9) + "px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#3a1e2a"; x.fillText(txt, lx, ly); }
	};
	const SHELF_Y = [262, 432, 602];
	{
		const [c, x] = mk(1280, 720);
		// おくのかべ(こい赤に金のもよう)
		x.fillStyle = "#7a1a2a"; x.fillRect(0, 0, 1280, 720);
		x.strokeStyle = "rgba(255,200,90,0.16)"; x.lineWidth = 3;
		for (let yy = 0; yy < 8; yy++) for (let xx = 0; xx < 14; xx++) { x.beginPath(); x.arc(xx * 100 + (yy % 2) * 50, yy * 100, 40, 0, Math.PI); x.stroke(); }
		// たな
		SHELF_Y.forEach((y) => {
			rr(x, 110, y, 1060, 26, 4, "#c8894a", OL, 5);
			rr(x, 110, y + 26, 1060, 14, 2, "#8a5a30", OL, 4);
			x.fillStyle = "rgba(0,0,0,0.25)"; x.fillRect(116, y + 40, 1048, 14);
		});
		// はしら
		rr(x, 70, 90, 44, 630, 6, "#c8894a", OL, 5); rr(x, 1166, 90, 44, 630, 6, "#c8894a", OL, 5);
		// カウンター(手前)
		rr(x, -10, 650, 1300, 80, 0, "#a0602a", OL, 6);
		rr(x, -10, 650, 1300, 14, 0, "#c88a4a", OL, 4);
		awning(x, 0, 70);
		[180, 460, 820, 1100].forEach((lx, i) => chochin(x, lx, 120, 26, i % 2 ? "#ffffff" : "#ff5a4a", i % 2 ? "射" : "的"));
		save("shateki_bg", c);
	}
	// 景品(下ばしが置く位置。絵の下が床)
	const prize = (name, w, h, fn) => { const [c, x] = mk(w, h); fn(x, w, h); save(name, c); };
	// 小: あめ・キャラメル・ラムネ
	prize("pz_ame", 80, 90, (x) => {
		poly(x, [[10, 20], [26, 34], [10, 48]], "#ff8ad0", OL, 3); poly(x, [[70, 20], [54, 34], [70, 48]], "#ff8ad0", OL, 3);
		ell(x, 40, 34, 18, 16, "#ff5aa8", OL, 3); thread(x, () => { x.arc(40, 34, 9, 0, 5); }, "#ffffff", 3);
		rr(x, 37, 50, 6, 38, 3, "#ffffff", OL, 2);
	});
	prize("pz_caramel", 74, 84, (x) => {
		rr(x, 6, 10, 62, 72, 6, "#ffd040", OL, 4); rr(x, 6, 10, 62, 20, 6, "#3a7ae0", OL, 4);
		x.font = "bold 22px IPAGothic"; x.textAlign = "center"; x.fillStyle = "#e8402a"; x.fillText("あめ", 37, 64);
	});
	prize("pz_ramune", 54, 110, (x) => {
		rr(x, 8, 36, 38, 72, 12, "rgba(120,220,255,0.85)", OL, 4); rr(x, 16, 6, 22, 34, 6, "rgba(120,220,255,0.85)", OL, 4);
		ell(x, 27, 30, 9, 9, "#c8f4ff", OL, 2); rr(x, 8, 62, 38, 22, 2, "#3a7ae0");
		rr(x, 14, 2, 26, 8, 3, "#3a7ae0", OL, 2);
	});
	// 中: だるま・こけし・ロボット
	prize("pz_daruma", 110, 120, (x) => {
		plush(x, 55, 66, 48, 52, "#e8302a", { fuzz: false });
		ell(x, 55, 56, 30, 26, "#fff4e0", OL, 3);
		[-1, 1].forEach((k) => { ell(x, 55 + k * 12, 54, 7, 7, "#ffffff", OL, 2); });
		ell(x, 43, 54, 3, 3, OL);
		thread(x, () => { x.moveTo(45, 70); x.quadraticCurveTo(55, 76, 65, 70); }, OL, 3);
		x.font = "bold 22px IPAGothic"; x.textAlign = "center"; x.fillStyle = "#ffd040"; x.fillText("福", 55, 104);
	});
	prize("pz_kokeshi", 70, 130, (x) => {
		rr(x, 16, 56, 38, 72, 14, "#ff7a3a", OL, 4);
		for (let k = 0; k < 3; k++) ell(x, 35, 74 + k * 18, 10, 5, "#ffd040");
		ell(x, 35, 34, 26, 28, "#fff0d8", OL, 4);
		x.beginPath(); x.arc(35, 30, 27, Math.PI, 0); x.fillStyle = "#2a1e2a"; x.fill();
		ell(x, 27, 38, 2.5, 2, OL); ell(x, 43, 38, 2.5, 2, OL); ell(x, 35, 48, 3, 2, "#e8402a");
	});
	prize("pz_robot", 96, 130, (x) => {
		rr(x, 22, 56, 52, 56, 8, "#b8c8e0", OL, 4); rr(x, 32, 70, 32, 22, 4, "#5ad8ff", OL, 3);
		rr(x, 26, 12, 44, 40, 8, "#d8e4f4", OL, 4); ell(x, 38, 32, 6, 6, "#ff4a4a", OL, 2); ell(x, 58, 32, 6, 6, "#ff4a4a", OL, 2);
		rr(x, 45, 0, 6, 14, 2, OL); ell(x, 48, 2, 5, 5, "#ffd040", OL, 2);
		rr(x, 8, 60, 14, 40, 6, "#b8c8e0", OL, 3); rr(x, 74, 60, 14, 40, 6, "#b8c8e0", OL, 3);
		rr(x, 28, 112, 16, 16, 3, "#8090b0", OL, 3); rr(x, 52, 112, 16, 16, 3, "#8090b0", OL, 3);
	});
	// 大: 大きなクマのぬいぐるみ・ゲーム機の箱
	prize("pz_bear", 170, 190, (x) => {
		[-1, 1].forEach((k) => plush(x, 85 + k * 42, 160, 28, 22, "#c8884a", { seam: true }));
		plush(x, 85, 130, 58, 50, "#d89a5a", { seam: true });
		plush(x, 85, 134, 30, 28, "#f4d8b0", { fuzz: false, shadow: false });
		[-1, 1].forEach((k) => plush(x, 85 + k * 46, 26, 20, 20, "#d89a5a"));
		plush(x, 85, 64, 56, 48, "#d89a5a", { seam: true });
		plush(x, 85, 80, 22, 16, "#f4d8b0", { fuzz: false, shadow: false });
		[-1, 1].forEach((k) => bead(x, 85 + k * 22, 58, 7));
		ell(x, 85, 74, 6, 4, OL);
		rr(x, 60, 98, 50, 12, 6, "#ff4a7a"); ell(x, 85, 104, 9, 9, "#ff4a7a", OL, 2);
	});
	prize("pz_game", 170, 140, (x) => {
		rr(x, 8, 20, 154, 116, 10, "#3a3a5a", OL, 5);
		rr(x, 22, 34, 126, 60, 6, "#5ad8ff", OL, 3);
		x.font = "bold 30px IPAGothic"; x.textAlign = "center"; x.fillStyle = "#ffffff"; x.fillText("ゲーム", 85, 74);
		ell(x, 40, 114, 10, 10, "#ff5a5a", OL, 2); ell(x, 130, 114, 10, 10, "#ffd040", OL, 2);
		rr(x, 66, 108, 38, 12, 4, "#8090b0", OL, 2);
		star(x, 150, 22, 18, "#ffd040", OL, 3);
	});
	// 特別: 金の招き猫
	prize("pz_kin", 140, 170, (x) => {
		const G = "#ffcc30";
		plush(x, 70, 118, 50, 48, G, { fuzz: false });
		plush(x, 70, 62, 48, 42, G, { fuzz: false });
		poly(x, [[30, 40], [36, 8], [56, 30]], G, OL, 3); poly(x, [[110, 40], [104, 8], [84, 30]], G, OL, 3);
		plushLimb(x, 104, 110, 118, 64, 18, G, { fuzz: false });
		[-1, 1].forEach((k) => thread(x, () => x.arc(70 + k * 18, 62, 7, Math.PI + 0.3, -0.3), OL, 3.5));
		ell(x, 70, 74, 4, 3, "#ff6a8a");
		rr(x, 50, 96, 40, 10, 5, "#e8402a"); ell(x, 70, 112, 9, 9, "#ffe880", OL, 2);
		rr(x, 44, 124, 52, 34, 4, "#fff4c8", OL, 3);
		x.font = "bold 20px IPAGothic"; x.textAlign = "center"; x.fillStyle = "#e8402a"; x.fillText("千万", 70, 148);
		for (let k = 0; k < 5; k++) star(x, 12 + k * 30, 12 + (k % 2) * 140, 8, "#ffffff");
	});
	// ねらいの的(スナイパーの照準)
	{
		const [c, x] = mk(64, 64);
		ell(x, 32, 32, 24, 24, null, "#ffffff", 6); ell(x, 32, 32, 24, 24, null, "#ff2a3a", 3);
		[[32, 2, 32, 18], [32, 46, 32, 62], [2, 32, 18, 32], [46, 32, 62, 32]].forEach(([a, b2, c2, d]) => { x.strokeStyle = "#ffffff"; x.lineWidth = 6; x.beginPath(); x.moveTo(a, b2); x.lineTo(c2, d); x.stroke(); x.strokeStyle = "#ff2a3a"; x.lineWidth = 3; x.stroke(); });
		ell(x, 32, 32, 3, 3, "#ff2a3a");
		save("aim", c);
	}
	// パンダのうしろ姿とコルクのショットガン
	{
		const [c, x] = mk(420, 340);
		const cx = 210;
		// 体と頭(うしろから)
		plush(x, cx, 380, 150, 110, WHT, { seam: true });
		[-1, 1].forEach((k) => plush(x, cx + k * 82, 214, 30, 28, BLK, { seam: true }));
		plush(x, cx, 280, 110, 86, WHT, { seam: true });
		plush(x, cx, 352, 104, 20, RED, { fuzz: false });
		// 銃(上むき、まん中)
		rr(x, cx - 16, 10, 32, 200, 10, "#8a5a30", OL, 5);
		rr(x, cx - 26, 6, 52, 22, 8, "#5a5a6a", OL, 4);
		rr(x, cx - 22, 130, 44, 110, 12, "#a06a38", OL, 5);
		// 腕(かたから銃へ)
		plushLimb(x, cx - 120, 330, cx - 22, 160, 44, BLK);
		plushLimb(x, cx + 120, 330, cx + 22, 220, 44, BLK);
		plush(x, cx - 18, 160, 26, 24, BLK, { seam: true }); plush(x, cx + 18, 220, 26, 24, BLK, { seam: true });
		save("panda_gun", c);
	}
	// 銃口の火花
	{
		const [c, x] = mk(200, 200);
		const g = x.createRadialGradient(100, 100, 4, 100, 100, 96); g.addColorStop(0, "rgba(255,255,220,1)"); g.addColorStop(0.4, "rgba(255,200,60,0.9)"); g.addColorStop(1, "rgba(255,120,0,0)");
		star(x, 100, 100, 96, g);
		save("flash", c);
	}
	// 星
	{ const [c, x] = mk(48, 48); star(x, 24, 24, 21, "#ffe040", OL, 3); save("star", c); }
