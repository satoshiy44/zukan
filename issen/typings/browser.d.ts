// ブラウザのタップ時刻を直接受け取るための、最小限の型(ブラウザ以外では undefined)
interface TapEventLike { timeStamp: number; }
interface WindowLike {
	addEventListener(type: string, fn: (e: TapEventLike) => void, opt?: { capture?: boolean; passive?: boolean }): void;
	performance?: { now(): number };
}
declare const window: WindowLike | undefined;
