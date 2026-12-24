	// ======== 書き割り(白いふちつきの切り抜き)にする絵 ========
	// まわりに CUTP の余白をつけてから、白いふちと輪郭線をつける(main.ts の CUTP と同じ値にする)
	const CUT_RE = /^(panda_(idle|joy|sad|focus|throw0|throw1)|ele_(idle|joy|hold|sad)|pz_[a-z]+|saisen_box|kuji_box)$/;
	const CUTP = 12;
	for (const k of Object.keys(out)) {
		if (!CUT_RE.test(k)) continue;
		const im = new Image(); im.src = out[k]; await im.decode();
		const [c, x] = mk(im.width + CUTP * 2, im.height + CUTP * 2);
		x.drawImage(im, CUTP, CUTP);
		cutout(k, c, /^(panda|ele)/.test(k) ? 7 : 4.5);
	}
	// 地面に落ちる影(ぼかさないベタの楕円)
	{
		const [c, x] = mk(200, 56);
		ell(x, 100, 28, 96, 24, "rgba(50,25,35,0.3)");
		save("shadow", c);
	}
