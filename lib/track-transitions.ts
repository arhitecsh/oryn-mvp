import type { TrackStatus, V1Track } from "./state-contracts";

const allowedTransitions: Record<TrackStatus, TrackStatus[]> = {
  draft: ["active", "cancelled"],
  active: ["paused", "resolved", "cancelled"],
  paused: ["active", "resolved", "cancelled"],
  resolved: [],
  cancelled: []
};

export function canTransitionTrack(from: TrackStatus, to: TrackStatus) {
  return allowedTransitions[from].includes(to);
}

export function transitionTrack(track: V1Track, status: TrackStatus, at: string): V1Track {
  if (track.status === status) {
    return track;
  }
  if (!canTransitionTrack(track.status, status)) {
    throw new Error(`Invalid Track transition: ${track.status} -> ${status}`);
  }
  return {
    ...track,
    status,
    updatedAt: at,
    resolvedAt: status === "resolved" ? at : undefined
  };
}
