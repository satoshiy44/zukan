	const mk = (w, h) => {
		const c = document.createElement("canvas"); c.width = w; c.height = h;
		const x = c.getContext("2d"); x.lineJoin = "round"; x.lineCap = "round"; return [c, x];
	};
	const save = (n, c) => { out[n] = c.toDataURL("image/png"); };
	let seed = 4321;
	const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
	const ell = (x, cx, cy, rx, ry, fill, line, lw, rot) => {
		x.beginPath(); x.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, Math.PI * 2);
		if (fill) { x.fillStyle = fill; x.fill(); }
		if (line) { x.lineWidth = lw || 5; x.strokeStyle = line; x.stroke(); }
	};
	const rr = (x, l, t, w, h, r, fill, line, lw) => {
		x.beginPath(); x.roundRect(l, t, w, h, r);
		if (fill) { x.fillStyle = fill; x.fill(); }
		if (line) { x.lineWidth = lw || 5; x.strokeStyle = line; x.stroke(); }
	};
	const poly = (x, pts, fill, line, lw) => {
		x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.closePath();
		if (fill) { x.fillStyle = fill; x.fill(); }
		if (line) { x.lineWidth = lw || 5; x.strokeStyle = line; x.stroke(); }
	};
	const star = (x, cx, cy, r, fill, line, lw) => {
		const p = [];
		for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2 - Math.PI / 2, q = k % 2 ? r * 0.45 : r; p.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); }
		poly(x, p, fill, line, lw);
	};
	const eyes = (x, cx, cy, gap, r) => [-1, 1].forEach((s) => { ell(x, cx + s * gap, cy, r, r * 1.25, OL); ell(x, cx + s * gap - r * 0.3, cy - r * 0.45, r * 0.42, r * 0.42, "#ffffff"); });
	const cheeks = (x, cx, cy, gap, r) => [-1, 1].forEach((s) => ell(x, cx + s * gap, cy, r, r * 0.6, "rgba(255,110,150,0.6)"));

	// ======== ぬいぐるみの描き方(ふちが毛羽立つ・フェルトのつぶつぶ・ぬい目・やわらかい影) ========
	const shadeC = (hex, f) => {
		const n = parseInt(hex.slice(1), 16);
		const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)))));
		return "rgb(" + ch.join(",") + ")";
	};
	let pseed = 1;
	const prnd = () => { pseed = (pseed * 16807) % 2147483647; return (pseed - 1) / 2147483646; };
	// o: { rot, seam(ぬい目), fuzz(毛羽立ち, 既定 true), shadow(影, 既定 true), flat(つぶつぶなし) }
	const plush = (x, cx, cy, rx, ry, col, o) => {
		o = o || {};
		pseed = Math.floor(cx * 31 + cy * 17 + rx * 7) + 1;
		x.save(); x.translate(cx, cy); x.rotate(o.rot || 0);
		const fuzz = o.fuzz !== false;
		// 毛羽立ち(ふちの外に短い毛)
		if (fuzz) {
			const n = Math.floor((rx + ry) * 2.2);
			x.lineCap = "round";
			for (let k = 0; k < n; k++) {
				const a = k / n * Math.PI * 2 + prnd() * 0.05;
				const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry;
				const nl = Math.hypot(Math.cos(a) * ry, Math.sin(a) * rx) || 1;
				const nx = Math.cos(a) * ry / nl, ny = Math.sin(a) * rx / nl;
				const len = 1.5 + prnd() * Math.min(3.5, (rx + ry) * 0.03);
				x.strokeStyle = k % 4 === 0 ? shadeC(col, -0.14) : shadeC(col, -0.04);
				x.lineWidth = 2.4 + prnd() * 1.6;
				x.beginPath(); x.moveTo(ex - nx * 2, ey - ny * 2); x.lineTo(ex + nx * len + (prnd() - 0.5) * 3, ey + ny * len + (prnd() - 0.5) * 3); x.stroke();
			}
		}
		// 本体(やわらかい影つき、左上が明るい)
		if (o.shadow !== false) { x.shadowColor = "rgba(80,40,50,0.32)"; x.shadowBlur = Math.max(6, (rx + ry) * 0.08); x.shadowOffsetY = Math.max(2, ry * 0.05); }
		const g = x.createRadialGradient(-rx * 0.3, -ry * 0.35, Math.min(rx, ry) * 0.1, 0, 0, Math.max(rx, ry) * 1.05);
		g.addColorStop(0, shadeC(col, 0.32)); g.addColorStop(0.55, col); g.addColorStop(1, shadeC(col, -0.2));
		x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); x.fillStyle = g; x.fill();
		x.shadowColor = "rgba(0,0,0,0)"; x.shadowBlur = 0; x.shadowOffsetY = 0;
		// フェルトのつぶつぶ
		if (!o.flat) {
			x.save(); x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); x.clip();
			const m = Math.floor(rx * ry / 18);
			for (let k = 0; k < m; k++) {
				const px = (prnd() * 2 - 1) * rx, py = (prnd() * 2 - 1) * ry;
				x.fillStyle = prnd() < 0.5 ? "rgba(255,255,255,0.16)" : "rgba(90,50,40,0.07)";
				x.beginPath(); x.arc(px, py, 0.8 + prnd() * 1.3, 0, Math.PI * 2); x.fill();
			}
			x.restore();
		}
		// ぬい目
		if (o.seam) {
			x.setLineDash([6, 5]); x.lineWidth = 2; x.strokeStyle = shadeC(col, -0.35);
			x.beginPath(); x.ellipse(0, 0, rx * 0.84, ry * 0.84, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
			x.setLineDash([]);
		}
		x.restore();
	};
	// 手足(はしが丸い棒)をぬいぐるみで描く
	const plushLimb = (x, x1, y1, x2, y2, w, col, o) => {
		const len = Math.hypot(x2 - x1, y2 - y1);
		plush(x, (x1 + x2) / 2, (y1 + y2) / 2, len / 2 + w / 2, w / 2, col, Object.assign({ rot: Math.atan2(y2 - y1, x2 - x1) }, o || {}));
	};
	// ビーズの目
	const bead = (x, cx, cy, r) => {
		ell(x, cx, cy + r * 0.15, r * 1.08, r * 1.1, "rgba(60,30,40,0.25)");
		const g = x.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
		g.addColorStop(0, "#6a5060"); g.addColorStop(1, "#1a0e16");
		x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fillStyle = g; x.fill();
		ell(x, cx - r * 0.35, cy - r * 0.4, r * 0.32, r * 0.26, "rgba(255,255,255,0.95)");
		ell(x, cx + r * 0.35, cy + r * 0.38, r * 0.12, r * 0.12, "rgba(255,255,255,0.6)");
	};
	// 刺しゅう糸の線
	const thread = (x, fn, col, w) => {
		x.save(); x.strokeStyle = col || "#5a2a3a"; x.lineWidth = w || 3.5; x.lineCap = "round"; x.lineJoin = "round";
		x.beginPath(); fn(); x.stroke(); x.restore();
	};
	// フェルトのほっぺ
	const feltCheek = (x, cx, cy, r) => plush(x, cx, cy, r, r * 0.7, "#ffa8c0", { fuzz: false, shadow: false });
