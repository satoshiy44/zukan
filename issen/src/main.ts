import { GameMainParameterObject } from "./parameterObject";

// ======== 一閃 ========
// 真っ暗な画面が真っ白に光った瞬間にタップする、反射神経の勝負。3本勝負で、いちばん速いタイムを競う。
// 光る前に押す・白以外の光(にせの合図)で押す・光ってから速すぎる(予測)と、フライングでその本は記録なし。
const W = 1280;
const H = 720;
const ROUNDS = 3;
const INTRO_SEC = 6.2; // はじめの説明
const READY_SEC = 1.8; // 「一本目」→「かまえ」
const SHOW_SEC = 3.0; // 1本ごとのタイム表示
const LATE_SEC = 1.5; // 光ってからこれだけ押さないと「見のがし」
const ANTICIPATE_MS = 100; // 光ってからこれより速いのは、光を見てからではない(予測のフライング)
const SE_VOL = 0.9;
const BGM_VOL = 0.4;
const ROUND_NAME = ["一本目", "二本目", "三本目"];
// にせの合図(本物は「画面ぜんぶが真っ白」だけ)
// 0: 灰色に光る / 1: 赤く光る / 2: 白い点がまたたく / 3: チカチカ / 4: 青く光る
const FAKE_KINDS = 5;

interface Fake { at: number; kind: number; x: number; y: number; }
type Phase = "intro" | "ready" | "wait" | "lit" | "show" | "result";
interface Rec { ms: number; note: string; } // ms < 0 は記録なし(note に理由)

