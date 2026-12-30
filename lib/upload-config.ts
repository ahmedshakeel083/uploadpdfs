function readPositiveInteger(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export const MAX_FILES = readPositiveInteger(
  process.env.NEXT_PUBLIC_MAX_FILES,
  1000,
);

export const MAX_FILE_SIZE = readPositiveInteger(
  process.env.NEXT_PUBLIC_MAX_FILE_SIZE,
  50 * 1024 * 1024,
);
