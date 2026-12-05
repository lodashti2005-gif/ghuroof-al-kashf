/** Counts only canonical scene clues, never repeated shared entries or decoys. */
export function uniqueSceneEvidenceIds(
  views: ReadonlyArray<{ evidence: ReadonlyArray<{ evidenceId: string }> }>,
): string[] {
  return [...new Set(views.flatMap((view) => view.evidence.map((item) => item.evidenceId)))];
}

export function foundSceneEvidence(ids: readonly string[], unlocked: readonly string[]): string[] {
  const discovered = new Set(unlocked);
  return [...new Set(ids)].filter((id) => discovered.has(id));
}