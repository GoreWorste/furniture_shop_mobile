export const STATUS_TRANSITIONS: Record<string, string[]> = {
  NEW: ['PENDING', 'CANCELLED'],
  PENDING: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['COMPLETED', 'CANCELLED'],
  COMPLETED: [],
  CANCELLED: [],
};

export const getAllowedNextStatusCodes = (code: string) => STATUS_TRANSITIONS[code] ?? [];
