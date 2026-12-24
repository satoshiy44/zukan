	// ======== 1. 金魚すくい(真上から見た水そう) ========
	{
		const [c, x] = mk(1280, 720);
		// 屋台の床(木)と赤いのれん
		x.fillStyle = "#c88a50"; x.fillRect(0, 0, 1280, 720);
		for (let k = 0; k < 24; k++) { x.fillStyle = k % 2 ? "#b87a44" : "#d0945a"; x.fillRect(0, k * 30, 1280, 30); }
		// 水そう(青いふち)
		rr(x, 40, 70, 1200, 620, 36, "#2a7ae0", OL, 8);
		rr(x, 64, 94, 1152, 572, 24, "#5ac8f0");
		const wg = x.createRadialGradient(640, 380, 60, 640, 380, 700);
		wg.addColorStop(0, "#8ae4ff"); wg.addColorStop(1, "#3aa8e0");
		rr(x, 64, 94, 1152, 572, 24, wg);
		// 底の水色タイル
		x.save(); x.beginPath(); x.roundRect(64, 94, 1152, 572, 24); x.clip();
		x.strokeStyle = "rgba(255,255,255,0.18)"; x.lineWidth = 3;
		for (let k = 0; k < 30; k++) { x.beginPath(); x.moveTo(64 + k * 48, 94); x.lineTo(64 + k * 48, 666); x.stroke(); }
		for (let k = 0; k < 14; k++) { x.beginPath(); x.moveTo(64, 94 + k * 48); x.lineTo(1216, 94 + k * 48); x.stroke(); }
		// 水面のゆらゆらした光
		seed = 77;
		for (let k = 0; k < 40; k++) {
			const px = 64 + rnd() * 1152, py = 94 + rnd() * 572;
			x.strokeStyle = "rgba(255,255,255," + (0.15 + rnd() * 0.2) + ")"; x.lineWidth = 3 + rnd() * 3;
			x.beginPath(); x.ellipse(px, py, 30 + rnd() * 50, 8 + rnd() * 10, rnd() * 0.5, 0, Math.PI * 1.2); x.stroke();
		}
		// 水草と石
		[[120, 600], [1160, 140], [1140, 610], [130, 160]].forEach(([gx, gy]) => {
			for (let k = 0; k < 6; k++) { x.strokeStyle = "rgba(40,140,80,0.55)"; x.lineWidth = 9; x.beginPath(); x.moveTo(gx, gy); x.quadraticCurveTo(gx + (k - 3) * 18, gy - 40, gx + (k - 3) * 30, gy - 70 + (k % 2) * 20); x.stroke(); }
			ell(x, gx + 20, gy + 10, 26, 18, "rgba(120,110,100,0.5)");
		});
		x.restore();
		// ふちの光
		rr(x, 52, 82, 1176, 596, 30, null, "rgba(255,255,255,0.6)", 4);
		save("kingyo_bg", c);
	}
	// 金魚(上から見た、右向き)  red / black(出目金) / kohaku(紅白) / gold
	const fish = (name, body, fin, opt) => {
		const [c, x] = mk(84, 56);
		const cx = 46, cy = 28;
		// しっぽ(ひらひら)
		x.globalAlpha = 0.85;
		poly(x, [[cx - 22, cy], [cx - 44, cy - 20], [cx - 36, cy], [cx - 44, cy + 20]], fin, OL, 2.5);
		x.globalAlpha = 1;
		// むなびれ
		[-1, 1].forEach((k) => ell(x, cx + 2, cy + k * 12, 9, 5, fin, OL, 2, k * 0.6));
		// 体
		const g = x.createRadialGradient(cx + 4, cy - 4, 2, cx, cy, 24);
		g.addColorStop(0, shadeC(body, 0.4)); g.addColorStop(1, body);
		x.beginPath(); x.ellipse(cx, cy, 24, 12, 0, 0, Math.PI * 2); x.fillStyle = g; x.fill(); x.lineWidth = 3; x.strokeStyle = OL; x.stroke();
		if (opt === "kohaku") { ell(x, cx - 6, cy - 2, 9, 7, "#ffffff"); ell(x, cx + 10, cy + 3, 6, 5, "#ffffff"); }
		if (opt === "gold") { for (let k = 0; k < 4; k++) ell(x, cx - 12 + k * 7, cy - 4 + (k % 2) * 6, 2.5, 2.5, "rgba(255,255,255,0.85)"); }
		// 目
		const er = opt === "black" ? 6 : 3.5;
		[-1, 1].forEach((k) => { ell(x, cx + 16, cy + k * (opt === "black" ? 11 : 7), er, er, opt === "black" ? "#2a2a3a" : "#1a1018", OL, 1.5); ell(x, cx + 15, cy + k * (opt === "black" ? 11 : 7) - 1.5, er * 0.4, er * 0.4, "#ffffff"); });
		save(name, c);
	};
	fish("fish_red", "#ff4a2a", "#ff8a5a");
	fish("fish_black", "#3a3448", "#6a6080", "black");
	fish("fish_kohaku", "#ff5a3a", "rgba(255,255,255,0.9)", "kohaku");
	fish("fish_gold", "#ffc820", "#ffe880", "gold");
	// ポイとパンダのうで(ポイの輪のまん中が (100, 100)、うでは下へ長くのびる)
	const poi = (name, torn) => {
		const [c, x] = mk(200, 820);
		// うで(黒い毛)と手
		plushLimb(x, 100, 330, 100, 830, 70, BLK, { fuzz: true });
		// 持ち手
		rr(x, 88, 170, 24, 170, 8, "#ff5a8a", OL, 4);
		plush(x, 100, 310, 40, 34, BLK, { seam: true });
		// わく
		ell(x, 100, 100, 86, 86, null, "#ff5a8a", 14);
		ell(x, 100, 100, 86, 86, null, OL, 3);
		// 紙(うすく水がすける)
		x.save(); x.beginPath(); x.arc(100, 100, 79, 0, Math.PI * 2); x.clip();
		x.fillStyle = "rgba(255,255,255,0.35)"; x.fillRect(0, 0, 200, 200);
		if (torn) { x.globalCompositeOperation = "destination-out"; ell(x, 110, 96, 46, 38, "#000"); x.globalCompositeOperation = "source-over"; }
		x.restore();
		// 紙のもよう
		x.strokeStyle = "rgba(255,255,255,0.4)"; x.lineWidth = 2;
		for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(100, 100, 30 + k * 18, -0.4, 0.8); x.stroke(); }
		save(name, c);
	};
	poi("poi", false); poi("poi_torn", true);
	// 取った金魚を入れるおわん(横から)
	{
		const [c, x] = mk(220, 140);
		ell(x, 110, 40, 100, 26, "#8ae4ff", OL, 5);
		x.beginPath(); x.moveTo(10, 40); x.quadraticCurveTo(20, 130, 110, 132); x.quadraticCurveTo(200, 130, 210, 40); x.quadraticCurveTo(110, 66, 10, 40);
		x.fillStyle = "#e8402a"; x.fill(); x.lineWidth = 5; x.strokeStyle = OL; x.stroke();
		x.font = "bold 40px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#ffffff"; x.fillText("金魚", 110, 92);
		save("bowl", c);
	}
	// 水しぶき
	{
		const [c, x] = mk(260, 260);
		for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; ell(x, 130 + Math.cos(a) * 100, 130 + Math.sin(a) * 100, 14, 9, "rgba(255,255,255,0.9)", null, 0, a); }
		ell(x, 130, 130, 112, 112, null, "rgba(255,255,255,0.8)", 6);
		save("splash", c);
	}
