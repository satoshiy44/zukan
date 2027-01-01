import { GameMainParameterObject } from "./parameterObject";
import { PINCH } from "./pinch";
import { SCENE_BOXES } from "./scenes";

// ======== 神速反射でピンチを救え！ ========
// 各本のはじめにゴングが鳴り、「バシッ！」という音とともに写真のどこか1か所が変わる。
// その瞬間から左上の持ち点がどんどん減っていく。変わったところをタップすると減点が止まる。
// ちがう場所をタップしても反応しない。3秒で見つからないと、ブザーで時間切れ。
const W = 1280;
const H = 720;
const ROUNDS = 5;
const INTRO_SEC = 6.5; // はじめの説明
const READY_SEC = 1.4; // 「一本目」の表示(画面は暗い)
const FADE_SEC = 0.35; // 場面がうかび上がる時間(同時にゴング)
const SHOW_SEC = 3.0; // 1本ごとの結果表示
const LIMIT_SEC = 3.0; // 変化してからこれだけ見つけられないと時間切れ
const FAST_LOSS = 200000; // 変化してから最初の1秒で減る点(大きめ)
const SLOW_PER_SEC = 25000; // そのあと1秒ごとに減る点(ゆっくりめ)
const START_SCORE = 999999; // 持ち点。ここから減っていく
const MAX_LOSS = 250000; // 時間切れ(3秒)のときに1本で減る点
const HIT_PAD = 36; // 変わった場所のまわりに足す、当たりの余白
const TAP_LAG_MS = 50; // 画面がタッチを感じとるまでの遅れの分、タイムから引く
const ENGINE_LAG_MS = 120; // ブラウザの時刻が使えないときに、エンジン経由のタップから引く遅れ
const SE_VOL = 0.9;
const ZOOM = 1.35; // 変化した場所へのズームの倍率(少しだけ)
const ZOOM_SEC = 0.6; // ズームにかける時間
const BGM_VOL = 0.5;
const ROUND_NAME = ["一本目", "二本目", "三本目", "四本目", "五本目"];
const SCENE_NAME: { [s: string]: string } = {
	"01": "オフィス", "02": "裏庭のバーベキュー", "03": "ダイナー", "04": "結婚式", "05": "美術館", "06": "感謝祭のディナー"
};
const comma = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const SCENES = Object.keys(SCENE_BOXES).sort();
const EVENTS = ["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10"];

type Phase = "intro" | "ready" | "appear" | "lit" | "show" | "result";
// kind: good(見つけた) / miss(時間切れ)
interface Rec { scene: string; ms: number; kind: string; loss: number; }

