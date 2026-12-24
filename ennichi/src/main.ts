import { GameMainParameterObject } from "./parameterObject";

// ======== 縁日5番勝負 ========
// 元旦の神社の縁日で、5つの屋台を順番にまわる。金魚すくい → 射的 → さいせんなげ → 羽根つき → おみくじ(合計に倍率)
const W = 1280;
const H = 720;
const INTRO_SEC = 2.6; // はじめのタイトル
const HOWTO_SEC = 2.5; // 各屋台のはじめの説明
const TALLY_SEC = 1.2; // 各屋台のおわりの点数
const RESULT_SEC = 7; // 結果発表(この前に点数を決める)
// ニコ生では読み込みの時間も制限時間に入るので、最後に余裕をとって結果発表が切れないようにする
const MARGIN_SEC = 7;
const SE_VOL = 0.8;
const BGM_VOL = 0.42;

interface StageDef { id: string; name: string; weight: number; how: string[]; }
const STAGES: StageDef[] = [
	{ id: "kingyo", name: "金魚すくい", weight: 14, how: ["タップでポイが横に止まる → もう一度タップで縦に止まってすくう！", "金魚がかたまっている所をねらえ！ 金色の金魚は300点"] },
	{ id: "shateki", name: "射的", weight: 16, how: ["上下するゲージをタップで止めて弾の数を決めよう(15〜30発)", "動きまわる照準が景品にかさなった時にタップで発射！"] },
	{ id: "saisen", name: "さいせんなげ", weight: 14, how: ["画面をなぞってパンダを動かそう。お金は自動で連写！", "ふわふわ動くさいせん箱に入った金額がスコア。ハトとカラスに注意"] },
	{ id: "hane", name: "羽根つき", weight: 18, how: ["羽根が輪にかさなった時にタップで打ち返そう", "とちゅうで速さが変わったり2こ来たりする！ 失敗すると顔にすみ"] },
	{ id: "kuji", name: "おみくじ", weight: 11, how: ["ふき上がるおみくじをタップでつかもう(最後の3枚が有効)", "運勢で合計点に倍率がかかる！ 超大吉なら大逆転"] }
];

// おみくじ: 大凶 凶 平 末吉 小吉 中吉 吉 大吉 超大吉
const KUJI_NAMES = ["大凶", "凶", "平", "末吉", "小吉", "中吉", "吉", "大吉", "超大吉"];
const KUJI_WEIGHT = [16, 18, 16, 15, 13, 10, 7, 4, 1.2];
const KUJI_VALUE = [-3, -1, 0, 1, 2, 3, 4, 6, 10];
const KUJI_SCALE = [1.05, 1.0, 1.0, 0.95, 0.92, 0.9, 0.86, 0.8, 0.74];
const KUJI_SPEED = [0.85, 0.9, 0.95, 1.0, 1.0, 1.05, 1.1, 1.2, 1.35];

// 射的の景品
interface PrizeDef { id: string; pts: number; hp: number; w: number; h: number; }
const PZ: { [k: string]: PrizeDef } = {
	ame: { id: "pz_ame", pts: 100, hp: 2, w: 80, h: 90 },
	caramel: { id: "pz_caramel", pts: 100, hp: 2, w: 74, h: 84 },
	ramune: { id: "pz_ramune", pts: 120, hp: 2, w: 54, h: 110 },
	daruma: { id: "pz_daruma", pts: 300, hp: 5, w: 110, h: 120 },
	kokeshi: { id: "pz_kokeshi", pts: 300, hp: 4, w: 70, h: 130 },
	robot: { id: "pz_robot", pts: 350, hp: 5, w: 96, h: 130 },
	bear: { id: "pz_bear", pts: 800, hp: 10, w: 170, h: 190 },
	game: { id: "pz_game", pts: 900, hp: 11, w: 170, h: 140 },
	kin: { id: "pz_kin", pts: 2000, hp: 15, w: 140, h: 170 }
};
const SHELF_Y = [262, 432, 602];
const SHELF_SET = [
	["ame", "caramel", "kin", "ramune", "ame"],
	["daruma", "kokeshi", "robot", "daruma", "kokeshi"],
	["bear", "robot", "game", "daruma"]
];

const TITLES: [number, string][] = [
	[45000, "縁日の神さま"], [30000, "屋台あらしの伝説"], [20000, "縁日マスター"], [14000, "お祭り番長"],
	[10000, "はっぴが似合うパンダ"], [7000, "わたあめ大好き"], [4000, "迷子のパンダ"], [0, "まだまだ初詣"]
];

interface Fish { x: number; y: number; a: number; v: number; kind: number; school: number; alive: boolean; respawn: number; }
interface Flyer { id: string; x0: number; y0: number; x1: number; y1: number; t: number; dur: number; rot: number; s: number; }
interface Part {
	x: number; y: number; vx: number; vy: number; g: number; life: number; max: number;
	size: number; col: string; img: string; spin: number; rot: number;
}
interface Pop { l: g.Label; life: number; vy: number; scale: number; }
interface Prize {
	def: PrizeDef; x: number; shelf: number; hp: number; shake: number; fall: number; gone: boolean; respawn: number; key: string;
	rise: number;
}
interface Card { kind: number; x: number; y: number; vx: number; vy: number; rot: number; spin: number; alive: boolean; }
interface Fx { kind: string; x: number; y: number; t: number; max: number; s: number; }

const FISH_IMG = ["fish_red", "fish_kohaku", "fish_black", "fish_gold"];
const FISH_PT = [10, 20, 40, 300];
const TANK = { l: 70, t: 100, r: 1210, b: 660 };

class View extends g.E {
	draw: (r: g.Renderer) => void = () => undefined;
	override renderSelf(r: g.Renderer): boolean {
		this.draw(r);
		return true;
	}
}

