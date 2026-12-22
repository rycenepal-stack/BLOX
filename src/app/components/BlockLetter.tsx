import type { CSSProperties } from 'react';

const LETTERS = {
  B: ['###.', '#..#', '###.', '#..#', '###.'],
  L: ['#...', '#...', '#...', '#...', '####'],
  O: ['####', '#..#', '#..#', '#..#', '####'],
  X: ['#..#', '#..#', '.##.', '#..#', '#..#'],
};
export type Letter = keyof typeof LETTERS;

// Draws a letter out of studded cubes. Row order matters: each cube covers the side of the one before it.
export default function BlockLetter({ letter }: { letter: Letter }) {
  return (
    <svg className="letter" viewBox="-1 -1 48 58" aria-hidden="true">
      {LETTERS[letter].flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === '#' ? (
            <g key={`${x}${y}`} className="cube" style={{ '--i': (4 - y) * 4 + x } as CSSProperties}>
              <path className="cube-side" d={`M${x * 10} ${y * 10 + 10}l5 5h10v-10l-5-5z`} />
              <rect className="cube-face" x={x * 10} y={y * 10} width="10" height="10" />
              <circle className="cube-stud" cx={x * 10 + 5.4} cy={y * 10 + 5.4} r="2.7" />
              <circle className="cube-face" cx={x * 10 + 4.8} cy={y * 10 + 4.8} r="2.7" />
            </g>
          ) : null
        )
      )}
    </svg>
  );
}
