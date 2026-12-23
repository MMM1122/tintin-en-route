import Link from "next/link";
import { UnmappedArt } from "@/components/illustrations/Landscapes";

export default function NotFound() {
  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-ivory px-5">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-70" aria-hidden="true"><UnmappedArt /></svg>
      <div className="sheet relative max-w-xl p-8">
        <h1 className="text-4xl sm:text-5xl">The map stops here</h1>
        <p className="mt-4 text-xl">Either this place has not been drawn yet, or somebody has folded the page.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/newsroom" className="btn">Back to the newsroom</Link>
          <Link href="/atlas" className="btn btn-plain">Try the atlas</Link>
        </div>
      </div>
    </div>
  );
}
