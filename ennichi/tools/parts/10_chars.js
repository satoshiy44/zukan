	// ======== キャラ: パンダ(主役)とゾウ ========
	const BLK = "#2e2a36", WHT = "#fffaf4", RED = "#e8403a", ELE = "#a9b8dc", ELE_D = "#8090bc", PINK = "#ffb0c4";
	// パンダの顔(正面)。mood: normal / joy / sad / focus / blind(目かくし)
	const pandaFace = (x, cx, cy, s, mood) => {
		// 耳
		[-1, 1].forEach((k) => plush(x, cx + k * 78 * s, cy - 70 * s, 32 * s, 30 * s, BLK, { seam: true }));
		// 頭
		plush(x, cx, cy, 104 * s, 90 * s, WHT, { seam: true });
		// 目のまわりの黒(たれ目)
		[-1, 1].forEach((k) => plush(x, cx + k * 40 * s, cy - 2 * s, 27 * s, 34 * s, BLK, { rot: k * -0.55, fuzz: false, shadow: false }));
		if (mood === "blind") {
			// 目かくしの手ぬぐい
			x.save(); x.shadowColor = "rgba(60,30,40,0.3)"; x.shadowBlur = 5; x.shadowOffsetY = 2;
			rr(x, cx - 112 * s, cy - 26 * s, 224 * s, 44 * s, 18 * s, "#ff6a7a"); x.restore();
			for (let k = 0; k < 7; k++) ell(x, cx - 90 * s + k * 30 * s, cy - 4 * s, 6 * s, 6 * s, "#ffffff");
			plush(x, cx + 112 * s, cy + 4 * s, 22 * s, 9 * s, "#ff6a7a", { rot: 0.6, fuzz: false, flat: true });
		} else if (mood === "joy") {
			[-1, 1].forEach((k) => thread(x, () => x.arc(cx + k * 40 * s, cy + 6 * s, 11 * s, Math.PI + 0.35, -0.35), "#ffffff", 5 * s));
		} else {
			[-1, 1].forEach((k) => bead(x, cx + k * 40 * s, cy + 2 * s, 11 * s));
			if (mood === "sad") [-1, 1].forEach((k) => thread(x, () => { x.moveTo(cx + k * 62 * s, cy - 32 * s); x.lineTo(cx + k * 26 * s, cy - 46 * s); }, BLK, 4 * s));
			if (mood === "focus") [-1, 1].forEach((k) => thread(x, () => { x.moveTo(cx + k * 62 * s, cy - 44 * s); x.lineTo(cx + k * 24 * s, cy - 30 * s); }, BLK, 4.5 * s));
		}
		// 鼻と口
		plush(x, cx, cy + 32 * s, 13 * s, 9 * s, BLK, { fuzz: false, shadow: false });
		ell(x, cx - 4 * s, cy + 29 * s, 4 * s, 2.5 * s, "rgba(255,255,255,0.7)");
		if (mood === "joy") {
			x.beginPath(); x.moveTo(cx - 20 * s, cy + 46 * s); x.quadraticCurveTo(cx, cy + 74 * s, cx + 20 * s, cy + 46 * s); x.closePath(); x.fillStyle = "#e85a7a"; x.fill();
		} else if (mood === "sad") {
			thread(x, () => x.arc(cx, cy + 62 * s, 12 * s, Math.PI + 0.4, -0.4), "#5a2a3a", 3.5 * s);
			plush(x, cx + 60 * s, cy + 28 * s, 7 * s, 12 * s, "#9ad8ff", { fuzz: false, shadow: false, flat: true });
		} else {
			thread(x, () => { x.moveTo(cx, cy + 40 * s); x.lineTo(cx, cy + 46 * s); x.arc(cx - 9 * s, cy + 46 * s, 9 * s, 0, Math.PI * 0.8); }, "#5a2a3a", 3.5 * s);
			thread(x, () => { x.arc(cx + 9 * s, cy + 46 * s, 9 * s, Math.PI * 0.2, Math.PI); }, "#5a2a3a", 3.5 * s);
		}
		[-1, 1].forEach((k) => feltCheek(x, cx + k * 74 * s, cy + 36 * s, 15 * s));
	};
	// パンダ全身(正面)。arms: down / up / hold(右手を横に出す) / side
	const pandaBody = (x, cx, cy, s, mood, arms) => {
		// 足
		[-1, 1].forEach((k) => plush(x, cx + k * 46 * s, cy + 150 * s, 36 * s, 30 * s, BLK, { seam: true }));
		// 腕(体のうしろ側)
		const arm = (k, ang) => plushLimb(x, cx + k * 66 * s, cy + 56 * s, cx + k * 66 * s + Math.cos(ang) * 70 * s, cy + 56 * s + Math.sin(ang) * 70 * s, 34 * s, BLK);
		const A = { down: [2.0, 1.15], up: [-2.2, -0.95], hold: [2.0, -0.35], side: [2.5, 0.65] }[arms || "down"];
		arm(-1, A[0]); arm(1, A[1]);
		// 体
		plush(x, cx, cy + 92 * s, 86 * s, 80 * s, WHT, { seam: true });
		// 赤いマフラー
		plush(x, cx, cy + 30 * s, 82 * s, 20 * s, RED, { fuzz: false });
		plush(x, cx + 40 * s, cy + 62 * s, 16 * s, 34 * s, RED, { rot: -0.15, fuzz: false });
		[-1, 0, 1].forEach((k) => ell(x, cx + 40 * s + k * 0, cy + 82 * s + k * 0, 0.1, 0.1));
		for (let k = 0; k < 5; k++) thread(x, () => { x.moveTo(cx + 30 * s + k * 5 * s, cy + 92 * s); x.lineTo(cx + 30 * s + k * 5 * s, cy + 100 * s); }, "#ffd040", 2.5 * s);
		pandaFace(x, cx, cy - 50 * s, s, mood);
	};
	// ゾウ全身(正面、青いはっぴ)。trunk: down / up / hold(鼻を横にのばす)
	const elephantFace = (x, cx, cy, s, mood, trunk) => {
		// 大きな耳
		[-1, 1].forEach((k) => {
			plush(x, cx + k * 100 * s, cy + 6 * s, 66 * s, 78 * s, ELE, { seam: true, rot: k * 0.2 });
			plush(x, cx + k * 104 * s, cy + 8 * s, 44 * s, 56 * s, PINK, { fuzz: false, shadow: false, rot: k * 0.2 });
		});
		plush(x, cx, cy, 92 * s, 86 * s, ELE, { seam: true });
		// 鼻
		if (trunk === "up") {
			plushLimb(x, cx, cy + 40 * s, cx + 40 * s, cy - 20 * s, 34 * s, ELE, { fuzz: false });
			plushLimb(x, cx + 40 * s, cy - 20 * s, cx + 70 * s, cy - 70 * s, 28 * s, ELE, { fuzz: false });
		} else if (trunk === "hold") {
			plushLimb(x, cx, cy + 40 * s, cx - 60 * s, cy + 60 * s, 34 * s, ELE, { fuzz: false });
			plushLimb(x, cx - 60 * s, cy + 60 * s, cx - 110 * s, cy + 30 * s, 28 * s, ELE, { fuzz: false });
		} else {
			plushLimb(x, cx, cy + 30 * s, cx + 4 * s, cy + 100 * s, 36 * s, ELE, { fuzz: false });
			plushLimb(x, cx + 4 * s, cy + 100 * s, cx + 24 * s, cy + 124 * s, 28 * s, ELE, { fuzz: false });
		}
		if (mood === "joy") {
			[-1, 1].forEach((k) => thread(x, () => x.arc(cx + k * 38 * s, cy - 6 * s, 11 * s, Math.PI + 0.35, -0.35), BLK, 5 * s));
		} else {
			[-1, 1].forEach((k) => bead(x, cx + k * 38 * s, cy - 10 * s, 11 * s));
			if (mood === "sad") plush(x, cx + 54 * s, cy + 12 * s, 7 * s, 12 * s, "#9ad8ff", { fuzz: false, shadow: false, flat: true });
		}
		[-1, 1].forEach((k) => feltCheek(x, cx + k * 62 * s, cy + 26 * s, 15 * s));
		// きば
		[-1, 1].forEach((k) => plush(x, cx + k * 34 * s, cy + 50 * s, 8 * s, 16 * s, "#fff8e8", { fuzz: false, shadow: false, rot: k * 0.3 }));
	};
	const elephantBody = (x, cx, cy, s, mood, trunk, arms) => {
		[-1, 1].forEach((k) => plush(x, cx + k * 46 * s, cy + 150 * s, 38 * s, 30 * s, ELE_D, { seam: true }));
		const arm = (k, ang) => plushLimb(x, cx + k * 66 * s, cy + 56 * s, cx + k * 66 * s + Math.cos(ang) * 70 * s, cy + 56 * s + Math.sin(ang) * 70 * s, 36 * s, ELE);
		const A = { down: [2.0, 1.15], up: [-2.2, -0.95] }[arms || "down"];
		arm(-1, A[0]); arm(1, A[1]);
		plush(x, cx, cy + 92 * s, 88 * s, 80 * s, ELE, { seam: true });
		// 青いはっぴ
		x.save(); x.beginPath(); x.ellipse(cx, cy + 92 * s, 88 * s, 80 * s, 0, 0, Math.PI * 2); x.clip();
		plush(x, cx - 50 * s, cy + 100 * s, 56 * s, 90 * s, "#4a7ae0", { fuzz: false, shadow: false });
		plush(x, cx + 50 * s, cy + 100 * s, 56 * s, 90 * s, "#4a7ae0", { fuzz: false, shadow: false });
		x.restore();
		[-1, 1].forEach((k) => thread(x, () => { x.moveTo(cx + k * 14 * s, cy + 20 * s); x.lineTo(cx + k * 22 * s, cy + 168 * s); }, "#ffffff", 7 * s));
		elephantFace(x, cx, cy - 46 * s, s, mood, trunk);
	};
	const charImg = (name, w, h, fn) => { const [c, x] = mk(w, h); fn(x); save(name, c); };
	charImg("panda_idle", 300, 380, (x) => pandaBody(x, 150, 160, 1, "normal", "down"));
	charImg("panda_joy", 300, 380, (x) => pandaBody(x, 150, 160, 1, "joy", "up"));
	charImg("panda_sad", 300, 380, (x) => pandaBody(x, 150, 160, 1, "sad", "side"));
	charImg("panda_focus", 300, 380, (x) => pandaBody(x, 150, 160, 1, "focus", "hold"));
	charImg("panda_blind", 300, 380, (x) => pandaBody(x, 150, 160, 1, "blind", "hold"));
	charImg("ele_idle", 380, 380, (x) => elephantBody(x, 190, 160, 1, "normal", "down", "down"));
	charImg("ele_joy", 380, 380, (x) => elephantBody(x, 190, 160, 1, "joy", "up", "up"));
	charImg("ele_hold", 380, 380, (x) => elephantBody(x, 190, 160, 1, "normal", "hold", "down"));
	charImg("ele_sad", 380, 380, (x) => elephantBody(x, 190, 160, 1, "sad", "down", "down"));
