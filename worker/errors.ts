export function escapeError(error: unknown) {
  return error instanceof Error ? error.message : 'خطای نامشخص';
}