export function main(param: GameMainParameterObject): void {
	// 書き割り(厚紙の板)にした絵。name + "_sil" に板の厚みのシルエットがある
	const CARD_IDS = [
		"panda_idle", "panda_joy", "panda_sad", "panda_focus", "panda_throw0", "panda_throw1", "ele_idle", "ele_joy", "ele_hold", "ele_sad",
		"pz_ame", "pz_caramel", "pz_ramune", "pz_daruma", "pz_kokeshi", "pz_robot", "pz_bear", "pz_game", "pz_kin", "saisen_box", "kuji_box"
	];
	const imageIds = [
		"keidai_bg", "logo", "chochin_on", "chochin_off", "glow", "rays", "star",
		"panda_idle", "panda_joy", "panda_sad", "panda_focus", "panda_throw0", "panda_throw1", "ele_idle", "ele_joy", "ele_hold", "ele_sad",
		"kingyo_bg", "fish_red", "fish_kohaku", "fish_black", "fish_gold", "poi", "poi_torn", "bowl", "splash",
		"shateki_bg", "aim", "panda_gun", "flash",
		"saisen_bg", "saisen_box", "hato0", "hato1", "karasu0", "karasu1",
		"hane_bg", "hagoita", "hane", "ring", "ink_maru", "ink_batsu", "ink_hige",
		"kuji_bg", "kuji_box", "coin3", "coin4", "coin5", "shadow"
	];
	Object.keys(PZ).forEach((k) => imageIds.push(PZ[k].id));
	CARD_IDS.forEach((id) => imageIds.push(id + "_sil"));
	for (let i = 0; i < 9; i++) imageIds.push("kuji" + i);
	const seIds = [
		"tap", "lock", "scoop", "catch", "gold", "gauge", "gaugemax", "shot", "hit", "fall", "get", "place", "perfect", "good",
		"coin", "suzu", "clatter",
		"whiff", "hane", "ink", "grab", "bad", "roll", "mult", "count", "start", "end", "finish", "cheer"
	];
	const scene = new g.Scene({ game: g.game, assetIds: imageIds.concat(seIds.map((s) => "se_" + s), ["bgm"]) });
	let time = 100;
	if (param.sessionParameter.totalTimeLimit) time = param.sessionParameter.totalTimeLimit;
	// ランキングモードでは g.game.vars.gameState.score をスコアとして扱う
	g.game.vars.gameState = { score: 0 };

	scene.onLoad.add(() => {
		const dt = 1 / g.game.fps;
		const rand = (): number => param.random.generate();
		const img = (id: string): g.ImageAsset => scene.asset.getImageById(id);
		const surf: { [id: string]: g.Surface } = {};
		imageIds.forEach((id) => {
			surf[id] = g.SurfaceUtil.asSurface(img(id))!;
		});
		const se = (id: string, vol = 0.6): void => {
			scene.asset.getAudioById("se_" + id).play().changeVolume(vol * SE_VOL);
		};
		const bgm = scene.asset.getAudioById("bgm").play();
		bgm.changeVolume(BGM_VOL);

		// ======== 時間わり ========
		// 遊ぶ時間の合計を、5つの屋台に重みでわける
		const fixed = INTRO_SEC + STAGES.length * (HOWTO_SEC + TALLY_SEC) + RESULT_SEC + MARGIN_SEC;
		const wsum = STAGES.reduce((a, s) => a + s.weight, 0);
		const playTotal = Math.max(30, time - fixed);
		const playSec = STAGES.map((s) => s.weight * playTotal / wsum);

		// ======== 状態 ========
		type Phase = "intro" | "howto" | "play" | "tally" | "result";
		let phase: Phase = "intro";
		let phaseT = 0; // いまのフェーズの経過秒
		let stage = 0;
		let total = 0; // おみくじの前までの合計
		const stageScore = [0, 0, 0, 0, 0];
		let mult = 1;
		let finalScore = 0;
		let shake = 0;
		// ======== 書き割りの立体演出 ========
		// clock: 通しの経過秒。カメラ(camX, camY)がゆっくりただよい、背景と手前の板がずれて奥行きが出る
		let clock = 0;
		let camX = 0;
		let camY = 0;
		let flash = 0;
		let flashCol = "#ffffff";
		const parts: Part[] = [];
		const fxs: Fx[] = [];
		const flyers: Flyer[] = [];

		const view = new View({ scene, width: W, height: H });
		scene.append(view);

		// ======== 文字 ========
		const font = (color: string, stroke: string, sw = 8): g.DynamicFont => new g.DynamicFont({
			game: g.game, fontFamily: "sans-serif", fontWeight: "bold", size: 72, fontColor: color, strokeColor: stroke, strokeWidth: sw
		});
		const fontW = font("#ffffff", "#3a1e2a");
		const fontY = font("#ffe840", "#3a1e2a");
		const fontR = font("#ff5a6a", "#ffffff");
		const fontP = font("#ff8ad8", "#ffffff");
		const fontC = font("#70e8ff", "#3a1e2a");
		type Align = "left" | "center" | "right";
		// 幅は文字の長さぶんだけにする(広いと透明なところまで毎フレーム描いて重くなる)
		const label = (
			f: g.Font, size: number, x: number, y: number, text: string, align: Align = "left", parent?: g.E, minChars = 0
		): g.Label => {
			const w = Math.min(1260, Math.ceil(size * (1.12 * Math.max(minChars, text.length) + 0.6)));
			const l = new g.Label({ scene, font: f, fontSize: size, text, x, y, width: w, textAlign: align, widthAutoAdjust: false });
			if (align === "center") l.x = x - w / 2;
			if (align === "right") l.x = x - w;
			(parent || scene).append(l);
			return l;
		};
		const setText = (l: g.Label, t: string): void => {
			if (l.text !== t) {
				l.text = t; l.invalidate();
			}
		};
		const pops: Pop[] = [];
		const popText = (t: string, f: g.Font, size: number, x: number, y: number, life = 0.8, vy = -60): void => {
			const l = label(f, size, x, y, t, "center");
			l.anchorX = 0.5;
			l.anchorY = 0.5;
			l.x = x;
			l.y = y + size / 2;
			pops.push({ l, life, vy, scale: 1.4 });
		};
		const hud = new g.E({ scene });
		scene.append(hud);
		const scoreLabel = label(fontW, 40, 20, 14, "0てん", "left", hud, 10);
		const timeLabel = label(fontW, 40, W - 20, 14, "", "right", hud, 6);
		const infoLabel = label(fontY, 30, W - 20, 62, "", "right", hud, 12);

		// ======== 描画の道具 ========
		const drawImg = (r: g.Renderer, id: string, x: number, y: number, sx = 1, sy = 1, alpha = 1): void => {
			const a = img(id);
			if (id.slice(-3) === "_bg") {
				// 背景は奥の板。画面より少し大きい絵を、カメラと逆にずらす(拡大すると重いので、ずらすのは整数の画素だけ)
				const mx = (a.width - W) / 2, my = (a.height - H) / 2, par = bgParallax();
				x -= mx + Math.round(Math.max(-mx, Math.min(mx, camX * par)));
				y -= my + Math.round(Math.max(-my, Math.min(my, camY * par)));
			}
			r.save();
			if (alpha < 1) r.opacity(Math.max(0, alpha));
			r.transform([sx, 0, 0, sy, x, y]);
			r.drawImage(surf[id], 0, 0, a.width, a.height, 0, 0);
			r.restore();
		};
		// 書き割りの板を描く。(fx, fy) は板の足もと(絵の下のまん中)。
		// yaw: 板の左右の向き(たてじくで回す)、pop: 0 で寝ている〜1 で立っている、gy: 影を足もとから上げる量
		const CUTP = 12;
		const drawCard = (
			r: g.Renderer, id: string, fx: number, fy: number, s: number, yaw = 0, pop = 1, alpha = 1, rot = 0, gy = 0
		): void => {
			if (pop > -0.03 && pop < 0.03) return; // 寝ている板は見えない
			const a = img(id), w = a.width, h = a.height - CUTP;
			// 板が裏返ったら(横を向きすぎた・手前に倒れた)ダンボールの裏が見える
			const backSide = Math.cos(yaw) < 0 || pop < 0;
			let kx = Math.cos(yaw) * s, ky = (pop < 0 ? Math.min(-0.02, pop) : Math.max(0.02, pop)) * s;
			// ほとんど正面・立っているときは拡大なしで描く(拡大・縮小して描くと重い)。ゆれは厚みのずれで見せる
			if (Math.abs(kx - s) < 0.025 * s) kx = s;
			if (Math.abs(ky - s) < 0.01) ky = s;
			if (kx === 1 && ky === 1 && !rot) {
				fx = Math.round(fx); fy = Math.round(fy);
			}
			r.save();
			if (alpha < 1) r.opacity(Math.max(0, alpha));
			// 地面の影
			const sw = (w - CUTP * 2) * s / 200 * (0.7 + 0.3 * Math.abs(Math.cos(yaw)));
			r.save(); r.transform([sw, 0, 0, sw * 0.8, fx - 100 * sw, fy - gy * s - 22 * sw * 0.8]);
			r.drawImage(surf.shadow, 0, 0, 200, 56, 0, 0);
			r.restore();
			const c = Math.cos(rot), si = Math.sin(rot);
			r.transform([c, si, -si, c, fx, fy]);
			// 板の厚み: 板が回ると横に、寝ると上にずれて見える
			const sil = surf[id + "_sil"];
			if (backSide && sil) {
				r.transform([kx, 0, 0, ky, 0, 0]);
				r.drawImage(sil, 0, 0, w, a.height, -w / 2, -h);
				r.restore();
				return;
			}
			if (sil) {
				const tx = Math.round(-Math.sin(yaw) * 9 * s), ty = Math.round(-(1 - Math.min(1, pop)) * 10 * s - 1.5 * s);
				r.save(); r.transform([kx, 0, 0, ky, tx, ty]);
				r.drawImage(sil, 0, 0, w, a.height, -w / 2, -h);
				r.restore();
			}
			r.transform([kx, 0, 0, ky, 0, 0]);
			r.drawImage(surf[id], 0, 0, w, a.height, -w / 2, -h);
			r.restore();
		};
		// 板が立ち上がる動き(0→1、少し行きすぎてもどる)
		const popUp = (t: number): number => {
			if (t <= 0) return 0;
			if (t >= 1) return 1;
			const k = t - 1;
			return 1 + 2.7 * k * k * k + 1.7 * k * k;
		};
		// ステージの始まりに板を順番に立てる。delay 秒おくれて 0.35 秒で立つ
		const cardPop = (delay: number): number => {
			if (phase === "intro" || phase === "howto" || phase === "result") return popUp((phaseT - 0.2 - delay) / 0.35);
			return 1;
		};
		// ステージの始まりに、うしろ向き(ダンボールの裏)からくるっと回って前を向く。たすぶんの向きを返す
		const flipIn = (delay: number): number => {
			if (phase !== "intro" && phase !== "howto" && phase !== "result") return 0;
			// 板が立ち上がった(cardPop と同じ delay で 0.35 秒)あとに回る
			const t = Math.max(0, Math.min(1, (phaseT - 0.55 - delay) / 0.5));
			return Math.PI * Math.pow(1 - t, 3);
		};
		// いまの背景のずれ方(金魚の水そう・射的の棚は絵と遊ぶ物がくっついているので動かさない)
		const bgParallax = (): number => {
			if (phase === "intro" || phase === "result") return 1;
			return [0, 0, 1, 1, 0.4][stage];
		};
		// キャラの板がゆらゆらする向き
		const sway = (seed: number, amp = 0.16): number => Math.sin(clock * 1.3 + seed) * amp;
		// まん中を (cx, cy) にして、回して大きさを変えて描く
		const drawRot = (
			r: g.Renderer, id: string, cx: number, cy: number, ang: number, s: number, alpha = 1, ax = 0.5, ay = 0.5
		): void => {
			const a = img(id);
			r.save();
			if (alpha < 1) r.opacity(Math.max(0, alpha));
			const c = Math.cos(ang) * s, si = Math.sin(ang) * s;
			r.transform([c, si, -si, c, cx, cy]);
			r.drawImage(surf[id], 0, 0, a.width, a.height, -a.width * ax, -a.height * ay);
			r.restore();
		};
		const glowAt = (r: g.Renderer, cx: number, cy: number, s: number, alpha: number): void => {
			r.save();
			r.setCompositeOperation("lighter");
			drawRot(r, "glow", cx, cy, 0, s * 2.5, alpha);
			r.setCompositeOperation("source-over");
			r.restore();
		};
		const confetti = (n: number, cx = W / 2, cy = 300): void => {
			const cols = ["#ff5a6a", "#ffd040", "#5ad8ff", "#7aff8a", "#ff8ad8", "#ffffff"];
			for (let i = 0; i < n; i++) {
				const a = rand() * Math.PI * 2, v = 200 + rand() * 500;
				parts.push({
					x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 250, g: 700, life: 1.2 + rand() * 0.6, max: 1.8,
					size: 8 + rand() * 8, col: cols[Math.floor(rand() * cols.length)], img: "", spin: 0, rot: 0
				});
			}
		};
		const stars = (n: number, cx: number, cy: number, sp = 300): void => {
			for (let i = 0; i < n; i++) {
				const a = rand() * Math.PI * 2, v = sp * (0.4 + rand() * 0.8);
				parts.push({
					x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 300, life: 0.6 + rand() * 0.3, max: 0.9,
					size: 26 + rand() * 20, col: "", img: "star", spin: (rand() - 0.5) * 10, rot: 0
				});
			}
		};
		const addScore = (n: number): void => {
			stageScore[stage] += n;
			total += n;
		};

		// ================================================================
		// 1. 金魚すくい
		// ================================================================
		const fishes: Fish[] = [];
		const schools: number[][] = []; // [位相x, 位相y, 速さx, 速さy]
		let poiMode = "x"; // x: 横にうごく / y: 縦にうごく / scoop: すくっている
		let poiT = 0;
		let poiX = W / 2;
		let poiY = 560;
		let poiPhase = 0;
		let scoopT = 0;
		let caught = 0;
		let bowlPulse = 0;
		const POI_R = 88;
		const spawnFish = (f: Fish, edge: boolean): void => {
			const r = rand();
			f.kind = r < 0.68 ? 0 : r < 0.85 ? 1 : 2;
			f.school = Math.floor(rand() * 5);
			if (edge) {
				const side = Math.floor(rand() * 4);
				f.x = side === 0 ? TANK.l + 10 : side === 1 ? TANK.r - 10 : TANK.l + rand() * (TANK.r - TANK.l);
				f.y = side === 2 ? TANK.t + 10 : side === 3 ? TANK.b - 10 : TANK.t + rand() * (TANK.b - TANK.t);
			} else {
				f.x = TANK.l + 40 + rand() * (TANK.r - TANK.l - 80);
				f.y = TANK.t + 40 + rand() * (TANK.b - TANK.t - 80);
			}
			f.a = rand() * Math.PI * 2;
			f.v = 70 + rand() * 60;
			f.alive = true;
		};
		// 金魚は回した絵を先に作っておく(毎フレーム回して描くと重い)
		const FDIR = 32, FCELL = 104;
		const FISH_S = [0.8, 0.8, 0.8, 0.95];
		const fishAtlas: g.Surface[] = [];
		const makeFishAtlas = (): void => {
			for (let k = 0; k < 4; k++) {
				const sf = g.game.resourceFactory.createSurface(FCELL * FDIR, FCELL);
				const fr = sf.renderer();
				fr.begin();
				for (let d = 0; d < FDIR; d++) {
					drawRot(fr, FISH_IMG[k], d * FCELL + FCELL / 2, FCELL / 2, d / FDIR * Math.PI * 2, FISH_S[k], 1, 0.55, 0.5);
				}
				fr.end();
				fishAtlas.push(sf);
			}
		};
		const initKingyo = (): void => {
			makeFishAtlas();
			for (let i = 0; i < 5; i++) schools.push([rand() * 6, rand() * 6, 0.35 + rand() * 0.35, 0.4 + rand() * 0.4]);
			for (let i = 0; i < 230; i++) {
				const f: Fish = { x: 0, y: 0, a: 0, v: 0, kind: 0, school: 0, alive: true, respawn: 0 };
				spawnFish(f, false);
				fishes.push(f);
			}
			for (let i = 0; i < 5; i++) {
				const f: Fish = { x: 0, y: 0, a: 0, v: 0, kind: 3, school: -1, alive: true, respawn: 0 };
				spawnFish(f, false);
				f.kind = 3; f.school = -1; f.v = 170;
				fishes.push(f);
			}
			poiPhase = rand() * 6;
		};
		const schoolPos = (k: number, t: number): number[] => {
			const s = schools[k];
			const cx = (TANK.l + TANK.r) / 2, cy = (TANK.t + TANK.b) / 2;
			return [cx + Math.sin(t * s[2] + s[0]) * 430, cy + Math.sin(t * s[3] + s[1]) * 190];
		};
		const updateKingyo = (): void => {
			const t = phaseT;
			for (let i = 0; i < fishes.length; i++) {
				const f = fishes[i];
				if (!f.alive) {
					f.respawn -= dt;
					if (f.respawn <= 0) {
						const keep = f.kind === 3;
						spawnFish(f, true);
						if (keep) {
							f.kind = 3; f.school = -1; f.v = 170;
						}
					}
					continue;
				}
				let want = f.a;
				if (f.school >= 0) {
					const p = schoolPos(f.school, t);
					want = Math.atan2(p[1] - f.y, p[0] - f.x);
				} else {
					want = f.a + Math.sin(t * 2 + i) * 0.8;
				}
				// かべからはなれる
				if (f.x < TANK.l + 50) want = 0;
				else if (f.x > TANK.r - 50) want = Math.PI;
				if (f.y < TANK.t + 40) want = Math.PI / 2;
				else if (f.y > TANK.b - 40) want = -Math.PI / 2;
				let d = want - f.a;
				while (d > Math.PI) d -= Math.PI * 2;
				while (d < -Math.PI) d += Math.PI * 2;
				f.a += Math.max(-3 * dt, Math.min(3 * dt, d)) + (rand() - 0.5) * 0.6 * dt * 10;
				const sp = f.v * (0.85 + Math.sin(t * 5 + i) * 0.25);
				f.x += Math.cos(f.a) * sp * dt;
				f.y += Math.sin(f.a) * sp * dt;
				f.x = Math.max(TANK.l + 10, Math.min(TANK.r - 10, f.x));
				f.y = Math.max(TANK.t + 10, Math.min(TANK.b - 10, f.y));
			}
			// ポイ
			poiT += dt;
			if (poiMode === "x") {
				poiX = W / 2 + Math.sin(poiT * 3.4 + poiPhase) * 520;
				poiY = 560;
			} else if (poiMode === "y") {
				poiY = (TANK.t + TANK.b) / 2 + Math.sin(poiT * 3.0 - Math.PI / 2) * 230;
			} else if (poiMode === "scoop") {
				scoopT += dt;
				if (scoopT >= 0.5) {
					poiMode = "x"; poiT = 0; poiPhase = Math.asin(Math.max(-1, Math.min(1, (poiX - W / 2) / 520)));
				}
			}
			bowlPulse = Math.max(0, bowlPulse - dt * 3);
		};
		const scoop = (): void => {
			poiMode = "scoop"; scoopT = 0;
			se("scoop", 0.6);
			fxs.push({ kind: "splash", x: poiX, y: poiY, t: 0, max: 0.4, s: 1 });
			let n = 0, pts = 0, gold = 0;
			for (let i = 0; i < fishes.length; i++) {
				const f = fishes[i];
				if (!f.alive) continue;
				const dx = f.x - poiX, dy = f.y - poiY;
				if (dx * dx + dy * dy > POI_R * POI_R) continue;
				f.alive = false;
				f.respawn = 1.2;
				n++;
				pts += FISH_PT[f.kind];
				if (f.kind === 3) gold++;
				flyers.push({ id: FISH_IMG[f.kind], x0: f.x, y0: f.y, x1: 1150, y1: 640, t: -n * 0.02, dur: 0.6, rot: f.a, s: 0.85 });
			}
			if (n === 0) {
				popText("スカッ", fontC, 44, poiX, poiY - 120, 0.6);
				se("whiff", 0.5);
				return;
			}
			if (n >= 10) pts = Math.round(pts * 1.5);
			caught += n;
			addScore(pts);
			se("catch", 0.6);
			if (gold > 0) {
				se("gold", 0.7); stars(10, poiX, poiY);
				popText("金の金魚！", fontY, 60, poiX, poiY - 170, 1.0);
			}
			popText((n >= 10 ? "大量！ " : "") + n + "ひき +" + pts, n >= 10 ? fontP : fontW, n >= 10 ? 56 : 46, poiX, poiY - 110, 0.9);
			if (n >= 10) {
				shake = 0.25; confetti(16, poiX, poiY);
			}
		};
		const tapKingyo = (): void => {
			if (poiMode === "x") {
				poiMode = "y"; poiT = 0;
				se("lock", 0.5);
			} else if (poiMode === "y") {
				scoop();
			}
		};
		const drawKingyo = (r: g.Renderer): void => {
			drawImg(r, "kingyo_bg", 0, 0);
			// 金魚
			for (let i = 0; i < fishes.length; i++) {
				const f = fishes[i];
				if (!f.alive) continue;
				const wig = Math.sin(phaseT * 14 + i) * 0.12;
				if (f.kind === 3) glowAt(r, f.x, f.y, 0.3, 0.6);
				let d = Math.round((f.a + wig) / (Math.PI * 2) * FDIR) % FDIR;
				if (d < 0) d += FDIR;
				r.drawImage(fishAtlas[f.kind], d * FCELL, 0, FCELL, FCELL, Math.round(f.x - FCELL / 2), Math.round(f.y - FCELL / 2));
			}
			// ねらいの線
			if (phase === "play" && poiMode !== "scoop") {
				r.save();
				r.opacity(0.55);
				r.fillRect(poiX - 2, TANK.t, 4, TANK.b - TANK.t, "#ffffff");
				if (poiMode === "y") r.fillRect(TANK.l, poiY - 2, TANK.r - TANK.l, 4, "#ffffff");
				r.restore();
			}
			// ポイとパンダのうで
			const s = poiMode === "scoop" ? (scoopT < 0.18 ? 0.92 : 1.12) : 1;
			const torn = phase === "tally";
			drawRot(r, torn ? "poi_torn" : "poi", poiX, poiY, 0, s, 1, 0.5, 100 / 820);
			// おわん
			const bs = 1 + bowlPulse * 0.15;
			drawRot(r, "bowl", 1150, 660, 0, bs * 0.9);
		};

		// ================================================================
		// 2. 射的
		// ================================================================
		const prizes: Prize[] = [];
		let shMode = "gauge"; // gauge / aim / wait
		let shT = 0;
		let gaugeLv = 0;
		let shots = 15;
		let lastTick = -1;
		const aims: number[][] = []; // [ずれx, ずれy, 位相, 速さ]
		let swarmPh = 0;
		let recoil = 0;
		let getCount = 0;
		const prizeKeyAt = (shelf: number, i: number): string => SHELF_SET[shelf][i % SHELF_SET[shelf].length];
		const placePrizes = (): void => {
			SHELF_SET.forEach((row, sh) => {
				const n = row.length;
				for (let i = 0; i < n; i++) {
					const key = prizeKeyAt(sh, i);
					const def = PZ[key];
					const px = 190 + (i + 0.5) * (900 / n);
					prizes.push({ def, x: px, shelf: sh, hp: def.hp, shake: 0, fall: -1, gone: false, respawn: 0, key, rise: 1 });
				}
			});
		};
		const gaugeShots = (lv: number): number => 15 + Math.round(15 * Math.max(0, Math.min(1, lv)) - 0.49);
		const shotColor = (n: number): string =>
			n >= 30 ? "#ffd040" : n >= 27 ? "#5ad8ff" : n >= 23 ? "#7aff6a" : n >= 19 ? "#ffe840" : "#ff5a4a";
		const swarmCenter = (): number[] => [640 + Math.sin(swarmPh * 1.3) * 430, 330 + Math.sin(swarmPh * 2.1 + 1) * 190];
		const aimPos = (k: number): number[] => {
			const c = swarmCenter(), a = aims[k];
			return [c[0] + a[0] + Math.sin(phaseT * a[3] + a[2]) * 22, c[1] + a[1] + Math.cos(phaseT * a[3] * 1.3 + a[2]) * 18];
		};
		const startAim = (): void => {
			aims.length = 0;
			const spread = 70 + shots * 2.5;
			for (let k = 0; k < shots; k++) {
				const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * spread;
				aims.push([Math.cos(a) * d * 1.4, Math.sin(a) * d * 0.8, rand() * 6, 2 + rand() * 3]);
			}
		};
		const prizeAt = (x: number, y: number): Prize | null => {
			for (let i = prizes.length - 1; i >= 0; i--) {
				const p = prizes[i];
				if (p.gone || p.fall >= 0) continue;
				const by = SHELF_Y[p.shelf];
				if (x >= p.x - p.def.w / 2 && x <= p.x + p.def.w / 2 && y >= by - p.def.h && y <= by) return p;
			}
			return null;
		};
		const fire = (): void => {
			shMode = "wait"; shT = 0;
			se("shot", 0.8);
			recoil = 1; shake = 0.3; flash = 0.25; flashCol = "#fff4c0";
			let hits = 0;
			for (let k = 0; k < aims.length; k++) {
				const p = aimPos(k);
				const pz = prizeAt(p[0], p[1]);
				fxs.push({ kind: "hit", x: p[0], y: p[1], t: -k * 0.004, max: 0.3, s: pz ? 1 : 0.6 });
				if (!pz) continue;
				hits++;
				pz.hp--;
				pz.shake = 0.3;
				if (pz.hp <= 0 && pz.fall < 0) {
					pz.fall = 0;
					addScore(pz.def.pts);
					getCount++;
					const by = SHELF_Y[pz.shelf] - pz.def.h / 2;
					const big = pz.def.pts >= 800;
					popText("GET! +" + pz.def.pts, pz.def.pts >= 2000 ? fontY : big ? fontP : fontW, big ? 56 : 42, pz.x, by - 70, 1.0);
					stars(pz.def.pts >= 800 ? 14 : 6, pz.x, by);
					if (pz.def.pts >= 800) {
						confetti(24, pz.x, by); se("cheer", 0.5);
					}
					se("get", 0.6);
				}
			}
			if (hits > 0) se("hit", 0.6);
			addScore(hits * 5);
		};
		const updateShateki = (): void => {
			shT += dt;
			swarmPh += dt * 1.25;
			recoil = Math.max(0, recoil - dt * 4);
			if (shMode === "gauge") {
				// 下から上、上から下を 0.72 秒で往復
				const p = (shT / 0.36) % 2;
				gaugeLv = p < 1 ? p : 2 - p;
				const n = gaugeShots(gaugeLv);
				if (n !== lastTick && n % 3 === 0) {
					lastTick = n; se("gauge", 0.25);
				}
				if (shT > 4 && phase === "play") {
					shots = gaugeShots(gaugeLv); startAim(); shMode = "aim"; shT = 0;
				}
			} else if (shMode === "aim") {
				if (shT > 3.5 && phase === "play") fire();
			} else if (shMode === "wait") {
				if (shT > 0.9) {
					shMode = "gauge"; shT = 0;
				}
			}
			prizes.forEach((p) => {
				p.shake = Math.max(0, p.shake - dt);
				p.rise = Math.min(1, p.rise + dt / 0.35);
				if (p.fall >= 0 && !p.gone) {
					p.fall += dt;
					if (p.fall > 0.7) {
						p.gone = true; p.respawn = 0.8;
					}
				} else if (p.gone) {
					p.respawn -= dt;
					if (p.respawn <= 0) {
						p.gone = false; p.fall = -1; p.hp = p.def.hp; p.shake = 0.3; p.rise = 0;
					}
				}
			});
		};
		const tapShateki = (): void => {
			if (shMode === "gauge") {
				shots = gaugeShots(gaugeLv);
				if (shots >= 30) {
					se("gaugemax", 0.7); popText("30発 MAX!!", fontY, 64, 1060, 300, 1.0); flash = 0.3; flashCol = "#ffe080";
				} else {
					se("lock", 0.5); popText(shots + "発", fontW, 52, 1060, 300, 0.7);
				}
				startAim(); shMode = "aim"; shT = 0;
			} else if (shMode === "aim") {
				fire();
			}
		};
		const drawShateki = (r: g.Renderer): void => {
			drawImg(r, "shateki_bg", 0, 0);
			// 景品
			prizes.forEach((p) => {
				if (p.gone) return;
				const by = SHELF_Y[p.shelf];
				const sh = p.shake > 0 ? Math.sin(p.shake * 60) * p.shake * 0.4 : 0;
				if (p.fall >= 0) {
					// 当たった板は、手前へパタンと倒れてダンボールの裏が見える
					const t = p.fall / 0.7;
					const pop = Math.cos(Math.min(1, t * 1.5) * Math.PI);
					drawCard(r, p.def.id, p.x, by, 1, Math.sin(t * 9) * 0.3 * (1 - t), pop, 1 - Math.max(0, t - 0.6) / 0.4);
				} else {
					if (p.def.pts >= 2000) glowAt(r, p.x, by - p.def.h / 2, 0.6, 0.5 + Math.sin(phaseT * 5) * 0.2);
					// 弾が当たるとねじれてゆれる
					const pop = Math.min(popUp(p.rise), cardPop(0.1 + (p.x / W) * 0.3 + p.shelf * 0.1));
					drawCard(r, p.def.id, p.x, by, 1, sh * 2.2 + sway(p.x, 0.05), pop);
					// のこりの体力
					if (p.hp < p.def.hp) {
						const w = 60;
						r.fillRect(p.x - w / 2 - 2, by + 4, w + 4, 10, "#3a1e2a");
						r.fillRect(p.x - w / 2, by + 6, w * p.hp / p.def.hp, 6, "#ff5a4a");
					}
				}
			});
			// 照準
			if (phase === "play" && shMode === "aim") {
				for (let k = 0; k < aims.length; k++) {
					const p = aimPos(k);
					drawRot(r, "aim", p[0], p[1], 0, 0.75, 0.9);
				}
			}
			// パンダと銃
			drawImg(r, "panda_gun", 640 - 168, 470 + recoil * 24, 0.8, 0.8);
			if (recoil > 0.6) {
				r.save(); r.setCompositeOperation("lighter");
				drawRot(r, "flash", 640, 478, 0, 1.1, recoil);
				r.setCompositeOperation("source-over"); r.restore();
			}
			// ゲージ(右)
			if (phase === "play" && shMode === "gauge") {
				const gx = 1188, gt = 140, gh = 460;
				r.fillRect(gx - 8, gt - 8, 76, gh + 16, "#3a1e2a");
				for (let k = 0; k < 15; k++) {
					const n = 16 + k;
					r.save(); r.opacity(0.35);
					r.fillRect(gx, gt + gh - (k + 1) * gh / 15 + 2, 60, gh / 15 - 4, shotColor(n));
					r.restore();
				}
				const n = gaugeShots(gaugeLv);
				const fh = gh * gaugeLv;
				r.fillRect(gx, gt + gh - fh, 60, fh, shotColor(n));
				if (n >= 30) {
					r.save(); r.opacity(0.5 + Math.sin(phaseT * 30) * 0.5);
					r.fillRect(gx - 8, gt - 8, 76, 30, "#ffffff");
					r.restore();
				}
				r.fillRect(gx - 14, gt + gh - fh - 4, 88, 8, "#ffffff");
			}
		};

		// ================================================================
		// 3. さいせんなげ(縦シューティング)
		// ================================================================
		// パンダは画面の下。指でなぞった所へ動き、お金(おもに50円玉)を自動で連写する。
		// さいせん箱は上のほうでふわふわ動く。入った金額がそのままスコア。ハトとカラスがじゃまをする
		// 投げるお金: おもに50円、たまに100円、まれに500円
		const COIN_YEN = [50, 100, 500];
		const COIN_IMG = ["coin3", "coin4", "coin5"];
		const COIN_RATE = [0.8, 0.17, 0.03];
		const COIN_SPEED = 1100;
		const FIRE_SEC = 1 / 15;
		const PANDA_Y = 640; // パンダの手のあたり
		const SBOX_W = 200, SBOX_H = 118; // 箱の大きさ(0.65倍)
		interface Shot { x: number; y: number; rot: number; alive: boolean; kind: number; }
		interface Bird { kind: number; x: number; y: number; vx: number; vy: number; hp: number; t: number; alive: boolean; hitT: number; }
		const coins5: Shot[] = [];
		const birds: Bird[] = [];
		let pandaX = W / 2;
		let pandaTX = W / 2;
		let fireAcc = 0;
		let throwPose = 0;
		let stun = 0;
		let yen = 0;
		let sIn = 0;
		let sbX = W / 2;
		let sbY = 170;
		let sbPh = 0;
		let boxPulse = 0;
		let birdAcc = 0;
		let nextMile = 1000;
		const updateSaisen = (): void => {
			const t = phaseT;
			// 箱: ゆっくり大きく+小さく速く、の重ねでふわふわ。後半ほど速い
			sbPh += dt * (0.8 + Math.min(1, t / playSec[2]) * 0.7);
			sbX = W / 2 + Math.sin(sbPh * 1.1) * 360 + Math.sin(sbPh * 2.9 + 1) * 90;
			sbY = 170 + Math.sin(sbPh * 1.7) * 40;
			boxPulse = Math.max(0, boxPulse - dt * 5);
			// パンダ: 指の位置へ近づく
			stun = Math.max(0, stun - dt);
			if (stun <= 0) pandaX += (pandaTX - pandaX) * Math.min(1, dt * 14);
			pandaX = Math.max(120, Math.min(W - 120, pandaX));
			throwPose = Math.max(0, throwPose - dt);
			// 連写
			if (phase === "play" && stun <= 0) {
				fireAcc += dt;
				while (fireAcc >= FIRE_SEC) {
					fireAcc -= FIRE_SEC;
					const rk = rand();
					const kind = rk < COIN_RATE[0] ? 0 : rk < COIN_RATE[0] + COIN_RATE[1] ? 1 : 2;
					coins5.push({ x: pandaX + 30 + (rand() - 0.5) * 14, y: PANDA_Y - 30, rot: rand() * 6, alive: true, kind });
					throwPose = 0.05;
				}
			}
			// じゃまもの: ハト(横切る・お金を食べる)とカラス(パンダに向かってくる)
			birdAcc += dt * (0.7 + t * 0.04);
			if (phase === "play" && birdAcc >= 1) {
				birdAcc -= 1;
				if (rand() < 0.6) {
					const fromL = rand() < 0.5;
					birds.push({
						kind: 0, x: fromL ? -70 : W + 70, y: 280 + rand() * 200, vx: (fromL ? 1 : -1) * (220 + rand() * 160), vy: 0,
						hp: 99, t: 0, alive: true, hitT: 0
					});
				} else {
					const bx = 200 + rand() * (W - 400);
					const ang = Math.atan2(PANDA_Y - 40, pandaX - bx);
					const v = 230;
					birds.push({ kind: 1, x: bx, y: -60, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, hp: 4, t: 0, alive: true, hitT: 0 });
				}
			}
			for (let i = birds.length - 1; i >= 0; i--) {
				const b = birds[i];
				b.t += dt;
				b.hitT = Math.max(0, b.hitT - dt);
				b.x += b.vx * dt;
				b.y += b.vy * dt;
				if (b.kind === 0) b.y += Math.sin(b.t * 5) * 30 * dt;
				// カラスがパンダにぶつかる
				if (b.alive && b.kind === 1 && Math.abs(b.x - pandaX) < 80 && Math.abs(b.y - (PANDA_Y + 10)) < 60 && stun <= 0) {
					stun = 1.0;
					b.vx = -b.vx; b.vy = -260;
					se("ink", 0.6); shake = 0.3;
					popText("カラスにじゃまされた！", fontC, 40, pandaX, PANDA_Y - 140, 0.9);
				}
				if (!b.alive && b.t > 0.8) birds.splice(i, 1);
				else if (b.x < -160 || b.x > W + 160 || b.y > H + 120 || b.y < -200) birds.splice(i, 1);
			}
			// お金の飛び
			for (let i = coins5.length - 1; i >= 0; i--) {
				const c = coins5[i];
				c.y -= COIN_SPEED * dt;
				c.rot += dt * 16;
				let gone = false;
				// 箱に入った?(箱の上半分にとどいたら)
				if (Math.abs(c.x - sbX) < SBOX_W / 2 - 10 && c.y < sbY + SBOX_H * 0.55 && c.y > sbY - 20) {
					gone = true;
					if (phase !== "play") {
						coins5.splice(i, 1);
						continue;
					}
					sIn++;
					yen += COIN_YEN[c.kind];
					addScore(COIN_YEN[c.kind]);
					if (c.kind === 2) {
						se("gold", 0.5);
						popText("500円！", fontY, 40, sbX, sbY - 30, 0.6, -80);
					}
					boxPulse = 1;
					if (sIn % 3 === 0) se("coin", 0.35);
					if (yen >= nextMile) {
						se("suzu", 0.5); stars(10, sbX, sbY);
						const big = nextMile % 5000 === 0;
						popText(nextMile + "円！", big ? fontY : fontW, big ? 64 : 50, sbX, sbY + 140, 0.9);
						if (big) confetti(24, sbX, sbY + 40);
						nextMile += 1000;
					}
				}
				// 鳥に当たる
				for (let k = 0; !gone && k < birds.length; k++) {
					const b = birds[k];
					if (!b.alive) continue;
					if (Math.abs(c.x - b.x) < (b.kind === 0 ? 52 : 50) && Math.abs(c.y - b.y) < (b.kind === 0 ? 34 : 44)) {
						gone = true;
						b.hitT = 0.12;
						if (b.kind === 0) {
							if (rand() < 0.15) popText("ポッポー", fontW, 30, b.x, b.y - 60, 0.5, -40);
						} else {
							b.hp--;
							if (b.hp <= 0) {
								b.alive = false; b.t = 0; b.vy = -420; b.vx *= 0.3;
								se("hit", 0.5); stars(5, b.x, b.y);
								popText("おいはらった！", fontY, 34, b.x, b.y - 60, 0.6);
							}
						}
					}
				}
				if (gone || c.y < -40) coins5.splice(i, 1);
			}
		};
		const tapSaisen = (x: number): void => {
			pandaTX = x;
		};
		const drawSaisen = (r: g.Renderer): void => {
			drawImg(r, "saisen_bg", 0, 0);
			// さいせん箱(上でふわふわ)。かげ
			r.save(); r.opacity(0.18);
			r.fillRect(sbX - SBOX_W / 2 + 20, sbY + SBOX_H + 26, SBOX_W - 40, 10, "#000000");
			r.restore();
			const bs = 0.65 * (1 + boxPulse * 0.05);
			drawCard(r, "saisen_box", sbX, sbY + SBOX_H, bs * cardPop(0.2), Math.sin(sbPh * 1.3) * 0.35, 1, 1, Math.sin(sbPh * 2.3) * 0.05);
			// お金
			coins5.forEach((c) => drawRot(r, COIN_IMG[c.kind], c.x, c.y, c.rot, c.kind === 2 ? 0.7 : 0.6));
			// 鳥
			birds.forEach((b) => {
				const fr = Math.floor(b.t * 8) % 2;
				const a = b.hitT > 0 ? 0.6 : 1;
				if (b.kind === 0) {
					// ハトの絵は右向き。左へとぶ時は左右反転
					const im = img("hato" + fr), k = 0.9 * (b.vx < 0 ? -1 : 1);
					r.save();
					if (a < 1) r.opacity(a);
					r.transform([k, 0, 0, 0.9, b.x, b.y]);
					r.drawImage(surf["hato" + fr], 0, 0, im.width, im.height, -im.width / 2, -im.height / 2);
					r.restore();
				} else {
					const ang = b.alive ? Math.atan2(b.vy, b.vx) - Math.PI / 2 : b.t * 10;
					drawRot(r, "karasu" + fr, b.x, b.y, ang, 0.85, b.alive ? a : 1 - b.t);
				}
			});
			// パンダ(うしろ姿)
			const py = 470 + (stun > 0 ? Math.sin(phaseT * 40) * 6 : 0);
			// 動くと板が向きを変える
			const turn = Math.max(-0.7, Math.min(0.7, (pandaTX - pandaX) / 260));
			const pid = throwPose > 0 ? "panda_throw1" : "panda_throw0";
			drawCard(r, pid, pandaX, py + 40 + 330 * 0.7, 0.7, turn + sway(1, 0.06) + flipIn(0.35), cardPop(0.35));
			if (stun > 0) {
				for (let k = 0; k < 3; k++) {
					const a = phaseT * 6 + k * 2.1;
					drawRot(r, "star", pandaX + Math.cos(a) * 60, py + 70 + Math.sin(a) * 16, 0, 0.6);
				}
			}
		};
		const yenLabel = label(fontY, 34, 0, 0, "", "center", undefined, 8);
		yenLabel.hide();

		// ================================================================
		// 4. 羽根つき
		// ================================================================
		const P_HIT = [430, 360]; // パンダが打つところ
		const E_HIT = [880, 330]; // ゾウが打つところ
		// 羽根は2こまで同時にとぶ。dir: -1 ゾウ→パンダ / 1 パンダ→ゾウ / 0 落ちた
		// prof は速さの変わりかた: 0 ふつう / 1 だんだん速く / 2 はじめ速くて最後ゆっくり / 3 とちゅうで止まってから急に来る
		// 判定は時間で決まる(輪は時間どおりにちぢむ)ので、羽根の動きにまどわされずに輪を見ればうてる
		interface Hane { dir: number; t: number; dur: number; arc: number; prof: number; dropX: number; dropY: number; }
		const hanes: Hane[] = [];
		let rally = 0;
		let maxRally = 0;
		let swing = 0;
		let eleSwing = 0;
		let haneWait = 0.6;
		const inks: number[][] = []; // [種類, x, y]
		const INK_POS = [[0, -40, -2], [0, 40, -2], [1, -76, 34], [1, 76, 34], [2, 0, 42]];
		const haneProg = (u: number, prof: number): number => {
			if (u >= 1) return u;
			if (prof === 1) return Math.pow(u, 2.2);
			if (prof === 2) return 1 - Math.pow(1 - u, 2.2);
			if (prof === 3) {
				if (u < 0.3) return u / 0.3 * 0.45;
				if (u < 0.72) return 0.45 + (u - 0.3) / 0.42 * 0.05;
				return 0.5 + (u - 0.72) / 0.28 * 0.5;
			}
			return u;
		};
		// ゾウが打つ(h をパンダへ向けて打ち返す)
		const serve = (h: Hane, delay = 0): void => {
			h.dir = -1; h.t = -delay;
			h.dur = Math.max(0.55, 1.0 - rally * 0.035) * (rand() < 0.2 ? 1.3 : 1);
			h.arc = rand() < 0.25 ? 80 : 170 + rand() * 90;
			// 2回をこえたら、速さが変わる羽根がまざる
			const r0 = rand();
			h.prof = rally < 2 ? 0 : r0 < 0.4 ? 0 : r0 < 0.6 ? 1 : r0 < 0.8 ? 2 : 3;
			if (delay <= 0) {
				eleSwing = 1;
				se("hane", 0.5);
			}
		};
		const newHane = (delay = 0): void => {
			const h: Hane = { dir: -1, t: 0, dur: 1, arc: 200, prof: 0, dropX: 0, dropY: 0 };
			serve(h, delay);
			hanes.push(h);
		};
		const hanePos = (h: Hane): number[] => {
			const u = Math.max(0, h.t) / h.dur;
			const t = Math.min(1.25, haneProg(u, h.prof));
			const a = h.dir < 0 ? E_HIT : P_HIT, b = h.dir < 0 ? P_HIT : E_HIT;
			const x = a[0] + (b[0] - a[0]) * t;
			const y = a[1] + (b[1] - a[1]) * t - h.arc * 4 * t * (1 - t);
			return [x, y];
		};
		const haneMiss = (): void => {
			// 1こでも落としたら、とんでいる羽根はぜんぶ落ちる
			hanes.forEach((h) => {
				const p = hanePos(h);
				h.dir = 0; h.t = 0; h.dropX = p[0]; h.dropY = p[1];
			});
			if (rally > maxRally) maxRally = rally;
			rally = 0;
			se("ink", 0.7);
			const k = inks.length % INK_POS.length;
			inks.push(INK_POS[k]);
			popText("すみでらくがき！", fontC, 48, 260, 220, 0.9);
			shake = 0.25;
			haneWait = 1.0;
		};
		const updateHane = (): void => {
			swing = Math.max(0, swing - dt * 5);
			eleSwing = Math.max(0, eleSwing - dt * 5);
			let flying = 0;
			for (let i = hanes.length - 1; i >= 0; i--) {
				const h = hanes[i];
				const before = h.t;
				h.t += dt;
				if (h.dir === 0) {
					if (h.t > 0.6) hanes.splice(i, 1);
					continue;
				}
				flying++;
				// 2こ目の羽根を打つ瞬間
				if (before < 0 && h.t >= 0) {
					eleSwing = 1; se("hane", 0.5);
				}
				if (phase !== "play") continue;
				if (h.dir < 0) {
					if (h.t > h.dur + 0.15) {
						haneMiss();
						return;
					}
				} else if (h.t >= h.dur) {
					// ゾウが打ち返す。3回をこえると、たまに2こにふえる
					serve(h);
					const others = hanes.filter((o) => o.dir !== 0).length;
					if (others < 2 && rally >= 3 && rand() < 0.35) {
						// 2こ目は同じ速さで少しおくれて打つ(とどく間かくがあくように)
						newHane(0.38 + rand() * 0.2);
						hanes[hanes.length - 1].dur = h.dur;
						popText("羽根が2こ！", fontP, 52, W / 2, 150, 0.9, -20);
					}
				}
			}
			if (flying === 0 && phase === "play") {
				haneWait -= dt;
				if (haneWait <= 0) newHane();
			}
		};
		const tapHane = (): void => {
			if (swing > 0.5) return;
			swing = 1;
			// いちばん先に来る羽根をねらう
			let best: Hane | null = null;
			hanes.forEach((h) => {
				if (h.dir < 0 && h.t >= 0 && (!best || Math.abs(h.t - h.dur) < Math.abs(best.t - best.dur))) best = h;
			});
			if (!best) {
				se("whiff", 0.3);
				return;
			}
			const hb: Hane = best;
			const d = hb.t - hb.dur;
			if (Math.abs(d) <= 0.16) {
				const perfect = Math.abs(d) <= 0.075;
				rally++;
				const pts = (perfect ? 120 : 60) + rally * (perfect ? 12 : 6) + (hb.prof > 0 ? 40 : 0);
				addScore(pts);
				se("hane", 0.8);
				se(perfect ? "perfect" : "good", 0.45);
				const msg = (perfect ? "パーフェクト " : "ナイス ") + rally + "回 +" + pts;
				popText(msg, perfect ? fontY : fontW, perfect ? 46 : 40, P_HIT[0] + 60, P_HIT[1] - 140, 0.7);
				if (perfect) stars(6, P_HIT[0], P_HIT[1]);
				if (rally % 10 === 0) {
					confetti(24, P_HIT[0], P_HIT[1]); se("cheer", 0.5);
					popText(rally + "回つづいた！", fontP, 60, W / 2, 150, 1.0);
				}
				hb.dir = 1; hb.t = 0; hb.prof = 0;
				hb.dur = Math.max(0.4, 0.75 - rally * 0.03) * (perfect ? 0.85 : 1);
				hb.arc = 160 + rand() * 100;
			} else if (d < -0.16) {
				se("whiff", 0.3);
				popText("はやい！", fontC, 36, P_HIT[0], P_HIT[1] - 120, 0.5);
			}
		};
		const drawHane = (r: g.Renderer): void => {
			drawImg(r, "hane_bg", 0, 0);
			// ゾウ(右)
			const cx2 = camX * 0.3;
			drawCard(r, "ele_hold", 990 + cx2, 680, 1, sway(3, 0.12) - eleSwing * 0.25 + flipIn(0.3), cardPop(0.3), 1, 0, 36);
			const ea = -0.5 + eleSwing * 0.9;
			drawRot(r, "hagoita", 932 + cx2, 448, ea, 0.95, 1, 0.5, 0.95);
			// パンダ(左)
			const ink = inks.length;
			// パンダの板はゆらさない(顔のらくがきがずれないように)
			drawCard(r, ink >= 3 ? "panda_sad" : "panda_focus", 230 + cx2, 680, 1, swing * 0.2, cardPop(0.4), 1, 0, 36);
			// すみのらくがき(顔のまん中 230, 410)
			inks.forEach((q) => {
				const id = q[0] === 0 ? "ink_maru" : q[0] === 1 ? "ink_batsu" : "ink_hige";
				drawRot(r, id, 230 + cx2 + q[1] * Math.cos(swing * 0.2), 410 + q[2], 0, q[0] === 2 ? 0.8 : 0.7, 0.9);
			});
			const pa = 0.4 - swing * 1.3;
			drawRot(r, "hagoita", 372 + cx2, 492, pa, 1, 1, 0.5, 0.95);
			// タイミングの輪(羽根が来るとき、輪が時間どおりにちぢむ)。羽根ごとに1つ
			if (phase === "play") {
				let any = false;
				hanes.forEach((h) => {
					if (h.dir >= 0 || h.t < 0) return;
					const k = 1 - h.t / h.dur;
					if (k <= -0.2) return;
					any = true;
					drawRot(r, "ring", P_HIT[0], P_HIT[1], 0, 0.45 + Math.max(0, k) * 1.2, Math.min(1, 1.2 - Math.abs(k)));
					if (Math.abs(h.t - h.dur) <= 0.075) glowAt(r, P_HIT[0], P_HIT[1], 0.4, 0.8);
				});
				if (any) {
					r.save(); r.opacity(0.5);
					r.fillRect(P_HIT[0] - 22, P_HIT[1] - 2, 44, 4, "#ffffff"); r.fillRect(P_HIT[0] - 2, P_HIT[1] - 22, 4, 44, "#ffffff");
					r.restore();
				}
			}
			// 羽根
			hanes.forEach((h) => {
				if (h.dir !== 0) {
					if (h.t < 0) return;
					const p = hanePos(h);
					// 止まっている間はふるふるゆれる
					const hover = h.prof === 3 && h.dir < 0 && h.t / h.dur > 0.3 && h.t / h.dur < 0.72;
					const wob = hover ? Math.sin(phaseT * 40) * 4 : 0;
					drawRot(r, "hane", p[0] + wob, p[1], h.t * 12 * (h.dir < 0 ? -1 : 1), 1.4);
				} else {
					const t = Math.min(1, h.t / 0.5);
					drawRot(r, "hane", h.dropX - t * 40, h.dropY + (640 - h.dropY) * t * t, t * 3, 1.1);
				}
			});
		};

		// ================================================================
		// 5. おみくじ
		// ================================================================
		const cards: Card[] = [];
		const held: number[] = []; // つかんだカード(新しいものが後ろ)。最後の3枚が有効
		let spawnAcc = 0;
		let grabCool = 0;
		let lastBurst = false;
		let kujiSlotPulse = 0;
		const kujiPick = (): number => {
			const sum = KUJI_WEIGHT.reduce((a, b) => a + b, 0);
			let r = rand() * sum;
			for (let i = 0; i < KUJI_WEIGHT.length; i++) {
				r -= KUJI_WEIGHT[i];
				if (r < 0) return i;
			}
			return 0;
		};
		const kujiMult = (): number => {
			let s = 0;
			for (let i = Math.max(0, held.length - 3); i < held.length; i++) s += KUJI_VALUE[held[i]];
			return Math.max(0.5, Math.min(4, 1 + s * 0.1));
		};
		const spawnCard = (kind: number): void => {
			const sp = KUJI_SPEED[kind];
			cards.push({
				kind, x: 640 + (rand() - 0.5) * 60, y: 560,
				vx: (rand() - 0.5) * 700 * sp, vy: -(820 + rand() * 380) * sp,
				rot: (rand() - 0.5), spin: (rand() - 0.5) * 6 * sp, alive: true
			});
		};
		const updateKuji = (): void => {
			const left = playSec[4] - phaseT;
			spawnAcc += dt * (left < 3 ? 22 : 13);
			while (spawnAcc >= 1) {
				spawnAcc -= 1;
				spawnCard(kujiPick());
			}
			if (!lastBurst && left < 3) {
				lastBurst = true;
				spawnCard(8); spawnCard(7);
				popText("ラスト3秒！", fontR, 60, W / 2, 200, 0.9);
			}
			for (let i = cards.length - 1; i >= 0; i--) {
				const c = cards[i];
				c.vy += 900 * dt;
				c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.spin * dt;
				if (c.x < 60 || c.x > W - 60) c.vx = -c.vx;
				if (!c.alive || c.y > H + 140) cards.splice(i, 1);
			}
			grabCool = Math.max(0, grabCool - dt);
			kujiSlotPulse = Math.max(0, kujiSlotPulse - dt * 3);
		};
		const tapKuji = (x: number, y: number): void => {
			if (grabCool > 0) return;
			for (let i = cards.length - 1; i >= 0; i--) {
				const c = cards[i];
				const rr = 64 * KUJI_SCALE[c.kind];
				if ((c.x - x) * (c.x - x) + (c.y - y) * (c.y - y) > rr * rr * 1.4) continue;
				c.alive = false;
				held.push(c.kind);
				grabCool = 0.12;
				kujiSlotPulse = 1;
				flyers.push({ id: "kuji" + c.kind, x0: c.x, y0: c.y, x1: 800, y1: 120, t: 0, dur: 0.3, rot: c.rot, s: 0.6 });
				const k = c.kind;
				if (k >= 7) {
					se("gold", 0.7); stars(k === 8 ? 16 : 8, c.x, c.y);
					popText(KUJI_NAMES[k] + "！！", k === 8 ? fontY : fontP, k === 8 ? 72 : 58, c.x, c.y - 100, 1.0);
					if (k === 8) {
						confetti(30, c.x, c.y); se("cheer", 0.6); flash = 0.3; flashCol = "#fff0a0";
					}
				} else if (k <= 1) {
					se("bad", 0.5);
					popText(KUJI_NAMES[k] + "…", fontC, 48, c.x, c.y - 90, 0.8);
				} else {
					se("grab", 0.6);
					popText(KUJI_NAMES[k], fontW, 44, c.x, c.y - 90, 0.6);
				}
				return;
			}
			se("whiff", 0.2);
		};
		const drawKuji = (r: g.Renderer): void => {
			drawImg(r, "kuji_bg", 0, 0);
			// カード(箱の後ろから出てくる)
			cards.forEach((c) => {
				if (c.kind >= 7) glowAt(r, c.x, c.y, c.kind === 8 ? 0.6 : 0.4, 0.7);
				drawRot(r, "kuji" + c.kind, c.x, c.y, c.rot, KUJI_SCALE[c.kind]);
			});
			drawCard(r, "kuji_box", 510 + 130, 470 + 300, 1, sway(2, 0.1), cardPop(0.25));
			drawKujiSlots(r, 640, 130, 1 + kujiSlotPulse * 0.08);
		};
		// 有効な3枚(上のまん中)
		const drawKujiSlots = (r: g.Renderer, cx: number, cy: number, s: number): void => {
			r.save();
			r.opacity(0.75);
			r.fillRect(cx - 250 * s, cy - 70 * s, 400 * s, 140 * s, "#3a1e2a");
			r.restore();
			const n = Math.min(3, held.length);
			for (let i = 0; i < 3; i++) {
				const x = cx - 180 * s + i * 120 * s;
				if (i < n) {
					const k = held[held.length - n + i];
					if (k >= 7) glowAt(r, x, cy, 0.4 * s, 0.8);
					drawRot(r, "kuji" + k, x, cy, 0, 0.7 * s);
				} else {
					r.save(); r.opacity(0.4);
					r.fillRect(x - 36 * s, cy - 56 * s, 72 * s, 112 * s, "#ffffff");
					r.restore();
				}
			}
		};

		// ======== 屋台ごとの切りかえ ========
		const inits = [initKingyo, (): void => {
			placePrizes();
		}, (): void => {
			sbPh = rand() * 6;
		}, (): void => {
			haneWait = 0.8;
		}, (): void => undefined];
		const updates = [updateKingyo, updateShateki, updateSaisen, updateHane, updateKuji];
		const draws = [drawKingyo, drawShateki, drawSaisen, drawHane, drawKuji];
		const tapCb = [tapKingyo, tapShateki, tapSaisen, tapHane, tapKuji];
		const howtoE = new g.E({ scene });
		scene.append(howtoE);
		const resultE = new g.E({ scene });
		scene.append(resultE);
		const clearE = (e: g.E): void => {
			while (e.children && e.children.length) e.children[0].destroy();
		};
		const showHowto = (): void => {
			clearE(howtoE);
			const st = STAGES[stage];
			howtoE.append(new g.FilledRect({ scene, cssColor: "rgba(40,16,30,0.45)", width: W, height: H }));
			// 説明の文字が読みやすいように、まん中に濃い板をしく
			howtoE.append(new g.FilledRect({ scene, cssColor: "rgba(40,16,30,0.72)", x: 90, y: 130, width: W - 180, height: 400 }));
			label(fontY, 40, W / 2, 150, "第" + (stage + 1) + "戦", "center", howtoE);
			label(fontW, 96, W / 2, 200, st.name, "center", howtoE);
			label(fontW, 30, W / 2, 340, st.how[0], "center", howtoE);
			label(fontC, 30, W / 2, 390, st.how[1], "center", howtoE);
			label(fontY, 34, W / 2, 470, "のこり " + Math.round(playSec[stage]) + " 秒", "center", howtoE);
		};
		const startStage = (): void => {
			phase = "howto"; phaseT = 0;
			inits[stage]();
			showHowto();
			se("count", 0.5);
		};
		const startPlay = (): void => {
			phase = "play"; phaseT = 0;
			clearE(howtoE);
			se("start", 0.6);
			popText("スタート！", fontY, 90, W / 2, 300, 0.8);
		};
		const endStage = (): void => {
			phase = "tally"; phaseT = 0;
			se("end", 0.6);
			if (stage === 4) {
				mult = kujiMult();
				popText("倍率 ×" + mult.toFixed(1), mult >= 1.5 ? fontY : mult < 1 ? fontC : fontW, 80, W / 2, 300, 1.4, -10);
			} else {
				popText(STAGES[stage].name + " +" + stageScore[stage] + "てん", fontY, 64, W / 2, 300, 1.4, -10);
			}
			if (stage === 3 && rally > maxRally) maxRally = rally;
		};

		// ======== 結果発表 ========
		interface EndItem { e: g.E; at: number; s: number; done: boolean; }
		const endItems: EndItem[] = [];
		const pop = (e: g.E, at: number, s = 1): void => {
			e.scaleX = e.scaleY = 0;
			e.modified();
			endItems.push({ e, at, s, done: false });
		};
		const centered = (l: g.Label): g.Label => {
			l.anchorX = 0.5;
			l.anchorY = 0.5;
			l.x += l.width / 2;
			l.y += l.fontSize / 2;
			return l;
		};
		const titleOf = (sc: number): string => {
			for (let i = 0; i < TITLES.length; i++) if (sc >= TITLES[i][0]) return TITLES[i][1];
			return TITLES[TITLES.length - 1][1];
		};
		const showResult = (): void => {
			phase = "result"; phaseT = 0;
			finalScore = Math.round(total * mult);
			g.game.vars.gameState.score = finalScore;
			se("finish", 0.7);
			hud.hide();
			resultE.append(new g.FilledRect({ scene, cssColor: "rgba(40,16,30,0.62)", width: W, height: H }));
			pop(centered(label(fontY, 60, W / 2, 20, "けっか発表！", "center", resultE)), 0);
			STAGES.forEach((st, i) => {
				if (i === 4) return;
				const y = 120 + i * 62;
				pop(centered(label(fontW, 40, 360, y, st.name, "center", resultE)), 0.3 + i * 0.25);
				pop(centered(label(fontY, 40, 640, y, stageScore[i] + "てん", "center", resultE)), 0.4 + i * 0.25);
			});
			pop(centered(label(fontW, 40, 440, 380, "ごうけい " + total + "てん", "center", resultE)), 1.4);
			const mf = mult >= 1.5 ? fontY : mult < 1 ? fontC : fontP;
			pop(centered(label(mf, 64, 860, 372, "× " + mult.toFixed(1), "center", resultE)), 2.0, 1.2);
			pop(centered(label(fontW, 88, W / 2, 460, finalScore + "てん", "center", resultE)), 2.8, 1.2);
			pop(centered(label(fontP, 46, W / 2, 580, "称号：" + titleOf(finalScore), "center", resultE)), 3.4);
			const stat = "金魚 " + caught + "ひき　景品 " + getCount + "こ　おさいせん " + yen + "円　羽根つき さいだい " + maxRally + "回";
			pop(centered(label(fontC, 26, W / 2, 650, stat, "center", resultE)), 3.8);
		};
		const updateResult = (): void => {
			endItems.forEach((it) => {
				if (phaseT < it.at) return;
				const t = Math.min(1, (phaseT - it.at) / 0.3);
				const s = it.s * (t < 1 ? 1.3 - Math.abs(Math.cos(t * Math.PI * 1.2)) * 0.3 * (1 - t) : 1) * Math.min(1, t * 3);
				it.e.scaleX = it.e.scaleY = s;
				it.e.modified();
				if (!it.done) {
					it.done = true;
					if (it.at === 2.0) {
						se("mult", 0.8); shake = 0.4; flash = 0.3; flashCol = "#ffe080";
					} else if (it.at === 2.8) {
						se("cheer", 0.7); confetti(50, W / 2, 500);
					} else if (it.at === 1.4) {
						se("roll", 0.6);
					} else {
						se("tap", 0.4);
					}
				}
			});
		};
		const drawResult = (r: g.Renderer): void => {
			drawImg(r, "keidai_bg", 0, 0);
			const good = mult >= 1;
			drawImg(r, "rays", W / 2 - 400, 100, 1, 1, 0.45 + Math.sin(phaseT * 4) * 0.15);
			const hop1 = good ? Math.abs(Math.sin(phaseT * 6)) * 20 : 0, hop2 = good ? Math.abs(Math.sin(phaseT * 6 + 1)) * 20 : 0;
			const cx3 = camX * 0.35;
			const y1 = sway(4) + flipIn(0.2), y2 = sway(5) - flipIn(0.35);
			const t1 = good ? Math.sin(phaseT * 6) * 0.05 : 0, t2 = good ? Math.sin(phaseT * 6 + 1) * 0.05 : 0;
			drawCard(r, good ? "panda_joy" : "panda_sad", 180 + cx3, 720 - hop1, 1, y1, cardPop(0.2), 1, t1, 36 - hop1);
			drawCard(r, good ? "ele_joy" : "ele_sad", 1090 + cx3, 720 - hop2, 1, y2, cardPop(0.35), 1, t2, 36 - hop2);
			drawKujiSlots(r, 1000, 120, 0.8);
		};

		// ======== はじめのタイトル ========
		const drawIntro = (r: g.Renderer): void => {
			drawImg(r, "keidai_bg", 0, 0);
			const s = Math.min(1, phaseT * 3);
			drawRot(r, "logo", W / 2, 300, Math.sin(phaseT * 3) * 0.03, 0.95 * (s < 1 ? s * 1.1 : 1));
			const hop1 = Math.abs(Math.sin(phaseT * 5)) * 20, hop2 = Math.abs(Math.sin(phaseT * 5 + 1)) * 20;
			const cx3 = camX * 0.35;
			const y1 = sway(4) + flipIn(0.5), y2 = sway(5) - flipIn(0.65);
			const t1 = Math.sin(phaseT * 5) * 0.05, t2 = Math.sin(phaseT * 5 + 1) * 0.05;
			drawCard(r, "panda_joy", 210 + cx3, 730 - hop1, 1, y1, cardPop(0.5), 1, t1, 36 - hop1);
			drawCard(r, "ele_joy", 1050 + cx3, 730 - hop2, 1, y2, cardPop(0.65), 1, t2, 36 - hop2);
		};
		const introLabel = label(fontY, 36, W / 2, 610, "5つの屋台をまわってハイスコアをめざせ！", "center");

		// ======== 入力 ========
		scene.onPointDownCapture.add((ev) => {
			if (phase !== "play") return;
			tapCb[stage](ev.point.x, ev.point.y);
		});
		// さいせんなげは、なぞってパンダを動かす
		scene.onPointMoveCapture.add((ev) => {
			if (phase === "play" && stage === 2) tapSaisen(ev.point.x + ev.startDelta.x);
		});

		// ======== 毎フレーム ========
		let lastCount = -1;
		scene.onUpdate.add(() => {
			phaseT += dt;
			clock += dt;
			camX = Math.sin(clock * 0.55) * 11 + Math.sin(clock * 1.7) * 3;
			camY = Math.sin(clock * 0.41) * 5;
			// 説明の板は、ステージの書き割りが立ち上がってから出す
			if (phase === "howto") {
				const o = Math.max(0, Math.min(1, (phaseT - 0.45) / 0.2));
				if (howtoE.opacity !== o) {
					howtoE.opacity = o; howtoE.modified();
				}
			}
			if (phase === "intro") {
				if (phaseT >= INTRO_SEC) {
					introLabel.destroy();
					startStage();
				}
			} else if (phase === "howto") {
				if (phaseT >= HOWTO_SEC) startPlay();
			} else if (phase === "play") {
				updates[stage]();
				const left = playSec[stage] - phaseT;
				const n = Math.ceil(left);
				if (n <= 3 && n > 0 && n !== lastCount) {
					lastCount = n; se("count", 0.4);
					popText(String(n), fontR, 80, W / 2, 560, 0.6);
				}
				if (left <= 0) endStage();
			} else if (phase === "tally") {
				if (stage <= 2) updates[stage]();
				if (stage === 4) updateKuji();
				if (phaseT >= TALLY_SEC) {
					stage++;
					lastCount = -1;
					if (stage >= STAGES.length) showResult();
					else startStage();
				}
			} else if (phase === "result") {
				updateResult();
			}
			// 演出
			shake = Math.max(0, shake - dt);
			flash = Math.max(0, flash - dt);
			for (let i = parts.length - 1; i >= 0; i--) {
				const p = parts[i];
				p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.vx *= 0.97; p.vy *= 0.97;
				p.rot += p.spin * dt;
				p.life -= dt;
				if (p.life <= 0) parts.splice(i, 1);
			}
			for (let i = fxs.length - 1; i >= 0; i--) {
				fxs[i].t += dt;
				if (fxs[i].t >= fxs[i].max) fxs.splice(i, 1);
			}
			for (let i = flyers.length - 1; i >= 0; i--) {
				const f = flyers[i];
				f.t += dt;
				if (f.t >= f.dur) {
					flyers.splice(i, 1);
					if (f.id.indexOf("fish") === 0) bowlPulse = 1;
				}
			}
			for (let i = pops.length - 1; i >= 0; i--) {
				const pp = pops[i];
				pp.life -= dt;
				pp.l.y += pp.vy * dt;
				pp.scale += (1 - pp.scale) * Math.min(1, dt * 14);
				pp.l.scaleX = pp.l.scaleY = pp.scale;
				pp.l.opacity = Math.min(1, pp.life * 3);
				pp.l.modified();
				if (pp.life <= 0) {
					pp.l.destroy(); pops.splice(i, 1);
				}
			}
			// 上の表示
			if (phase !== "result") {
				g.game.vars.gameState.score = total;
				setText(scoreLabel, total + "てん");
				const st = Math.min(stage, STAGES.length - 1);
				setText(timeLabel, phase === "play" ? "のこり " + Math.max(0, Math.ceil(playSec[st] - phaseT)) : "");
				let info = "";
				if (phase === "play" || phase === "tally") {
					if (stage === 0) info = "金魚 " + caught + "ひき";
					else if (stage === 1) info = "景品 " + getCount + "こ";
					else if (stage === 2) info = "おさいせん " + yen + "円";
					else if (stage === 3) info = rally + "回つづいた";
					else if (stage === 4) info = "倍率 ×" + kujiMult().toFixed(1);
				}
				setText(infoLabel, info);
				const showYen = stage === 2 && (phase === "play" || phase === "tally");
				if (showYen) {
					setText(yenLabel, "おさいせん " + yen + "円");
					yenLabel.x = sbX - yenLabel.width / 2;
					yenLabel.y = sbY + SBOX_H + 34;
					yenLabel.modified();
					yenLabel.show();
				} else if (yenLabel.visible()) {
					yenLabel.hide();
				}
			}
			view.modified();
		});

		view.draw = (r: g.Renderer): void => {
			r.save();
			if (shake > 0) r.translate(Math.sin(shake * 70) * shake * 18, Math.cos(shake * 53) * shake * 10);
			// ステージの始まり: 書き割りが手前にパタンと起き上がり、カメラが少しよってから引く
			if (phase === "howto" || phase === "intro" || phase === "result") {
				r.fillRect(0, 0, W, H, "#2a1622");
				const k = popUp(phaseT / 0.42);
				const z = phase === "howto" ? 1 + 0.07 * Math.max(0, 1 - phaseT / HOWTO_SEC) : 1;
				r.transform([z, 0, 0, z * Math.max(0.02, k), W / 2 * (1 - z), H - H * z * Math.max(0.02, k)]);
			}
			if (phase === "intro") drawIntro(r);
			else if (phase === "result") drawResult(r);
			else draws[stage](r);
			// 飛んでいくもの(金魚・おみくじ)
			flyers.forEach((f) => {
				if (f.t < 0) return;
				const t = f.t / f.dur;
				const x = f.x0 + (f.x1 - f.x0) * t, y = f.y0 + (f.y1 - f.y0) * t - Math.sin(t * Math.PI) * 160;
				drawRot(r, f.id, x, y, f.rot + t * 6, f.s * (1 - t * 0.4));
			});
			fxs.forEach((f) => {
				if (f.t < 0) return;
				const t = f.t / f.max;
				if (f.kind === "splash") {
					drawRot(r, "splash", f.x, f.y, 0, 0.6 + t * 0.8, 1 - t);
				} else if (f.kind === "hit") {
					r.save(); r.setCompositeOperation("lighter");
					drawRot(r, "flash", f.x, f.y, t * 3, (0.25 + t * 0.2) * f.s, 1 - t);
					r.setCompositeOperation("source-over"); r.restore();
				} else if (f.kind === "ring") {
					drawRot(r, "splash", f.x, f.y, 0, (0.4 + t * 0.6) * f.s, 1 - t);
				}
			});
			parts.forEach((p) => {
				r.save();
				r.opacity(Math.min(1, p.life / p.max * 2));
				if (p.img) {
					const a = img(p.img);
					const s = p.size / a.width;
					const c = Math.cos(p.rot) * s, si = Math.sin(p.rot) * s;
					r.transform([c, si, -si, c, p.x, p.y]);
					r.drawImage(surf[p.img], 0, 0, a.width, a.height, -a.width / 2, -a.height / 2);
				} else {
					r.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size * 0.6, p.col);
				}
				r.restore();
			});
			r.restore();
			// 上のおび(進み具合のちょうちん)
			if (phase !== "intro" && phase !== "result") {
				r.save(); r.opacity(0.6);
				r.fillRect(0, 0, W, 64, "#3a1e2a");
				r.restore();
				for (let i = 0; i < 5; i++) {
					const on = i <= stage;
					drawRot(r, on ? "chochin_on" : "chochin_off", 470 + i * 85, 34, 0, i === stage ? 0.8 : 0.6);
				}
			}
			if (flash > 0) {
				r.save();
				r.opacity(Math.min(0.6, flash * 2));
				r.fillRect(0, 0, W, H, flashCol);
				r.restore();
			}
		};
	});
	g.game.pushScene(scene);
}
