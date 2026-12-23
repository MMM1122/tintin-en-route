import type { ReactNode } from "react";
import type { LocationId } from "@/content/types";
import { DesertArt, IslandArt, ObservatoryArt, RailwayArt, UnmappedArt } from "./Landscapes";
import { BellhavenDistance, Gulls, Sailboat } from "./Town";
import { C, Ink } from "./kit";

const BellhavenCard = () => (
  <>
    <BellhavenDistance sunX={470} />
    <Gulls at={[[560, 200], [620, 240], [300, 260]]} />
    <Ink w={3}><Sailboat x={420} y={610} s={1.2} sail={C.mustard} /><path d="M0 690H1600V900H0Z" fill={C.sand} /></Ink>
  </>
);

const views: Partial<Record<LocationId, { box: string; art: () => ReactNode }>> = {
  bellhaven: { box: "140 60 1060 630", art: BellhavenCard },
  railway: { box: "560 160 860 511", art: () => <RailwayArt still /> },
  observatory: { box: "300 130 1130 672", art: ObservatoryArt },
  desert: { box: "240 120 1120 666", art: DesertArt },
  island: { box: "230 130 1150 684", art: IslandArt },
  unmapped: { box: "120 140 1360 740", art: UnmappedArt },
};

/** The picture side of a postcard. */
export function PostcardPicture({ id, className }: { id: LocationId; className?: string }) {
  const v = views[id];
  if (!v) return null;
  const Art = v.art;
  return <svg viewBox={v.box} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true"><Art /></svg>;
}
