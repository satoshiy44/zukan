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

	// ======== イラストの描き方(太い輪郭線・ベタ塗り・くっきりした影1段) ========
	// 書き割り(厚紙の立て看板)にする前提なので、グラデーションや質感は入れない
	const BLK0 = "#2e2a36";
	const shadeC = (hex, f) => {
		const n = parseInt(hex.slice(1), 16);
		const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f)))));
		return "rgb(" + ch.join(",") + ")";
	};
	// o: { rot, shadow(影, 既定 true), line(輪郭線, 既定 true), lw(線の太さ) }。seam/fuzz/flat は昔のなごりで無視する
	const plush = (x, cx, cy, rx, ry, col, o) => {
		o = o || {};
		x.save(); x.translate(cx, cy); x.rotate(o.rot || 0);
		x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
		const shadow = o.shadow !== false && rx > 10 && ry > 10;
		x.fillStyle = shadow ? shadeC(col, col === BLK0 ? 0.14 : -0.16) : col; x.fill();
		if (shadow) {
			// 右下に三日月形の影が残るように、左上へずらしたベタ塗りを重ねる
			x.save(); x.clip();
			x.beginPath(); x.ellipse(-rx * 0.1, -ry * 0.14, rx * 0.97, ry * 0.95, 0, 0, Math.PI * 2);
			x.fillStyle = col; x.fill();
			x.restore();
		}
		if (o.line !== false) {
			x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
			x.lineWidth = o.lw || Math.max(3, Math.min(6.5, (rx + ry) * 0.045)); x.strokeStyle = OL; x.stroke();
		}
		x.restore();
	};
	// 手足(はしが丸い棒)
	const plushLimb = (x, x1, y1, x2, y2, w, col, o) => {
		const len = Math.hypot(x2 - x1, y2 - y1);
		plush(x, (x1 + x2) / 2, (y1 + y2) / 2, len / 2 + w / 2, w / 2, col, Object.assign({ rot: Math.atan2(y2 - y1, x2 - x1) }, o || {}));
	};
	// 目(黒目に白い光を1つ)
	const bead = (x, cx, cy, r) => {
		ell(x, cx, cy, r, r * 1.15, OL);
		ell(x, cx - r * 0.3, cy - r * 0.4, r * 0.36, r * 0.36, "#ffffff");
	};
	// 線
	const thread = (x, fn, col, w) => {
		x.save(); x.strokeStyle = col || OL; x.lineWidth = (w || 3.5) * 1.15; x.lineCap = "round"; x.lineJoin = "round";
		x.beginPath(); fn(); x.stroke(); x.restore();
	};
	// ほっぺ(線なしのベタ)
	const feltCheek = (x, cx, cy, r) => plush(x, cx, cy, r, r * 0.62, "#ff9ab4", { line: false, shadow: false });
	// 書き割りにする: 白いふち + 外がわに輪郭線。ふちの形(シルエット)は name + "_sil" にも書き出す(板の厚みを描くのに使う)
	const cutout = (name, c, R) => {
		R = R || 7;
		const dil = (r, col) => {
			const [d, dx] = mk(c.width, c.height);
			for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; dx.drawImage(c, Math.cos(a) * r, Math.sin(a) * r); }
			dx.globalCompositeOperation = "source-in"; dx.fillStyle = col; dx.fillRect(0, 0, c.width, c.height);
			return d;
		};
		const [o, ox] = mk(c.width, c.height);
		ox.drawImage(dil(R + 3.5, OL), 0, 0); ox.drawImage(dil(R, "#ffffff"), 0, 0); ox.drawImage(c, 0, 0);
		save(name, o);
		// 板の裏と厚み: ダンボール(クラフト色に、中の波のすじ・ふちの濃い線)
		const back = dil(R + 3.5, "#c99a62"), bx = back.getContext("2d");
		bx.globalCompositeOperation = "source-atop";
		for (let px = 0; px < c.width; px += 7) {
			bx.fillStyle = "rgba(120,80,40,0.22)"; bx.fillRect(px, 0, 2.5, c.height);
			bx.fillStyle = "rgba(255,235,200,0.18)"; bx.fillRect(px + 3.5, 0, 1.5, c.height);
		}
		// 波のすじ(断面)を少し
		bx.strokeStyle = "rgba(110,70,35,0.25)"; bx.lineWidth = 2;
		for (let py = 18; py < c.height; py += 46) {
			bx.beginPath();
			for (let px = 0; px <= c.width; px += 4) bx.lineTo(px, py + Math.sin(px / 7 * Math.PI) * 3);
			bx.stroke();
		}
		// ふち
		const rim = dil(R + 3.5, "#7a5230"), [o2, o2x] = mk(c.width, c.height);
		o2x.drawImage(rim, 0, 0);
		const inner = dil(R + 0.5, "#000");
		const [b2, b2x] = mk(c.width, c.height);
		b2x.drawImage(back, 0, 0); b2x.globalCompositeOperation = "destination-in"; b2x.drawImage(inner, 0, 0);
		o2x.drawImage(b2, 0, 0);
		save(name + "_sil", o2);
	};
