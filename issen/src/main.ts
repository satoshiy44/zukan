import { GameMainParameterObject } from "./parameterObject";
import { SCENE_BOXES } from "./scenes";

// ======== ピンチ1秒 ========
// 写真の場面のどこかで、急にトラブルが起きる。その瞬間に画面をタップしてピンチを救う。
// 1秒以内なら成功(GOOD!!)、遅いと失敗(目玉が飛び出る)。999,999点から、かかった時間に比例して減点。
// 事件の前に押す・罠(危なくない変化)で押す・速すぎる(予測)と、フライング。
const W = 1280;
const H = 720;
const ROUNDS = 3;
const INTRO_SEC = 6.5; // はじめの説明
const READY_SEC = 1.6; // 「一本目」の表示(画面は暗い)
const FADE_SEC = 0.35; // 場面がうかび上がる時間
const SHOW_SEC = 3.4; // 1本ごとの結果表示
const LATE_SEC = 1.0; // 事件からこれだけ押さないと「見のがし」(最大の減点)
const GOOD_MS = 1000; // これ以内なら成功
const TAP_LAG_MS = 50; // 画面がタッチを感じとるまでの遅れの分、タイムから引く
const ANTICIPATE_MS = 100; // これより速いのは見てからではない(予測のフライング)
const PENALTY_MS = 1000; // フライング・見のがしは、この秒数として合計に入れる
const START_SCORE = 999999; // 持ち点。ここから減点していく
const MAX_LOSS = 333333; // 1本で引かれる最大の点(1秒・フライング・見のがし)
const SE_VOL = 0.9;
const ZOOM = 1.35; // 変化した場所へのズームの倍率(少しだけ)
const ZOOM_SEC = 0.6; // ズームにかける時間
const BGM_VOL = 0.5;
const ROUND_NAME = ["一本目", "二本目", "三本目"];
const SCENE_NAME: { [s: string]: string } = {
	"01": "オフィス", "02": "裏庭のバーベキュー", "03": "ダイナー", "04": "結婚式", "05": "美術館", "06": "感謝祭のディナー"
};
const comma0 = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const SCENES = Object.keys(SCENE_BOXES).sort();
const EVENTS = ["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10"];
const TRAPS = ["t1", "t2", "t3"];

interface Trap { at: number; key: string; }
type Phase = "intro" | "ready" | "wait" | "lit" | "show" | "result";
// kind: good(成功) / slow(遅い) / foul(フライング) / miss(見のがし)
interface Rec { scene: string; ms: number; kind: string; loss: number; }

