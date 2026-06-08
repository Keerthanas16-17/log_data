import { z } from "zod";

export const LogSchema = z.object({
  id: z.string(),
  logLevel: z.string(),
  timestamp: z.string(),
  shortMessage: z.string(),
  logMessage: z.string(),
  user: z.string(),
  role: z.string(),
  module: z.string(),
  status: z.string(),
  ipAddress: z.string(),
  location: z.string(),
  countryCode: z.string(),
  isNew: z.boolean(),
  isPinned: z.boolean(),
  isResolved: z.boolean(),
  affectedRecords: z.number(),
  durationMs: z.number(),
  tags: z.array(z.string()),
  priority: z.number(),
  avatarColor: z.string(),
});

export type LogSchemaType = z.infer<typeof LogSchema>;
