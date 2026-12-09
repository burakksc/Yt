// Short: "SS Baychimo" in the flat-gradient style (GradKit). Same narration/titles as BaychimoLine.
import { makeLineShort } from "./LineKit";
import { BAY_STORY, BAY_FRAMES } from "./BaychimoLine";
import { Fx, makeImgScene, Move, NoBg } from "./GradKit";

const PLAN: Record<string, [Move, Fx]> = {
  hook: ["in", "snow"], ship: ["right", "none"], ice: ["in", "snow"], camp: ["left", "snow"], storm: ["out", "blizzard"],
  seen: ["right", "snow"], decades: ["in", "aurora"], last: ["up", "aurora"], search: ["left", "snow"], end: ["in", "fog"],
};
const visuals = Object.fromEntries(
  BAY_STORY.map((s) => [s.id, makeImgScene(`gizem/baychimo_grad/${s.id}.png`, PLAN[s.id][0], PLAN[s.id][1], s.sec, s.id === "storm" ? "gizem/baychimo_grad/empty.png" : undefined, 0.55)]),
);
export const BAYG_FRAMES = BAY_FRAMES;
export const BaychimoGradShort = makeLineShort({
  story: BAY_STORY, visuals, voiceDir: "gizem/baychimo/en", bed: "gizem/bed_cristales.m4a", Background: NoBg, bg: "#050b18",
});
