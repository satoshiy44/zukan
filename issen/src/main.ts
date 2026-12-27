import { GameMainParameterObject } from "./parameterObject";
import { SCENE_BOXES } from "./scenes";

// ======== ピンチ0.2秒 ========
// 写真の場面のどこかで、急にトラブルが起きる。その瞬間に画面をタップしてピンチを救う。
// 0.2秒以内なら成功(GOOD!!)、遅いと失敗(目玉が飛び出る)。3本勝負で、合計秒数とスコアを競う。
// 事件の前に押す・罠(危なくない変化)で押す・速すぎる(予測)と、フライング。
const W = 1280;
const H = 720;
const ROUNDS = 3;
const INTRO_SEC = 6.5; // はじめの説明
const READY_SEC = 1.6; // 「一本目」の表示(画面は暗い)
const FADE_SEC = 0.35; // 場面がうかび上がる時間
const SHOW_SEC = 3.4; // 1本ごとの結果表示
const LATE_SEC = 2.0; // 事件からこれだけ押さないと「見のがし」
const GOOD_MS = 200; // これ以内なら成功
const ANTICIPATE_MS = 100; // これより速いのは見てからではない(予測のフライング)
const PENALTY_MS = 2000; // フライング・見のがしは、この秒数として合計に入れる
const SE_VOL = 0.9;
const BGM_VOL = 0.35;
const ROUND_NAME = ["一本目", "二本目", "三本目"];
const SCENE_NAME: { [s: string]: string } = {
	"01": "オフィス", "02": "裏庭のバーベキュー", "03": "ダイナー", "04": "結婚式", "05": "美術館", "06": "感謝祭のディナー"
};
const SCENES = Object.keys(SCENE_BOXES).sort();
const EVENTS = ["e01", "e02", "e03", "e04", "e05", "e06", "e07", "e08", "e09", "e10"];
const TRAPS = ["t1", "t2", "t3"];

