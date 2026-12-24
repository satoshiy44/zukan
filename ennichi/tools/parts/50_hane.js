	// ======== 4. 羽根つき(神社の境内、横から) ========
	{
		const [c, x] = mk(1280, 720);
		const g = x.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, "#5ab0ff"); g.addColorStop(1, "#d8f0ff");
		x.fillStyle = g; x.fillRect(0, 0, 1280, 720);
		// 初日の光
		x.save(); x.globalAlpha = 0.25;
		for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI; x.fillStyle = k % 2 ? "#fff8c0" : "#ffffff"; x.beginPath(); x.moveTo(640, 520); x.arc(640, 520, 900, Math.PI + a, Math.PI + a + Math.PI / 24); x.fill(); }
		x.restore();
		ell(x, 640, 520, 120, 120, "#ffb040");
		// 遠くの山と雲
		x.fillStyle = "#8ab0e0"; x.beginPath(); x.moveTo(0, 470); for (let k = 0; k <= 10; k++) x.lineTo(k * 128, 430 + Math.sin(k * 1.3) * 30); x.lineTo(1280, 470); x.fill();
		[[200, 120], [1060, 90], [760, 170]].forEach(([cx, cy]) => [[0, 0, 56], [50, -14, 44], [96, 4, 36], [-44, 6, 36]].forEach(([dx, dy, r]) => ell(x, cx + dx, cy + dy, r, r * 0.6, "rgba(255,255,255,0.95)")));
		// お社
		const sx = 640;
		rr(x, sx - 170, 330, 340, 140, 0, "#e84a3a", OL, 5);
		for (let k = 0; k < 5; k++) rr(x, sx - 150 + k * 66, 350, 40, 120, 2, "#fff6e4", OL, 3);
		poly(x, [[sx - 240, 334], [sx - 150, 260], [sx + 150, 260], [sx + 240, 334]], "#3a5a4a", OL, 5);
		rr(x, sx - 30, 290, 60, 30, 4, "#2a1820", "#ffd040", 3);
		// 地面(白い砂利)
		x.fillStyle = "#ece4d0"; x.fillRect(0, 470, 1280, 250);
		seed = 9; for (let k = 0; k < 220; k++) ell(x, rnd() * 1280, 480 + rnd() * 240, 3 + rnd() * 4, 2 + rnd() * 3, rnd() < 0.5 ? "#dcd2bc" : "#f6f0e2");
		// 松
		const pine = (px) => {
			rr(x, px - 12, 300, 24, 180, 6, "#6a4228", OL, 4);
			[[0, 260, 90], [-50, 310, 70], [50, 320, 70], [0, 220, 60]].forEach(([dx, dy, r]) => ell(x, px + dx, dy, r, r * 0.45, "#2a7a4a", OL, 4));
		};
		pine(120); pine(1160);
		save("hane_bg", c);
	}
	// 羽子板(持つところが下。絵の下のまん中を持つ)
	{
		const [c, x] = mk(90, 220);
		rr(x, 36, 140, 18, 76, 6, "#c8894a", OL, 4);
		x.beginPath(); x.moveTo(10, 150); x.lineTo(10, 30); x.quadraticCurveTo(45, -6, 80, 30); x.lineTo(80, 150); x.quadraticCurveTo(45, 160, 10, 150); x.closePath();
		x.fillStyle = "#fff4e0"; x.fill(); x.lineWidth = 5; x.strokeStyle = OL; x.stroke();
		// 絵(梅と日の出)
		ell(x, 45, 70, 22, 22, "#ff5a4a");
		for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; ell(x, 30 + Math.cos(a) * 7, 118 + Math.sin(a) * 7, 6, 6, "#ff7aa8"); }
		ell(x, 30, 118, 4, 4, "#ffd040");
		x.strokeStyle = "#ffd040"; x.lineWidth = 3; x.beginPath(); x.moveTo(14, 136); x.quadraticCurveTo(45, 126, 76, 136); x.stroke();
		save("hagoita", c);
	}
	// 羽根
	{
		const [c, x] = mk(60, 60);
		[["#ff4a5a", -0.5], ["#ffd040", 0], ["#3ab0ff", 0.5]].forEach(([col, a]) => ell(x, 30 + Math.sin(a) * 12, 18 - Math.cos(a) * 4, 7, 15, col, OL, 2, a));
		ell(x, 30, 44, 11, 11, "#2a1e2a", OL, 2); ell(x, 27, 41, 3, 3, "rgba(255,255,255,0.8)");
		save("hane", c);
	}
	// すみのらくがき
	{
		const [c, x] = mk(70, 70); ell(x, 35, 35, 22, 22, null, "#1a1018", 9); save("ink_maru", c);
	}
	{
		const [c, x] = mk(70, 70); thread(x, () => { x.moveTo(14, 14); x.lineTo(56, 56); x.moveTo(56, 14); x.lineTo(14, 56); }, "#1a1018", 10); save("ink_batsu", c);
	}
	{
		const [c, x] = mk(200, 60);
		[-1, 1].forEach((k) => [0, 1, 2].forEach((m) => thread(x, () => { x.moveTo(100 + k * 30, 30); x.lineTo(100 + k * 92, 14 + m * 16); }, "#1a1018", 6)));
		save("ink_hige", c);
	}