export function main(param: GameMainParameterObject): void {
	const rand = (): number => param.random.generate();
	// 3本ぶんの場面を先に決めて、その画像だけを読みこむ(読みこみを軽くする)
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
			"bgm", "se_kan", "se_slash", "se_foul", "se_good", "se_best", "se_round", "se_start", "se_result", "se_tick"].concat(imageIds)
	});
	// ランキングモードでは g.game.vars.gameState.score をスコアとして扱う
	g.game.vars.gameState = { score: 0 };
	scene.onLoad.add(() => {
		const fps = g.game.fps;
		const dt = 1 / fps;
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
		const red = new g.FilledRect({ scene, cssColor: "#c01020", width: W, height: H, opacity: 0 });
		scene.append(red);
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
		const titleL = label(fBigY, 120, W / 2, 190, "ピンチ1秒");
		const rule1 = label(fW, 40, W / 2, 360, "写真のどこかで、急にトラブルが起きる！");
		const rule2 = label(fY, 40, W / 2, 430, "起きた瞬間に、画面のどこでもタップ！ 1秒以内で GOOD!!");
		const rule3 = label(fG, 32, W / 2, 500, "速いほど減点が少ない。起きる前に押すと フライング");
		const rule4 = label(fG, 32, W / 2, 555, "持ち点 999,999。おそいほど減点、1秒こえると -333,333！");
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
		// 左上の持ち点と、引かれた点
		const fScore = font("#ffe040", "#000000", 8);
		const scoreL = new g.Label({ scene, font: fScore, fontSize: 56, text: comma0(START_SCORE), x: 18, y: 54 });
		scene.append(scoreL);
		const lossL = new g.Label({ scene, font: fBigR, fontSize: 40, text: "", x: 24, y: 116, opacity: 0 });
		scene.append(lossL);
		let lossT = -1;
		const resultEs: g.E[] = [];

		// ======== 状態 ========
		let phase: Phase = "intro";
		let phaseT = 0;
		let round = 0;
		let cur = picks[0];
		let ev = "e01";
		let waitSec = 0;
		let traps: Trap[] = [];
		let trapIdx = 0;
		let trapOn = ""; // いま出ている罠
		let trapT = 0;
		// 変化が出た時刻(実際の時計)。コマ数で数えると、処理がつまったときに実際より早く進むことがあるため
		let litAt = 0;
		// ブラウザでは performance.now()(タップの timeStamp と同じ時計)を使う
		const perf = typeof window !== "undefined" && window.performance ? window.performance : null;
		const now = (): number => (perf ? perf.now() : Date.now());
		// ゲームエンジン経由のタップは、届くまでに遅れがある(0.1〜0.2秒)。
		// ブラウザがタップを受け取った時刻を直接記録して、タイムはその時刻で測る
		let domTapAt = -1; // まだ判定に使っていない、いちばん早いタップの時刻
		const useDom = !!perf && typeof window !== "undefined";
		if (useDom) {
			const onTap = (e: TapEventLike): void => {
				const t = e.timeStamp > 0 && e.timeStamp <= now() + 5 ? e.timeStamp : now();
				if (domTapAt < 0) domTapAt = t;
			};
			window.addEventListener("pointerdown", onTap, { capture: true, passive: true });
		}
		// タップを判定する(t はタップした時刻)
		const judgeTap = (t: number): void => {
			if (tapped) return;
			if (phase === "wait" && phaseT >= FADE_SEC) {
				foul(trapOn ? "それは危なくない動き(罠)" : "まだ何も起きていない");
			} else if (phase === "lit") {
				if (t < litAt) {
					foul("まだ何も起きていない");
					return;
				}
				const raw = t - litAt;
				if (raw < ANTICIPATE_MS) {
					foul("速すぎ(見る前に押した)");
					return;
				}
				hit(Math.min(PENALTY_MS, Math.max(0, Math.round(raw - TAP_LAG_MS))));
			}
		};
		let tapped = false;
		let shakeT = -1;
		let zoomT = -1; // 変化した場所へのズーム
		let zoomBox: number[] = [0, 0, W, H];
		const recs: Rec[] = [];

		const fmt = (ms: number): string => (ms / 1000).toFixed(3);
		// 減点: かかった時間に比例。1秒で 333333 点(0.3秒なら 100000 点)
		const lossOf = (ms: number): number => Math.min(MAX_LOSS, Math.round(ms * MAX_LOSS / (LATE_SEC * 1000)));
		let score = START_SCORE;
		let shown = START_SCORE; // 表示中の点(減っていく動き)
		const comma = comma0;
		const totalMs = (): number => recs.reduce((a, r) => a + r.ms, 0);
		const hideAll = (s: string): void => {
			Object.keys(patches[s]).forEach((k) => patches[s][k].hide());
		};
		const clearText = (): void => {
			[bigL, subL, timeL, midL, midSubL].forEach((l) => setText(l, ""));
			setOp(band, 0);
		};
		const rank = (): string => {
			const good = recs.filter((r) => r.kind === "good").length;
			if (score >= 800000) return "伝説のヒーロー";
			if (good >= 2 || score >= 600000) return "街のヒーロー";
			if (good === 1 || score >= 400000) return "見習いヒーロー";
			if (recs.every((r) => r.kind === "foul" || r.kind === "miss")) return "うっかりさん";
			return "おしい！";
		};

		const startRound = (): void => {
			phase = "ready"; phaseT = 0;
			if (round > 0) layers[picks[round - 1]].hide();
			cur = picks[round];
			hideAll(cur);
			// 画像は初めて表示するときに読みこみ(デコード)の時間がかかり、変化が遅れて見えることがある。
			// 黒い幕(shade)の下で、この場面の切り抜きを全部いちど描いておく
			Object.keys(patches[cur]).forEach((k) => patches[cur][k].show());
			layers[cur].show();
			zoomT = -1; shakeT = -1;
			placeLayer(1, 0);
			setOp(shade, 1); setOp(red, 0);
			clearText();
			setText(midL, ROUND_NAME[round]);
			setText(midSubL, SCENE_NAME[cur]);
			setText(topL, (round + 1) + " / " + ROUNDS + "　" + SCENE_NAME[cur]);
			setOp(topBar, 0.45);
			setText(hintL, "");
			se("round", 0.8);
		};
		const startWait = (): void => {
			phase = "wait"; phaseT = 0;
			hideAll(cur);
			clearText();
			ev = EVENTS[Math.floor(rand() * EVENTS.length)];
			waitSec = 2.4 + rand() * 3.4 + round * 0.6;
			// 罠: 一本目は0〜1個、二本目は1個、三本目は2個
			const n = 0; // 罠はなし(1本につき変化は1回だけ)
			const ks = TRAPS.slice();
			traps = [];
			for (let i = 0; i < n; i++) {
				const key = ks.splice(Math.floor(rand() * ks.length), 1)[0];
				for (let tries = 0; tries < 20; tries++) {
					const at = 0.9 + rand() * Math.max(0.1, waitSec - 2.2);
					if (traps.every((t) => Math.abs(t.at - at) > 1.4)) {
						traps.push({ at, key });
						break;
					}
				}
			}
			traps.sort((a, b) => a.at - b.at);
			trapIdx = 0; trapOn = "";
			tapped = false;
			setText(hintL, "何か起きたら タップ！");
			se("kan", 0.7);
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
		const startZoom = (): void => {
			zoomBox = SCENE_BOXES[cur][ev];
			zoomT = 0;
		};
		const record = (r: Rec): void => {
			recs.push(r);
			phase = "show"; phaseT = 0;
			// タップした瞬間に減点
			score = Math.max(0, score - r.loss);
			g.game.vars.gameState.score = score;
			setText(lossL, "-" + comma(r.loss));
			lossT = 0; setOp(lossL, 1);
			setText(hintL, "");
		};
		const foul = (why: string): void => {
			tapped = true;
			setOp(red, 0.55);
			shakeT = 0;
			setText(bigL, "フライング！");
			setText(subL, why);
			setOp(band, 0.55);
			se("foul");
			record({ scene: cur, ms: PENALTY_MS, kind: "foul", loss: MAX_LOSS });
			setText(timeL, "-" + comma(MAX_LOSS) + " 点");
		};
		const hit = (ms: number): void => {
			tapped = true;
			const loss = lossOf(ms);
			if (ms <= GOOD_MS) {
				// ピンチを救った: 事件が消えて、主役が親指を立てる
				patches[cur][ev].hide();
				patches[cur].good.show();
				setText(bigL, "GOOD!!");
				bigL.font = fBigY; bigL.invalidate();
				setText(subL, "ナイス！ ピンチを救った！");
				se("slash"); se("good", 0.8);
				record({ scene: cur, ms, kind: "good", loss });
				startZoom();
			} else {
				// 間にあわなかった: 主役の目玉が飛び出る
				patches[cur].bad.show();
				shakeT = 0;
				setText(bigL, "OH NO!!");
				bigL.font = fBigR; bigL.invalidate();
				setText(subL, "おそかった…(1秒以内で GOOD!!)");
				se("foul", 0.8);
				record({ scene: cur, ms, kind: "slow", loss });
				startZoom();
			}
			setOp(band, 0.45);
			setText(timeL, fmt(ms) + " 秒　-" + comma(loss) + " 点");
		};

		const showResult = (): void => {
			phase = "result"; phaseT = 0;
			layers[cur].show();
			setOp(shade, 0.8); setOp(red, 0); setOp(topBar, 0);
			clearText();
			setText(topL, ""); setText(hintL, ""); setText(scoreL, ""); setText(lossL, "");
			se("result");
			const add = (l: g.E): void => {
				l.opacity = 0; l.modified(); resultEs.push(l);
			};
			add(label(fW, 56, W / 2, 70, "結果"));
			const kindName: { [k: string]: string } = { good: "GOOD!!", slow: "OH NO", foul: "フライング", miss: "OH NO" };
			recs.forEach((r, i) => {
				add(label(r.kind === "good" ? fY : fG, 36, W / 2, 160 + i * 56,
					ROUND_NAME[i] + "　" + SCENE_NAME[r.scene] + "　" + fmt(r.ms) + " 秒　" + kindName[r.kind] + "　-" + comma(r.loss) + "点"));
			});
			add(label(fW, 44, W / 2, 375, "合計 " + fmt(totalMs()) + " 秒"));
			add(label(fBigY, 100, W / 2, 480, comma(score) + " 点"));
			add(label(fY, 52, W / 2, 600, "称号：" + rank()));
			add(label(fG, 26, W / 2, 680, "999,999点から減点。1秒をこえる・フライングは -333,333点"));
			g.game.vars.gameState.score = score;
		};

		// ======== 入力(画面のどこでもOK) ========
		// ブラウザの時刻が使えないときだけ、ゲームエンジンのタップで判定する
		scene.onPointDownCapture.add(() => {
			if (!useDom) judgeTap(now());
		});

		// ======== 毎フレーム ========
		scene.onUpdate.add(() => {
			// ブラウザで受け取ったタップを判定(時間切れの判定より先に)
			if (domTapAt >= 0) {
				const t = domTapAt;
				domTapAt = -1;
				if (phase === "wait" || phase === "lit") judgeTap(t);
			}
			phaseT += dt;
			// 左上の点: 実際の点まで、すばやく減っていく
			if (shown !== score) {
				shown = Math.max(score, shown - Math.max(1, Math.ceil((shown - score) * 0.18)));
			}
			if (phase !== "result") setText(scoreL, comma(shown));
			if (lossT >= 0) {
				lossT += dt;
				lossL.y = 116 + lossT * 20; lossL.modified();
				setOp(lossL, Math.max(0, 1 - Math.max(0, lossT - 1.4) / 0.4));
				if (lossT >= 1.8) lossT = -1;
			}
			// 失敗のときの画面のゆれと、変化した場所へのズーム
			if (shakeT >= 0 || zoomT >= 0) {
				let a = 0;
				if (shakeT >= 0) {
					shakeT += dt;
					a = shakeT < 0.35 ? Math.round(Math.sin(shakeT * 70) * 10 * (1 - shakeT / 0.35)) : 0;
					if (shakeT >= 0.35) shakeT = -1;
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
				if (phaseT >= READY_SEC) startWait();
			} else if (phase === "wait") {
				setOp(shade, Math.max(0, 1 - phaseT / FADE_SEC));
				// 罠(危なくない変化)を少しのあいだ出す
				if (trapIdx < traps.length && phaseT >= traps[trapIdx].at) {
					trapOn = traps[trapIdx++].key;
					trapT = 0;
					patches[cur][trapOn].show();
				}
				if (trapOn) {
					trapT += dt;
					if (trapT >= 1.0) {
						patches[cur][trapOn].hide();
						trapOn = "";
					}
				}
				if (phaseT >= waitSec) {
					if (trapOn) {
						patches[cur][trapOn].hide(); trapOn = "";
					}
					// 事件が起きる(音は鳴らさない。目だけで勝負)
					phase = "lit"; phaseT = 0;
					litAt = now();
					patches[cur][ev].show();
				}
			} else if (phase === "lit") {
				if (now() - litAt >= LATE_SEC * 1000 + TAP_LAG_MS) {
					tapped = true;
					patches[cur].bad.show();
					shakeT = 0;
					setText(bigL, "OH NO!!");
					bigL.font = fBigR; bigL.invalidate();
					setText(subL, "間にあわなかった…ここで起きていました");
					setOp(band, 0.45);
					se("foul", 0.6);
					record({ scene: cur, ms: PENALTY_MS, kind: "miss", loss: MAX_LOSS });
					startZoom();
					setText(timeL, "1秒をすぎた　-" + comma(MAX_LOSS) + " 点");
				}
			} else if (phase === "show") {
				setOp(red, Math.max(0, red.opacity - dt * 1.2));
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
