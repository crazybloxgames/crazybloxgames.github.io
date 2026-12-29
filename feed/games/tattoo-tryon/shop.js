// Кошелёк, машинки и чернила. Всё хранится в браузере игрока.
const STORE = 'tattoo-game.wallet';
export const INK_PRICE = [30, 60, 60, 60, 60], PAY = [90, 75, 65]; // по трафаретам
// magnet: насколько далеко игла сама находит линию; hop: как быстро ползёт; r: толщина проявки; eco: расход чернил; calm: неудобство клиенту; body: цвет корпуса
export const MACHINES = [
  { price: 0, magnet: 56, hop: 4, r: 10, eco: 1, calm: 1, body: 0x6a45e0 },
  { price: 300, magnet: 68, hop: 6, r: 11, eco: .8, calm: .85, body: 0xd8434a },
  { price: 700, magnet: 80, hop: 9, r: 12, eco: .65, calm: .65, body: 0xe0aa2e }
];
const fresh = () => ({ coins: 50, ink: [100, 0, 0, 0, 0], own: [true, false, false], m: 0 });
export const wallet = (() => { try { return { ...fresh(), ...JSON.parse(localStorage.getItem(STORE)) }; } catch { return fresh(); } })();
export const save = () => { try { localStorage.setItem(STORE, JSON.stringify(wallet)); } catch {} };
export const machine = () => MACHINES[wallet.m];
// плата: трафарет, звёзды, сколько набито своими руками, довольный клиент, режим
export function reward(design, stars, done, calm, hard) {

  return Math.round((PAY[design] ?? 80) * [.6, 1, 1.5][stars - 1] * (.3 + .7 * done) * (hard ? 1.3 : 1) + (calm > 66 ? 20 : 0));
}
export function buyInk(i) { if (wallet.coins < INK_PRICE[i] || wallet.ink[i] >= 100) return false; wallet.coins -= INK_PRICE[i]; wallet.ink[i] = 100; save(); return true; }
export function buyMachine(i) { if (wallet.own[i] || wallet.coins < MACHINES[i].price) return false; wallet.coins -= MACHINES[i].price; wallet.own[i] = true; wallet.m = i; save(); return true; }
// совсем нечем работать и не на что купить — поставщик даёт чёрные в долг, чтобы игра не встала
export function lend() { if (wallet.ink.some(v => v > 0) || wallet.coins >= INK_PRICE[0]) return false; wallet.ink[0] = 50; save(); return true; }
