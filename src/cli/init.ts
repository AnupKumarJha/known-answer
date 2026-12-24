/** `known-answer init`: a list and a formula that work at once, to be replaced by one's own. */
import { existsSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Unusable } from './unusable.ts';

const CODE = `/** Wind chill in °F, from air temperature in °F and wind speed in miles per hour (US National Weather Service, 2001). */
export function windChill(tempF, windMph) {
  if (tempF > 50 || windMph <= 3) return NaN;
  const v = windMph ** 0.16;
  return 35.74 + 0.6215 * tempF - 35.75 * v + 0.4275 * tempF * v;
}
`;

const range = (from: number, to: number, step: number) =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

const LIST = `{
  "knownAnswers": 1,
  "code": ["wind.js"],
  "groups": [
    {
      "id": "chart",
      "title": "National Weather Service chart",
      "about": "Cells of the printed wind chill chart.",
      "checks": [
        {
          "id": "nws-0-15",
          "claim": "At 0 °F and a 15 mph wind the wind chill is -19 °F",
          "source": {
            "title": "NWS Wind Chill Chart",
            "where": "text beside the chart",
            "url": "https://www.weather.gov/safety/cold-wind-chill-chart"
          },
          "printed": "-19",
          "expected": -19,
          "tolerance": 0.5,
          "toleranceReason": "the chart prints whole degrees",
          "unit": "°F",
          "inputs": { "tempF": 0, "windMph": 15 },
          "run": { "js": "wind.js#windChill", "args": [0, 15] }
        }
      ]
    }
  ],
  "grid": {
    "run": { "js": "wind.js#windChill" },
    "inputs": {
      "tempF": [${range(40, -45, -5).join(', ')}],
      "windMph": [${range(5, 60, 5).join(', ')}]
    },
    "step": 1
  }
}
`;

/** Writes the two files, or nothing if either is already there. */
export function init(folder: string): string {
  const files = { 'known-answers.json': LIST, 'wind.js': CODE };
  const there = Object.keys(files).filter((f) => existsSync(resolve(folder, f)));
  if (there.length > 0)
    throw new Unusable(
      `${there.join(' and ')} ${there.length === 1 ? 'is' : 'are'} already here, and nothing was written.`,
    );
  for (const [name, text] of Object.entries(files))
    writeFileSync(resolve(folder, name), text, { flag: 'wx' });
  return `Wrote known-answers.json and wind.js, a formula with one published value to check it.
Try, in this order:
  known-answer run
  known-answer lint
  known-answer plant
  known-answer next
Then put your own code and values in their place.`;
}