export function main(param: GameMainParameterObject): void {
	const scene = new g.Scene({
		game: g.game,
		assetIds: ["bgm", "se_kan", "se_slash", "se_foul", "se_good", "se_best", "se_drum", "se_result", "se_tick"]
	});
	// ランキングモードでは g.game.vars.gameState.score をスコアとして扱う
	g.game.vars.gameState = { score: 0 };
	scene.onLoad.add(() => {
		const fps = g.game.fps;
		const dt = 1 / fps;
		const rand = (): number => param.random.generate();
		const se = (id: string, vol = 1): void => {
			scene.asset.getAudioById("se_" + id).play().changeVolume(vol * SE_VOL);
		};
		const bgm = scene.asset.getAudioById("bgm").play();
		bgm.changeVolume(BGM_VOL);

		// ======== 画面 ========
		const rect = (color: string, w = W, h = H): g.FilledRect => {
			const r = new g.FilledRect({ scene, cssColor: color, width: w, height: h });
			scene.append(r);
			return r;
		};
		rect("#000000");
		// にせの合図(画面ぜんぶ / 小さい点)
		const fakeRect = rect("#444444");
		fakeRect.hide();
		const dot = rect("#ffffff", 22, 22);
		dot.hide();
		// 本物の合図(真っ白)
		const white = rect("#ffffff");
		white.hide();
		// 斬った線
		const slash = new g.FilledRect({
			scene, cssColor: "#000000", width: 1700, height: 10, x: W / 2, y: H / 2, anchorX: 0.5, anchorY: 0.5, angle: -14
		});
		scene.append(slash);
		slash.hide();
		// フライングの赤
		const red = rect("#a01020");
		red.hide();

		// ======== 文字 ========
		const font = (family: string, color: string, stroke = "#000000", sw = 0): g.DynamicFont => new g.DynamicFont({
			game: g.game, fontFamily: family, fontWeight: "bold", size: 96, fontColor: color, strokeColor: stroke, strokeWidth: sw
		});
		const fSerifW = font("serif", "#ffffff");
		const fSansW = font("sans-serif", "#ffffff");
		const fSansG = font("sans-serif", "#8a8a8a");
		const fSansD = font("sans-serif", "#4a4a4a");
		const fSansY = font("sans-serif", "#ffd860");
		const fSansR = font("sans-serif", "#ff4a5a");
		const fSerifY = font("serif", "#ffd860");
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
		const titleL = label(fSerifW, 220, W / 2, 230, "一閃");
		const rule1 = label(fSansW, 40, W / 2, 430, "真っ暗な画面が 真っ白に光ったら すぐタップ！");
		const rule2 = label(fSansG, 32, W / 2, 500, "光る前に押す・白以外の光で押すと フライング");
		const rule3 = label(fSansY, 34, W / 2, 570, "3本勝負。いちばん速いタイムで勝負！");
		const bigL = label(fSerifW, 120, W / 2, 300, "");
		const subL = label(fSansG, 40, W / 2, 420, "");
		const timeL = label(fSansW, 150, W / 2, 300, "");
		const judgeL = label(fSansY, 56, W / 2, 440, "");
		const newL = label(fSansR, 44, W / 2, 530, "");
		const histL = label(fSansD, 28, W / 2, 680, "");
		const roundL = label(fSansD, 28, 80, 40, "");
		const resultEs: g.E[] = [];

		// ======== 状態 ========
		let phase: Phase = "intro";
		let phaseT = 0;
		let tick = 0; // 毎フレーム1ずつふえる(タイムはこれで測る)
		let round = 0;
		let waitSec = 0;
		let fakes: Fake[] = [];
		let fakeIdx = 0;
		let fakeT = -1; // にせの合図を出している時間
		let fakeKind = 0;
		let litTick = 0; // 真っ白になったフレーム
		let tapped = false;
		let showT = 0;
		const recs: Rec[] = [];
		let best = -1;

		const fmt = (ms: number): string => (ms / 1000).toFixed(3);
		const scoreOf = (ms: number): number => (ms < 0 ? 0 : Math.max(1, 1000 - ms));
		const judge = (ms: number): string => {
			if (ms <= 170) return "神速！";
			if (ms <= 210) return "見事！";
			if (ms <= 260) return "よし！";
			if (ms <= 330) return "まずまず";
			return "おそい…";
		};
		const title = (ms: number): string => {
			if (ms < 0) return "無念";
			if (ms <= 150) return "神速の剣聖";
			if (ms <= 180) return "達人";
			if (ms <= 210) return "一流の剣士";
			if (ms <= 250) return "腕利き";
			if (ms <= 300) return "見習い剣士";
			return "修行中";
		};
		const history = (): string => recs.map((r, i) => ROUND_NAME[i] + " " + (r.ms < 0 ? r.note : fmt(r.ms))).join("　　");

		const clearCenter = (): void => {
			[bigL, subL, timeL, judgeL, newL].forEach((l) => setText(l, ""));
		};
		const hideFx = (): void => {
			fakeRect.hide(); dot.hide(); white.hide(); slash.hide(); red.hide();
			white.opacity = 1; red.opacity = 1;
			[white, red].forEach((e) => e.modified());
		};

		const startRound = (): void => {
			phase = "ready"; phaseT = 0;
			hideFx(); clearCenter();
			setText(bigL, ROUND_NAME[round]);
			bigL.opacity = 1; bigL.modified();
			setText(roundL, (round + 1) + " / " + ROUNDS);
			se("drum", 0.8);
		};
		const startWait = (): void => {
			phase = "wait"; phaseT = 0;
			// 待つ時間はばらばら。後の本ほど、にせの合図が多い
			waitSec = 2.2 + rand() * 3.3 + round * 0.8;
			fakes = [];
			const n = round;
			for (let i = 0; i < n; i++) {
				// にせの合図は、本物の 0.7 秒前までのどこか(おたがい 0.6 秒以上はなす)
				for (let tries = 0; tries < 20; tries++) {
					const at = 0.8 + rand() * Math.max(0.1, waitSec - 1.5);
					if (fakes.every((f) => Math.abs(f.at - at) > 0.6)) {
						fakes.push({ at, kind: Math.floor(rand() * FAKE_KINDS), x: 140 + rand() * (W - 280), y: 120 + rand() * (H - 240) });
						break;
					}
				}
			}
			fakes.sort((a, b) => a.at - b.at);
			fakeIdx = 0; fakeT = -1;
			tapped = false;
		};
		const record = (r: Rec): void => {
			recs.push(r);
			phase = "show"; phaseT = 0; showT = 0;
			setText(histL, history());
			if (r.ms >= 0 && (best < 0 || r.ms < best)) {
				const first = best < 0;
				best = r.ms;
				g.game.vars.gameState.score = scoreOf(best);
				if (!first) setText(newL, "最速更新！");
			}
		};
		const foul = (why: string): void => {
			tapped = true;
			hideFx();
			red.show(); red.opacity = 0.9; red.modified();
			clearCenter();
			setText(bigL, "フライング");
			setText(subL, why);
			bigL.opacity = 1; bigL.modified();
			se("foul");
			record({ ms: -1, note: "フライング" });
		};
		const hit = (ms: number): void => {
			tapped = true;
			slash.show(); slash.scaleX = 0; slash.modified();
			se("slash");
			const wasBest = best;
			record({ ms, note: "" });
			setText(timeL, fmt(ms) + " 秒");
			timeL.opacity = 0; timeL.modified();
			setText(judgeL, judge(ms));
			judgeL.opacity = 0; judgeL.modified();
			if (wasBest >= 0 && ms < wasBest) se("best", 0.8); else se("good", 0.7);
		};

		const showResult = (): void => {
			phase = "result"; phaseT = 0;
			hideFx(); clearCenter();
			setText(roundL, ""); setText(histL, "");
			se("result");
			const add = (l: g.E): void => {
				l.opacity = 0; l.modified(); resultEs.push(l);
			};
			add(label(fSerifW, 60, W / 2, 80, "結果"));
			recs.forEach((r, i) => {
				const isBest = r.ms >= 0 && r.ms === best;
				add(label(isBest ? fSansY : fSansG, 40, W / 2, 175 + i * 58,
					ROUND_NAME[i] + "　" + (r.ms < 0 ? r.note : fmt(r.ms) + " 秒") + (isBest ? "　← 最速" : "")));
			});
			add(label(fSansW, 120, W / 2, 420, best < 0 ? "記録なし" : fmt(best) + " 秒"));
			add(label(fSerifY, 64, W / 2, 540, "称号：" + title(best)));
			add(label(fSansG, 34, W / 2, 630, "スコア " + scoreOf(best) + " てん　(1000 − ミリ秒)"));
			g.game.vars.gameState.score = scoreOf(best);
		};

		// ======== 入力 ========
		scene.onPointDownCapture.add(() => {
			if (tapped) return;
			if (phase === "ready" && phaseT >= READY_SEC - 0.6) {
				// 「かまえ」が出たあとに押すのもフライング
				foul("合図の前に押しました");
			} else if (phase === "wait") {
				foul(fakeT >= 0 ? "それは にせの合図" : "合図の前に押しました");
			} else if (phase === "lit") {
				// タップはこのフレームの更新の前に届く。光ってからのフレーム数でタイムを出す
				const ms = Math.round((tick + 1 - litTick) * 1000 / fps);
				if (ms < ANTICIPATE_MS) foul("速すぎ(光を見る前に押した)");
				else hit(ms);
			}
		});

		// ======== 毎フレーム ========
		scene.onUpdate.add(() => {
			tick++;
			phaseT += dt;
			if (phase === "intro") {
				const a = Math.min(1, phaseT / 0.6);
				titleL.opacity = a; titleL.modified();
				[rule1, rule2, rule3].forEach((l, i) => {
					l.opacity = Math.max(0, Math.min(1, (phaseT - 1.0 - i * 0.6) / 0.4)); l.modified();
				});
				if (phaseT >= INTRO_SEC) {
					[titleL, rule1, rule2, rule3].forEach((l) => l.destroy());
					startRound();
				}
			} else if (phase === "ready") {
				// 「一本目」→ うすれて「かまえ」(拍子木の音)
				if (phaseT >= READY_SEC - 0.6 && subL.text !== "かまえ") {
					setText(subL, "かまえ");
					se("kan");
				}
				bigL.opacity = Math.max(0, 1 - Math.max(0, phaseT - 0.9) / 0.5); bigL.modified();
				if (phaseT >= READY_SEC) {
					clearCenter();
					startWait();
				}
			} else if (phase === "wait") {
				// にせの合図
				if (fakeIdx < fakes.length && phaseT >= fakes[fakeIdx].at) {
					const f = fakes[fakeIdx++];
					fakeKind = f.kind; fakeT = 0;
					if (f.kind === 2) {
						dot.x = f.x; dot.y = f.y; dot.modified(); dot.show();
					} else {
						fakeRect.cssColor = f.kind === 1 ? "#8a1020" : f.kind === 4 ? "#284a8a" : "#4a4a4a";
						fakeRect.modified(); fakeRect.show();
					}
				}
				if (fakeT >= 0) {
					fakeT += dt;
					if (fakeKind === 3) {
						// チカチカ(2回)
						const on = Math.floor(fakeT / 0.06) % 2 === 0;
						if (on) fakeRect.show(); else fakeRect.hide();
					}
					if (fakeT >= (fakeKind === 3 ? 0.24 : 0.12)) {
						fakeT = -1; fakeRect.hide(); dot.hide();
					}
				}
				if (phaseT >= waitSec) {
					fakeT = -1; fakeRect.hide(); dot.hide();
					phase = "lit"; phaseT = 0;
					litTick = tick;
					white.show();
				}
			} else if (phase === "lit") {
				if (phaseT >= LATE_SEC) {
					white.hide();
					tapped = true;
					setText(bigL, "見のがし");
					bigL.opacity = 1; bigL.modified();
					se("foul", 0.6);
					record({ ms: -1, note: "見のがし" });
				}
			} else if (phase === "show") {
				showT += dt;
				// 斬る線がのびる → 白がすっと消えて、タイムが出る
				if (slash.visible()) {
					slash.scaleX = Math.min(1, showT / 0.08); slash.modified();
					const fade = Math.max(0, Math.min(1, (showT - 0.35) / 0.35));
					white.opacity = 1 - fade; white.modified();
					slash.opacity = 1 - fade; slash.modified();
					if (fade >= 1) {
						white.hide(); slash.hide();
					}
					const ta = Math.max(0, Math.min(1, (showT - 0.6) / 0.2));
					timeL.opacity = ta; timeL.modified();
					judgeL.opacity = Math.max(0, Math.min(1, (showT - 0.9) / 0.2)); judgeL.modified();
				}
				if (red.visible()) {
					red.opacity = Math.max(0, 0.9 - showT * 1.5); red.modified();
				}
				if (phaseT >= SHOW_SEC) {
					round++;
					if (round >= ROUNDS) showResult(); else startRound();
				}
			} else if (phase === "result") {
				resultEs.forEach((e, i) => {
					const o = Math.max(0, Math.min(1, (phaseT - 0.3 - i * 0.35) / 0.3));
					if (e.opacity !== o) {
						e.opacity = o; e.modified();
					}
				});
			}
		});
	});
	g.game.pushScene(scene);
}
