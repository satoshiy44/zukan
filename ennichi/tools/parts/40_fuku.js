	// ======== 3. 福笑い(たたみの部屋、ゾウの顔) ========
	{
		const [c, x] = mk(1280, 720);
		// かべ(しっくい)とふすま
		x.fillStyle = "#f4ead4"; x.fillRect(0, 0, 1280, 720);
		for (let k = 0; k < 4; k++) {
			rr(x, 40 + k * 300, 40, 290, 420, 4, "#fff6e4", "#8a5a30", 8);
			x.strokeStyle = "rgba(200,160,100,0.35)"; x.lineWidth = 3;
			for (let m = 0; m < 3; m++) { x.beginPath(); x.moveTo(60 + k * 300, 120 + m * 120); x.quadraticCurveTo(185 + k * 300, 90 + m * 120, 310 + k * 300, 130 + m * 120); x.stroke(); }
			ell(x, 300 + k * 300, 250, 10, 18, "#c8a060", "#8a5a30", 3);
		}
		// たたみ
		x.fillStyle = "#c8d088"; x.fillRect(0, 460, 1280, 260);
		for (let k = 0; k < 6; k++) { rr(x, k * 230 - 40, 460, 230, 260, 0, k % 2 ? "#c0c880" : "#ccd490", "#9aa060", 4); }
		x.fillStyle = "#3a5a3a"; x.fillRect(0, 456, 1280, 12);
		// かがみもち
		const km = (bx, by) => {
			rr(x, bx - 60, by + 40, 120, 40, 6, "#f4f0e0", OL, 4);
			ell(x, bx, by + 30, 66, 24, "#ffffff", OL, 4); ell(x, bx, by, 50, 22, "#ffffff", OL, 4);
			ell(x, bx, by - 26, 22, 18, "#ffa020", OL, 4); ell(x, bx + 6, by - 44, 10, 5, "#3a9a3a", OL, 2, -0.5);
		};
		km(1130, 520);
		// 紅白のまく
		for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? "#ff4a5a" : "#ffffff"; x.fillRect(i * 40, 0, 40, 34); }
		x.strokeStyle = OL; x.lineWidth = 4; x.strokeRect(-2, 34, 1284, 1);
		save("fuku_bg", c);
	}
	// ゾウの顔(目・鼻・口のない、のっぺらぼう)。顔のまん中は (300, 290)
	const FACE = 300, FY = 290;
	{
		const [c, x] = mk(600, 560);
		[-1, 1].forEach((k) => {
			plush(x, FACE + k * 190, FY, 110, 140, ELE, { seam: true, rot: k * 0.15 });
			plush(x, FACE + k * 196, FY + 4, 76, 104, PINK, { fuzz: false, shadow: false, rot: k * 0.15 });
		});
		plush(x, FACE, FY, 170, 160, ELE, { seam: true });
		[-1, 1].forEach((k) => feltCheek(x, FACE + k * 112, FY + 52, 26));
		save("face_base", c);
	}
	// パーツ(それぞれの絵のまん中が、正解の位置にくる)
	{
		const [c, x] = mk(110, 100);
		thread(x, () => { x.moveTo(22, 24); x.quadraticCurveTo(55, 6, 88, 24); }, BLK, 7);
		bead(x, 55, 62, 22);
		save("pt_eye", c);
	}
	{
		const [c, x] = mk(150, 250);
		plushLimb(x, 75, 20, 72, 150, 64, ELE, { fuzz: false });
		plushLimb(x, 72, 150, 100, 220, 50, ELE, { fuzz: false });
		for (let k = 0; k < 5; k++) thread(x, () => { x.moveTo(52, 60 + k * 30); x.quadraticCurveTo(74, 66 + k * 30, 96, 60 + k * 30); }, ELE_D, 3);
		ell(x, 104, 232, 14, 8, ELE_D, OL, 2, 0.6);
		save("pt_trunk", c);
	}
	{
		const [c, x] = mk(170, 100);
		x.beginPath(); x.moveTo(30, 30); x.quadraticCurveTo(85, 100, 140, 30); x.quadraticCurveTo(85, 50, 30, 30); x.closePath();
		x.fillStyle = "#c83a5a"; x.fill(); x.lineWidth = 5; x.strokeStyle = OL; x.stroke();
		ell(x, 85, 60, 22, 10, "#ff8aa0");
		[-1, 1].forEach((k) => plush(x, 85 + k * 70, 40, 12, 26, "#fff8e8", { fuzz: false, rot: k * 0.4 }));
		save("pt_mouth", c);
	}