interface Trap { at: number; key: string; }
type Phase = "intro" | "ready" | "wait" | "lit" | "show" | "result";
// kind: good(成功) / slow(遅い) / foul(フライング) / miss(見のがし)
interface Rec { scene: string; ms: number; kind: string; pts: number; }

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
		assetIds: ["bgm", "se_kan", "se_slash", "se_foul", "se_good", "se_best", "se_drum", "se_result", "se_tick"].concat(imageIds)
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

		// ======== 画面 ========
		scene.append(new g.FilledRect({ scene, cssColor: "#000000", width: W, height: H }));
		// 場面ごとに、背景と切り抜きをまとめた入れ物を作る
		const layers: { [s: string]: g.E } = {};
		const patches: { [s: string]: { [k: string]: g.Sprite } } = {};
		picks.forEach((s) => {
			const e = new g.E({ scene, width: W, height: H });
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
		const titleL = label(fBigY, 120, W / 2, 190, "ピンチ0.2秒");
		const rule1 = label(fW, 40, W / 2, 360, "写真のどこかで、急にトラブルが起きる！");
		const rule2 = label(fY, 40, W / 2, 430, "起きた瞬間に、画面のどこでもタップ！ 0.2秒以内で GOOD!!");
		const rule3 = label(fG, 32, W / 2, 500, "起きる前に押す・危なくない変化で押すと フライング");
		const rule4 = label(fG, 32, W / 2, 555, "3本勝負。合計の秒数とスコアで勝負！");
		const introLs = [titleL, rule1, rule2, rule3, rule4];
		// 結果の文字は画面の下にまとめる(主役の顔にかぶらないように)
		const bigL = label(fBigW, 100, W / 2, H - 185, "");
		const subL = label(fW, 34, W / 2, H - 118, "");
		const timeL = label(fBigW, 56, W / 2, H - 55, "");
		// 「一本目」など、暗い画面で出す文字
		const midL = label(fBigW, 110, W / 2, H / 2 - 30, "");
		const midSubL = label(fW, 40, W / 2, H / 2 + 60, "");
		const topL = new g.Label({ scene, font: fTop, fontSize: 28, text: "", x: 20, y: 12 });
		scene.append(topL);
		const hintL = new g.Label({ scene, font: fTop, fontSize: 28, text: "", x: W - 20, y: 12, anchorX: 1, anchorY: 0 });
		scene.append(hintL);
		const resultEs: g.E[] = [];

		// ======== 状態 ========
		let phase: Phase = "intro";
		let phaseT = 0;
		let tick = 0; // 毎フレーム1ずつふえる(タイムはこれで測る)
		let round = 0;
		let cur = picks[0];
		let ev = "e01";
		let waitSec = 0;
		let traps: Trap[] = [];
		let trapIdx = 0;
		let trapOn = ""; // いま出ている罠
		let trapT = 0;
		let litTick = 0;
		let tapped = false;
		let shakeT = -1;
		const recs: Rec[] = [];

		const fmt = (ms: number): string => (ms / 1000).toFixed(3);
		const ptsOf = (ms: number): number => Math.max(0, 2000 - ms * 5); // 0.2秒で1000点、0.1秒で1500点、0.4秒で0点
		const total = (): number => recs.reduce((a, r) => a + r.pts, 0);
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
			if (good === 3) return "伝説のヒーロー";
			if (good === 2) return "街のヒーロー";
			if (good === 1) return "見習いヒーロー";
			if (recs.every((r) => r.kind === "foul" || r.kind === "miss")) return "うっかりさん";
			return "おしい！";
		};

		const startRound = (): void => {
			phase = "ready"; phaseT = 0;
			if (round > 0) layers[picks[round - 1]].hide();
			cur = picks[round];
			hideAll(cur);
			layers[cur].show();
			setOp(shade, 1); setOp(red, 0);
			clearText();
			setText(midL, ROUND_NAME[round]);
			setText(midSubL, SCENE_NAME[cur]);
			setText(topL, (round + 1) + " / " + ROUNDS + "　" + SCENE_NAME[cur]);
			setOp(topBar, 0.45);
			setText(hintL, "");
			se("drum", 0.8);
		};
		const startWait = (): void => {
			phase = "wait"; phaseT = 0;
			clearText();
			ev = EVENTS[Math.floor(rand() * EVENTS.length)];
			waitSec = 2.4 + rand() * 3.4 + round * 0.6;
			// 罠: 一本目は0〜1個、二本目は1個、三本目は2個
			const n = round === 0 ? (rand() < 0.5 ? 1 : 0) : round;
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
		const record = (r: Rec): void => {
			recs.push(r);
			phase = "show"; phaseT = 0;
			g.game.vars.gameState.score = total();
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
			record({ scene: cur, ms: PENALTY_MS, kind: "foul", pts: 0 });
			setText(timeL, "記録なし(2.000秒あつかい)　+0点");
		};
		const hit = (ms: number): void => {
			tapped = true;
			const pts = ptsOf(ms);
			if (ms <= GOOD_MS) {
				// ピンチを救った: 事件が消えて、主役が親指を立てる
				patches[cur][ev].hide();
				patches[cur].good.show();
				setText(bigL, "GOOD!!");
				bigL.font = fBigY; bigL.invalidate();
				setText(subL, "ナイス！ ピンチを救った！");
				se("slash"); se("best", 0.8);
				record({ scene: cur, ms, kind: "good", pts });
			} else {
				// 間にあわなかった: 主役の目玉が飛び出る
				patches[cur].bad.show();
				shakeT = 0;
				setText(bigL, "OH NO!!");
				bigL.font = fBigR; bigL.invalidate();
				setText(subL, "おそかった…(0.2秒以内で成功)");
				se("foul", 0.8);
				record({ scene: cur, ms, kind: "slow", pts });
			}
			setOp(band, 0.45);
			setText(timeL, fmt(ms) + " 秒　+" + pts + "点");
		};

		const showResult = (): void => {
			phase = "result"; phaseT = 0;
			layers[cur].show();
			setOp(shade, 0.8); setOp(red, 0); setOp(topBar, 0);
			clearText();
			setText(topL, ""); setText(hintL, "");
			se("result");
			const add = (l: g.E): void => {
				l.opacity = 0; l.modified(); resultEs.push(l);
			};
			add(label(fW, 56, W / 2, 70, "結果"));
			const kindName: { [k: string]: string } = { good: "GOOD!!", slow: "OH NO", foul: "フライング", miss: "見のがし" };
			recs.forEach((r, i) => {
				add(label(r.kind === "good" ? fY : fG, 36, W / 2, 160 + i * 56,
					ROUND_NAME[i] + "　" + SCENE_NAME[r.scene] + "　" + fmt(r.ms) + " 秒　" + kindName[r.kind] + "　+" + r.pts + "点"));
			});
			add(label(fW, 44, W / 2, 375, "合計 " + fmt(totalMs()) + " 秒"));
			add(label(fBigY, 100, W / 2, 480, total() + " 点"));
			add(label(fY, 52, W / 2, 600, "称号：" + rank()));
			add(label(fG, 26, W / 2, 680, "フライング・見のがしは 2.000 秒として合計"));
			g.game.vars.gameState.score = total();
		};

		// ======== 入力(画面のどこでもOK) ========
		scene.onPointDownCapture.add(() => {
			if (tapped) return;
			if (phase === "wait" && phaseT >= FADE_SEC) {
				foul(trapOn ? "それは危なくない動き(罠)" : "まだ何も起きていない");
			} else if (phase === "lit") {
				// タップはこのフレームの更新の前に届く。事件が出てからのフレーム数でタイムを出す
				const ms = Math.round((tick + 1 - litTick) * 1000 / fps);
				if (ms < ANTICIPATE_MS) foul("速すぎ(見る前に押した)");
				else hit(ms);
			}
		});

		// ======== 毎フレーム ========
		scene.onUpdate.add(() => {
			tick++;
			phaseT += dt;
			// 失敗のときの画面のゆれ
			if (shakeT >= 0) {
				shakeT += dt;
				const l = layers[cur];
				const a = shakeT < 0.35 ? Math.round(Math.sin(shakeT * 70) * 10 * (1 - shakeT / 0.35)) : 0;
				if (l.x !== a) {
					l.x = a; l.modified();
				}
				if (shakeT >= 0.35) shakeT = -1;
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
					litTick = tick;
					patches[cur][ev].show();
				}
			} else if (phase === "lit") {
				if (phaseT >= LATE_SEC) {
					tapped = true;
					patches[cur].bad.show();
					shakeT = 0;
					setText(bigL, "見のがし…");
					bigL.font = fBigR; bigL.invalidate();
					setText(subL, "ここで起きていました");
					setOp(band, 0.45);
					se("foul", 0.6);
					record({ scene: cur, ms: PENALTY_MS, kind: "miss", pts: 0 });
					setText(timeL, "記録なし(2.000秒あつかい)　+0点");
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
