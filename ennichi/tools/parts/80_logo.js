	// ======== ロゴ(正方形 480x480) ========
	{
		const [c, x] = mk(480, 480);
		// 丸いはんこ風の背景
		const g = x.createRadialGradient(240, 220, 20, 240, 240, 240);
		g.addColorStop(0, "#fff4c8"); g.addColorStop(1, "#ffb040");
		ell(x, 240, 240, 228, 228, g, OL, 8);
		ell(x, 240, 240, 212, 212, null, "#e8402a", 8);
		for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; ell(x, 240 + Math.cos(a) * 212, 240 + Math.sin(a) * 212, 7, 7, "#ffffff", OL, 2); }
		const txt = (t, y, size, fill, line) => {
			x.font = "bold " + size + "px IPAGothic"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round";
			x.lineWidth = size * 0.36; x.strokeStyle = OL; x.strokeText(t, 240, y);
			x.lineWidth = size * 0.2; x.strokeStyle = line; x.strokeText(t, 240, y);
			x.fillStyle = fill; x.fillText(t, 240, y);
			x.lineWidth = 1.5; x.strokeStyle = fill; x.strokeText(t, 240, y);
		};
		txt("パンダの", 92, 52, "#ffffff", "#e8402a");
		txt("えんにち", 168, 92, "#ffe840", "#e8402a");
		// まん中: ちょうちんと5つの屋台の絵
		elephantFace(x, 320, 286, 0.42, "joy", "up");
		pandaFace(x, 170, 290, 0.5, "joy");
		txt("5番勝負", 400, 74, "#ffffff", "#3a7ae0");
		save("logo", c);
	}
