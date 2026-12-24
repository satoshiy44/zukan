	// ======== 5. おみくじ ========
	{
		const [c, x] = mk(1280, 720);
		const g = x.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, "#ff8a5a"); g.addColorStop(1, "#ffd8a0");
		x.fillStyle = g; x.fillRect(0, 0, 1280, 720);
		// 光のすじ
		x.save(); x.globalAlpha = 0.18;
		for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; x.fillStyle = "#ffffff"; x.beginPath(); x.moveTo(640, 660); x.arc(640, 660, 1100, a, a + Math.PI / 48); x.fill(); }
		x.restore();
		// おみくじを結ぶ木わく(左右)
		const rack = (rx) => {
			rr(x, rx, 200, 16, 460, 4, "#8a5a30", OL, 4); rr(x, rx + 220, 200, 16, 460, 4, "#8a5a30", OL, 4);
			[260, 360, 460].forEach((ry) => {
				rr(x, rx, ry, 236, 10, 3, "#a06a38", OL, 3);
				for (let k = 0; k < 9; k++) { const kx = rx + 18 + k * 24; rr(x, kx, ry - 6, 12, 26, 2, "#ffffff", "#8a8a8a", 1.5); }
			});
		};
		rack(30); rack(1014);
		// 紅白のまく
		for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? "#ff4a5a" : "#ffffff"; x.fillRect(i * 40, 0, 40, 30); }
		// 床(赤いもうせん)
		x.fillStyle = "#c8382a"; x.fillRect(0, 660, 1280, 60); x.fillStyle = "#ffd040"; x.fillRect(0, 660, 1280, 6);
		save("kuji_bg", c);
	}
	// おみくじ箱(六角形のつつ)
	{
		const [c, x] = mk(260, 300);
		rr(x, 30, 40, 200, 250, 18, "#e8402a", OL, 6);
		rr(x, 50, 40, 40, 250, 0, "rgba(255,255,255,0.18)");
		ell(x, 130, 40, 100, 26, "#c8302a", OL, 6); ell(x, 130, 40, 40, 12, "#2a1018", OL, 3);
		rr(x, 70, 110, 120, 130, 8, "#ffffff", OL, 4);
		x.font = "bold 50px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#e8402a";
		x.fillText("御", 130, 146); x.fillText("籤", 130, 204);
		save("kuji_box", c);
	}
	// カード(9種類): 大凶 凶 平 末吉 小吉 中吉 吉 大吉 超大吉
	const KUJI = [["大凶", "#4a2a6a", "#b08ae0"], ["凶", "#4a5a7a", "#a8b8d8"], ["平", "#7a7a7a", "#d8d8d8"], ["末吉", "#3a8a5a", "#bfe8c8"],
		["小吉", "#2a9a4a", "#a8f0b0"], ["中吉", "#2a6ae0", "#b0d0ff"], ["吉", "#ff7a1a", "#ffe0a0"], ["大吉", "#e8202a", "#ffd0c8"], ["超大吉", "#c89a10", "#fff4a0"]];
	KUJI.forEach(([t, col, bg], i) => {
		const [c, x] = mk(120, 180);
		if (i === 8) {
			const gg = x.createLinearGradient(0, 0, 120, 180); ["#ff6a6a", "#ffd040", "#6aff8a", "#6ab8ff", "#d07aff"].forEach((cc, k) => gg.addColorStop(k / 4, cc));
			rr(x, 4, 4, 112, 172, 10, gg, OL, 5);
			rr(x, 14, 14, 92, 152, 6, "#fffbe0");
		} else {
			rr(x, 4, 4, 112, 172, 10, "#fffdf6", OL, 5);
			rr(x, 12, 12, 96, 156, 6, bg);
		}
		rr(x, 12, 12, 96, 26, 6, col);
		x.font = "bold 16px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.fillText("おみくじ", 60, 26);
		const n = t.length, size = n === 3 ? 38 : n === 2 ? 52 : 70;
		x.font = "bold " + size + "px IPAGothic"; x.lineJoin = "round";
		for (let k = 0; k < n; k++) {
			const ty = 104 + (k - (n - 1) / 2) * size * 1.05;
			x.lineWidth = 7; x.strokeStyle = "#ffffff"; x.strokeText(t[k], 60, ty);
			x.fillStyle = col; x.fillText(t[k], 60, ty);
			x.lineWidth = 1.5; x.strokeStyle = col; x.strokeText(t[k], 60, ty);
		}
		if (i >= 7) { star(x, 18, 160, 10, "#ffd040", OL, 2); star(x, 102, 160, 10, "#ffd040", OL, 2); }
		save("kuji" + i, c);
	});
