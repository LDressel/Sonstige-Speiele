// Kinderzimmer: alles, was man antippen kann. x/y/r = Tippkreis bzw. rechteck auf der 1600x1200-Bühne.
export default {
  name: 'kinderzimmer',
  // Boden: wo Helena laufen darf. Links stehen Bett und Tisch, dort nur weiter vorne.
  boden: { x: [230, 1400], y: [815, 1000], hindernis: { bisX: 500, abY: 925 } },
  start: { helena: [740, 930], katze: [1085, 905], ball: [1000, 985] },
  sterntoene: [523.25, 587.33, 659.25, 783.99, 880],
  ueberraschungen: ['ente', 'ballon', 'blume'],
  hinweise: ['lampe', 'schrank', 'uhr', 'sterne', 'ball', 'katze', 'teddy'],
};
