"use client";

import { Player } from "@remotion/player";
import { SignalDeskHeroComposition } from "@/components/remotion/SignalDeskHeroComposition";

export function RemotionSignalDeck() {
  return (
    <div
      className="relative aspect-[1180/320] w-full overflow-hidden rounded-xl border border-ink/10 bg-ink shadow-desk"
      aria-label="Animated SignalDesk research signal"
    >
      <Player
        component={SignalDeskHeroComposition}
        durationInFrames={144}
        compositionWidth={1180}
        compositionHeight={320}
        fps={30}
        initialFrame={18}
        loop
        autoPlay
        controls={false}
        clickToPlay={false}
        acknowledgeRemotionLicense
        overflowVisible={false}
        renderLoading={() => null}
        moveToBeginningWhenEnded={false}
        spaceKeyToPlayOrPause={false}
        doubleClickToFullscreen={false}
        style={{
          width: "100%",
          height: "100%"
        }}
      />
    </div>
  );
}
