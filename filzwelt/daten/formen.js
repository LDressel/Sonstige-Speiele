// Zauberwerkstatt: Formen (Punkte zwischen -1 und 1) und was woraus wird
const bogen = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1))), P2 = Math.PI * 2;
export const FORMEN = {
  kreis: bogen(60, t => [Math.sin(t * P2) * .92, -Math.cos(t * P2) * .92]),
  zickzack: [[-1, .5], [-.6, -.5], [-.2, .5], [.2, -.5], [.6, .5], [1, -.5]],
  herz: bogen(70, t => { const a = t * P2; return [Math.sin(a) ** 3 * .98, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16.2 - .06]; }),
  stern: bogen(11, t => { const i = Math.round(t * 10), r = i % 2 ? .46 : 1; return [Math.sin(i * Math.PI / 5) * r, -Math.cos(i * Math.PI / 5) * r + .06]; }),
  spirale: bogen(90, t => { const a = t * P2 * 2.1; return [Math.sin(a) * (.1 + .88 * t), -Math.cos(a) * (.1 + .88 * t)]; }),
};
// Bild _0 = vorher, _1 = nachher; Sprechtext zauber_<name>
export const VERZAUBERN = ['wolke', 'spinne', 'dornen', 'geist', 'matsch'];
// Schwierigkeit: naeh = erlaubter Abstand, deck = so viel der Form muss getroffen sein, genau = so viel des Gemalten muss passen, spur = wie deutlich die Form vorgezeichnet ist
export const STUFEN = [
  { naeh: 54, deck: .93, genau: .80, spur: 1, doppelt: 0, ab: 0 },
  { naeh: 51, deck: .94, genau: .83, spur: .55, doppelt: 1, ab: 2 },
  { naeh: 49, deck: .94, genau: .85, spur: .22, doppelt: 2, ab: 5 },
];