export function main(param: GameMainParameterObject): void {
	const rand = (): number => param.random.generate();
	// 5本ぶんの場面を先に決めて、その画像だけを読みこむ(読みこみを軽くする)
	const pool = SCENES.slice();
	const picks: string[] = [];
	for (let i = 0; i < ROUNDS; i++) {
		picks.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
	}
	const imageIds: string[] = [];
	picks.forEach((s) => {
		imageIds.push("s" + s + "_bg");
		Object.keys(SCENE_BOXES[s]).forEach((k) => imageIds.push("s" + s + "_" + k));
	});
	const scene = new g.Scene({
		game: g.game,
		assetIds: [
			"bgm", "se_gong", "se_bash", "se_slash", "se_foul", "se_good", "se_round", "se_start", "se_result"
		].concat(imageIds)
	});
	// ランキングモードでは g.game.vars.gameState.score をスコアとして扱う
	g.game.vars.gameState = { score: 0 };
	scene.onLoad.add(() => {
		const dt = 1 / g.game.fps;
		const se = (id: string, vol = 1): void => {
			scene.asset.getAudioById("se_" + id).play().changeVolume(vol * SE_VOL);
		};
		const bgm = scene.asset.getAudioById("bgm").play();
		bgm.changeVolume(BGM_VOL);
		se("start", 0.9);

		// ======== 画面 ========
		scene.append(new g.FilledRect({ scene, cssColor: "#000000", width: W, height: H }));
		// 場面ごとに、背景と切り抜きをまとめた入れ物を作る
		const layers: { [s: string]: g.E } = {};
		const patches: { [s: string]: { [k: string]: g.Sprite } } = {};
		picks.forEach((s) => {
			const e = new g.E({ scene, width: W, height: H, anchorX: 0, anchorY: 0 });
			e.append(new g.Sprite({ scene, src: scene.asset.getImageById("s" + s + "_bg") }));
			patches[s] = {};
			Object.keys(SCENE_BOXES[s]).forEach((k) => {
				const b = SCENE_BOXES[s][k];
				const sp = new g.Sprite({ scene, src: scene.asset.getImageById("s" + s + "_" + k), x: b[0], y: b[1] });
				sp.hide();
				e.append(sp);
				patches[s][k] = sp;
			});
			e.hide();
			scene.append(e);
			layers[s] = e;
		});
		// 場面の上にかける黒(フェードと、説明中の暗さ)
		const shade = new g.FilledRect({ scene, cssColor: "#000000", width: W, height: H, opacity: 1 });
		scene.append(shade);
		// 文字の帯
		const band = new g.FilledRect({ scene, cssColor: "#000000", width: W, height: 250, y: H - 250, opacity: 0 });
		scene.append(band);
		const topBar = new g.FilledRect({ scene, cssColor: "#000000", width: W, height: 52, opacity: 0 });
		scene.append(topBar);

		// ======== 文字 ========
		const font = (color: string, stroke = "#000000", sw = 0): g.DynamicFont => new g.DynamicFont({
			game: g.game, fontFamily: "sans-serif", fontWeight: "bold", size: 96, fontColor: color, strokeColor: stroke, strokeWidth: sw
		});
		const fW = font("#ffffff");
		const fG = font("#b0b0b0");
		const fY = font("#ffd860");
		const fBigY = font("#ffe040", "#3a2000", 10);
		const fBigR = font("#ff4050", "#2a0008", 10);
		const fBigW = font("#ffffff", "#000000", 10);
		const fTop = font("#ffffff", "#000000", 5);
		const label = (f: g.Font, size: number, x: number, y: number, text: string): g.Label => {
			const l = new g.Label({ scene, font: f, fontSize: size, text, x, y, anchorX: 0.5, anchorY: 0.5 });
			scene.append(l);
			return l;
		};
		const setText = (l: g.Label, t: string): void => {
			if (l.text !== t) {
				l.text = t; l.invalidate();
			}
		};
		const setOp = (e: g.E, o: number): void => {
			if (e.opacity !== o) {
				e.opacity = o; e.modified();
			}
		};
		const titleL = label(fBigY, 96, W / 2, 200, "神速反射でピンチを救え！");
		const rule1 = label(fW, 40, W / 2, 360, "ゴングのあと「バシッ！」と、写真のどこかが変わる！");
		const rule2 = label(fY, 40, W / 2, 430, "変わったところを、すばやくタップ！");
		const rule3 = label(fG, 32, W / 2, 500, "変わった瞬間から、時間が進んで点がどんどん減っていく");
		const rule4 = label(fG, 32, W / 2, 555, "変わってから3秒で見つからないと、時間切れ(-250,000点)");
		const introLs = [titleL, rule1, rule2, rule3, rule4];
		// 結果の文字は画面の下にまとめる(主役の顔にかぶらないように)
		const bigL = label(fBigW, 100, W / 2, H - 185, "");
		const subL = label(fW, 34, W / 2, H - 118, "");
		const timeL = label(fBigW, 56, W / 2, H - 55, "");
		// 「一本目」など、暗い画面で出す文字
		const midL = label(fBigW, 110, W / 2, H / 2 - 30, "");
		const midSubL = label(fW, 40, W / 2, H / 2 + 60, "");
		const topL = new g.Label({ scene, font: fTop, fontSize: 28, text: "", x: W / 2, y: 12, anchorX: 0.5, anchorY: 0 });
		scene.append(topL);
		const hintL = new g.Label({ scene, font: fTop, fontSize: 28, text: "", x: W - 20, y: 12, anchorX: 1, anchorY: 0 });
		scene.append(hintL);
		// 左上の持ち点と、この本で減っている点
		const fScore = font("#ffe040", "#000000", 8);
		const scoreL = new g.Label({ scene, font: fScore, fontSize: 56, text: comma(START_SCORE), x: 18, y: 54 });
		scene.append(scoreL);
		const lossL = new g.Label({ scene, font: fBigR, fontSize: 40, text: "", x: 24, y: 116 });
		scene.append(lossL);
		// ゴングからの経過時間
		const clockL = new g.Label({ scene, font: fTop, fontSize: 36, text: "", x: 24, y: 164 });
		scene.append(clockL);
		const resultEs: g.E[] = [];

		// ======== 状態 ========
		let phase: Phase = "intro";
		let phaseT = 0;
		let round = 0;
		let cur = picks[0];
		let ev = "e01";
		let bashAt = 0; // 場面が出てから「バシッ！」までの時間
		let litAt = 0; // 変化が出た時刻(実際の時計)
		let startAt = 0; // 変化が出た時刻(ここから時間と減点が進む)
		let score = START_SCORE; // 前の本までで確定した点
		let shakeT = -1;
		let zoomT = -1; // 変化した場所へのズーム
		let zoomBox: number[] = [0, 0, W, H];
		const recs: Rec[] = [];

		// ブラウザでは performance.now()(タップの timeStamp と同じ時計)を使う
		const perf = typeof window !== "undefined" && window.performance ? window.performance : null;
		const now = (): number => (perf ? perf.now() : Date.now());
		// ゲームエンジン経由のタップは、届くまでに遅れがある(0.1〜0.2秒)。
		// ブラウザがタップを受け取った時刻を直接記録しておき、エンジンのタップ(場所がわかる)と順に組み合わせる
		const domTaps: number[] = [];
		if (perf && typeof window !== "undefined") {
			window.addEventListener("pointerdown", (e: TapEventLike): void => {
				domTaps.push(e.timeStamp > 0 && e.timeStamp <= now() + 5 ? e.timeStamp : now());
				if (domTaps.length > 20) domTaps.shift();
			}, { capture: true, passive: true });
		}
		const tapTime = (): number => {
			// 変化が出る前のタップは使わない
			while (domTaps.length > 0 && domTaps[0] < litAt - 30) domTaps.shift();
			return domTaps.length > 0 ? (domTaps.shift() as number) : now() - ENGINE_LAG_MS;
		};

		const fmt = (ms: number): string => (ms / 1000).toFixed(3);
		// 最初の1秒で 200,000 点、そのあとはゆっくり(3秒で 250,000 点)
		const lossOf = (ms: number): number => {
			const v = ms <= 1000 ? ms * FAST_LOSS / 1000 : FAST_LOSS + (ms - 1000) * SLOW_PER_SEC / 1000;
			return Math.min(MAX_LOSS, Math.max(0, Math.round(v)));
		};
		const elapsedMs = (t: number): number => Math.max(0, t - startAt - TAP_LAG_MS);
		const drain = (): void => {
			const ms = Math.max(0, now() - startAt);
			const loss = lossOf(ms);
			showScore(score - loss, loss);
			setText(clockL, (ms / 1000).toFixed(2) + " 秒");
		};
		const totalMs = (): number => recs.reduce((a, r) => a + r.ms, 0);
		const hideAll = (s: string): void => {
			Object.keys(patches[s]).forEach((k) => patches[s][k].hide());
		};
		const clearText = (): void => {
			[bigL, subL, timeL, midL, midSubL].forEach((l) => setText(l, ""));
			setOp(band, 0);
		};
		const showScore = (v: number, loss: number): void => {
			setText(scoreL, comma(Math.max(0, v)));
			setText(lossL, loss > 0 ? "-" + comma(loss) : "");
		};
		const rank = (): string => {
			if (score >= 850000) return "伝説の名探偵";
			if (score >= 700000) return "名探偵";
			if (score >= 500000) return "見習い探偵";
			if (recs.every((r) => r.kind === "miss")) return "うっかりさん";
			return "おしい！";
		};
		const finish = (): void => {
			g.game.vars.gameState.score = Math.max(0, score);
		};

		const startRound = (): void => {
			phase = "ready"; phaseT = 0;
			if (round > 0) layers[picks[round - 1]].hide();
			cur = picks[round];
			if (circle) {
				circle.destroy(); circle = null;
			}
			hideAll(cur);
			// 画像は初めて表示するときに読みこみ(デコード)の時間がかかり、変化が遅れて見えることがある。
			// 黒い幕(shade)の下で、この場面の切り抜きを全部いちど描いておく
			Object.keys(patches[cur]).forEach((k) => patches[cur][k].show());
			layers[cur].show();
			zoomT = -1; shakeT = -1;
			placeLayer(1, 0);
			setOp(shade, 1);
			clearText();
			setText(midL, ROUND_NAME[round]);
			setText(midSubL, SCENE_NAME[cur]);
			setText(topL, (round + 1) + " / " + ROUNDS + "　" + SCENE_NAME[cur]);
			setOp(topBar, 0.45);
			setText(hintL, "");
			showScore(score, 0);
			setText(clockL, "0.00 秒");
			se("round", 0.8);
		};
		const startAppear = (): void => {
			// 場面が出ると同時にゴング
			phase = "appear"; phaseT = 0;
			hideAll(cur);
			clearText();
			ev = EVENTS[Math.floor(rand() * EVENTS.length)];
			bashAt = FADE_SEC + 2.0 + rand() * 2.5; // 場面が出てから2〜4.5秒後に変わる
			setText(hintL, "変わったところを タップ！");
			se("gong");
		};
		const startLit = (): void => {
			// 「バシッ！」と変わる
			phase = "lit"; phaseT = 0;
			litAt = now();
			startAt = litAt;
			patches[cur][ev].show();
			se("bash");
		};
		// 場面を z 倍にして、変化した場所(zoomBox の中心)に寄せる。画面のはしに黒が出ないようにおさえる
		const placeLayer = (z: number, dx: number): void => {
			const l = layers[cur];
			const cx = (zoomBox[0] + zoomBox[2]) / 2;
			const cy = (zoomBox[1] + zoomBox[3]) / 2;
			// z=1 のときは範囲が 0〜0 なので、もとの位置にもどる
			const x = Math.round(Math.max(W - z * W, Math.min(0, W / 2 - z * cx)) + dx);
			const y = Math.round(Math.max(H - z * H, Math.min(0, H / 2 - z * cy)));
			if (l.x !== x || l.y !== y || l.scaleX !== z) {
				l.x = x; l.y = y; l.scaleX = z; l.scaleY = z; l.modified();
			}
		};
		const endRound = (r: Rec): void => {
			recs.push(r);
			phase = "show"; phaseT = 0;
			score = Math.max(0, score - r.loss);
			finish();
			showScore(score, r.loss);
			setText(clockL, (r.ms / 1000).toFixed(2) + " 秒");
			setText(hintL, "");
			zoomBox = SCENE_BOXES[cur][ev];
			zoomT = 0;
			setOp(band, 0.45);
		};
		const found = (t: number): void => {
			const ms = Math.round(elapsedMs(t));
			const loss = lossOf(ms);
			// ピンチを救った: 変化が元にもどって、主役が親指を立てる
			patches[cur][ev].hide();
			patches[cur].good.show();
			// はやさで呼び方が変わる
			const grade = ms <= 300 ? "MAGNIFICENT!!" : ms <= 400 ? "EXCELLENT!!" : ms <= 500 ? "GREAT!!" : ms <= 1000 ? "GOOD!!" : "OK!";
			setText(bigL, grade);
			bigL.font = fBigY; bigL.invalidate();
			setText(subL, PINCH[cur][EVENTS.indexOf(ev)] + "のを回避！");
			markCircle();
			se("slash"); se("good", 0.8);
			endRound({ scene: cur, ms, kind: "good", loss });
			setText(timeL, fmt(ms) + " 秒　-" + comma(loss) + " 点");
		};
		// 変わっていた場所を赤い丸でかこむ(場面の中に置くので、ズームといっしょに大きくなる)
		let circle: g.E | null = null;
		const markCircle = (): void => {
			const b = SCENE_BOXES[cur][ev];
			const cx = (b[0] + b[2]) / 2;
			const cy = (b[1] + b[3]) / 2;
			const rx = (b[2] - b[0]) / 2 * 1.15 + 16;
			const ry = (b[3] - b[1]) / 2 * 1.15 + 16;
			const e = new g.E({ scene });
			const n = 72;
			for (let i = 0; i < n; i++) {
				const a0 = i / n * Math.PI * 2;
				const a1 = (i + 1) / n * Math.PI * 2;
				const x0 = cx + Math.cos(a0) * rx;
				const y0 = cy + Math.sin(a0) * ry;
				const x1 = cx + Math.cos(a1) * rx;
				const y1 = cy + Math.sin(a1) * ry;
				const len = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) + 3;
				e.append(new g.FilledRect({
					scene, cssColor: "#ff1a2a", width: len, height: 9, x: (x0 + x1) / 2, y: (y0 + y1) / 2,
					anchorX: 0.5, anchorY: 0.5, angle: Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI
				}));
			}
			layers[cur].append(e);
			circle = e;
		};
		const timeUp = (): void => {
			const loss = MAX_LOSS;
			patches[cur].bad.show();
			// 目玉の画像の範囲が広いと変化をかくしてしまうので、変化した切り抜きをいちばん上にする
			const evSp = patches[cur][ev];
			evSp.remove();
			layers[cur].append(evSp);
			markCircle();
			shakeT = 0;
			setText(bigL, "OH NO!!");
			bigL.font = fBigR; bigL.invalidate();
			setText(subL, "時間切れ… ここが変わっていました");
			se("foul", 1.0);
			endRound({ scene: cur, ms: Math.round(now() - startAt), kind: "miss", loss });
			setText(timeL, "-" + comma(loss) + " 点");
		};

		const showResult = (): void => {
			phase = "result"; phaseT = 0;
			layers[cur].show();
			setOp(shade, 0.8); setOp(topBar, 0);
			clearText();
			setText(topL, ""); setText(hintL, ""); setText(scoreL, ""); setText(lossL, ""); setText(clockL, "");
			se("result");
			const add = (l: g.E): void => {
				l.opacity = 0; l.modified(); resultEs.push(l);
			};
			add(label(fW, 56, W / 2, 70, "結果"));
			recs.forEach((r, i) => {
				add(label(r.kind === "good" ? fY : fG, 30, W / 2, 135 + i * 46,
					ROUND_NAME[i] + "　" + SCENE_NAME[r.scene] + "　" + (r.kind === "good" ? fmt(r.ms) + " 秒" : "時間切れ") +
					"　-" + comma(r.loss) + "点"));
			});
			add(label(fW, 40, W / 2, 400, "合計 " + fmt(totalMs()) + " 秒"));
			add(label(fBigY, 96, W / 2, 495, comma(score) + " 点"));
			add(label(fY, 50, W / 2, 605, "称号：" + rank()));
			add(label(fG, 26, W / 2, 680, "999,999点から減点。変わってから見つけるまでの時間で減る"));
			finish();
		};

		// ======== 入力: 変わったところをタップ ========
		scene.onPointDownCapture.add((e) => {
			if (phase !== "lit") return;
			const t = tapTime();
			const b = SCENE_BOXES[cur][ev];
			const p = e.point;
			if (p.x >= b[0] - HIT_PAD && p.x <= b[2] + HIT_PAD && p.y >= b[1] - HIT_PAD && p.y <= b[3] + HIT_PAD) {
				found(t);
			}
			// ちがう場所は反応しない
		});

		// ======== 毎フレーム ========
		scene.onUpdate.add(() => {
			phaseT += dt;
			// ゆれと、変化した場所へのズーム
			if (shakeT >= 0 || zoomT >= 0) {
				let a = 0;
				if (shakeT >= 0) {
					shakeT += dt;
					a = shakeT < 0.3 ? Math.round(Math.sin(shakeT * 70) * 8 * (1 - shakeT / 0.3)) : 0;
					if (shakeT >= 0.3) shakeT = -1;
				}
				let z = 1;
				if (zoomT >= 0) {
					zoomT += dt;
					const k = Math.min(1, zoomT / ZOOM_SEC);
					z = 1 + (ZOOM - 1) * (1 - (1 - k) * (1 - k) * (1 - k));
				}
				placeLayer(z, a);
			}
			if (phase === "intro") {
				// 1枚目の場面をうす暗く見せながら説明
				if (!layers[cur].visible()) layers[cur].show();
				setOp(shade, 0.72);
				introLs.forEach((l, i) => {
					setOp(l, Math.max(0, Math.min(1, (phaseT - 0.2 - i * 0.5) / 0.4)));
				});
				if (phaseT >= INTRO_SEC) {
					introLs.forEach((l) => l.destroy());
					startRound();
				}
			} else if (phase === "ready") {
				if (phaseT >= READY_SEC) startAppear();
			} else if (phase === "appear") {
				setOp(shade, Math.max(0, 1 - phaseT / FADE_SEC));
				if (phaseT >= bashAt) startLit();
			} else if (phase === "lit") {
				// 見つけるまで、時間と点がリアルタイムで進む
				drain();
				if (now() - litAt >= LIMIT_SEC * 1000) timeUp();
			} else if (phase === "show") {
				if (phaseT >= SHOW_SEC) {
					bigL.font = fBigW; bigL.invalidate();
					round++;
					if (round >= ROUNDS) showResult(); else startRound();
				}
			} else if (phase === "result") {
				resultEs.forEach((e, i) => setOp(e, Math.max(0, Math.min(1, (phaseT - 0.3 - i * 0.3) / 0.3))));
			}
		});
	});
	g.game.pushScene(scene);
}
