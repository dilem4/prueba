import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Node types for the flow visualization
export const nodeTypeEnum = z.enum([
  "trigger",
  "scraper", 
  "filter",
  "action",
  "output",
  "ai",
  "agent",
  "notification",
  "database",
  "tool"
]);

export type NodeType = z.infer<typeof nodeTypeEnum>;

// Sub-node that feeds data into an agent
export const subNodeSchema = z.object({
  id: z.string(),
  label: z.string(),
  icon: z.string(),
  serviceKey: z.string().optional(),
  connectionLabel: z.string().optional(),
});

export type SubNode = z.infer<typeof subNodeSchema>;

// Single node in the flow
export const flowNodeSchema = z.object({
  id: z.string(),
  type: nodeTypeEnum,
  label: z.string(),
  description: z.string(),
  icon: z.string(),
  logoUrl: z.string().optional(),
  serviceKey: z.string().optional(),
  position: z.object({
    x: z.number(),
    y: z.number(),
  }),
  status: z.enum(["active", "idle", "processing"]).default("idle"),
  subNodes: z.array(subNodeSchema).optional(),
});

export type FlowNode = z.infer<typeof flowNodeSchema>;

// Connection between nodes
export const flowEdgeSchema = z.object({
  id: z.string(),
  source: z.string(),
  target: z.string(),
  label: z.string().optional(),
  labelStyle: z.enum(["default", "success", "error", "warning", "info"]).optional(),
  animated: z.boolean().default(true),
  dashed: z.boolean().optional(),
});

export type FlowEdge = z.infer<typeof flowEdgeSchema>;

// Statistics for the management panel
export const projectStatsSchema = z.object({
  propertiesFound: z.number(),
  contactsCaptured: z.number(),
  emailsSent: z.number(),
  aiCallsMade: z.number(),
  successRate: z.number(),
  lastRun: z.string(),
});

export type ProjectStats = z.infer<typeof projectStatsSchema>;

// Captured contact data
export const capturedContactSchema = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string().optional(),
  email: z.string().optional(),
  property: z.string(),
  source: z.string(),
  capturedAt: z.string(),
  status: z.enum(["new", "contacted", "interested", "converted"]),
});

export type CapturedContact = z.infer<typeof capturedContactSchema>;

// Configuration for the automation
export const automationConfigSchema = z.object({
  scheduleStart: z.string(),
  scheduleEnd: z.string(),
  intervalMinutes: z.number(),
  sources: z.array(z.string()),
  filterOnlyPrivate: z.boolean(),
  maxAgeHours: z.number(),
  emailNotifications: z.boolean(),
  aiAssistant: z.boolean(),
});

export type AutomationConfig = z.infer<typeof automationConfigSchema>;

// Complete project definition
export const projectSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.array(z.string()),
  thumbnailGradient: z.object({
    from: z.string(),
    to: z.string(),
  }),
  nodes: z.array(flowNodeSchema),
  edges: z.array(flowEdgeSchema),
  stats: projectStatsSchema,
  contacts: z.array(capturedContactSchema),
  config: automationConfigSchema,
  benefits: z.array(z.string()),
  createdAt: z.string(),
});

export type Project = z.infer<typeof projectSchema>;

// User favorites - stores which projects a user has favorited
export const favorites = pgTable(
  "favorites",
  {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    userId: varchar("user_id").notNull().references(() => users.id),
    projectSlug: varchar("project_slug").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
  },
  (table) => [
    index("IDX_favorites_user").on(table.userId),
    index("IDX_favorites_project").on(table.projectSlug),
  ],
);

export const insertFavoriteSchema = createInsertSchema(favorites).omit({
  id: true,
  createdAt: true,
});
export type InsertFavorite = z.infer<typeof insertFavoriteSchema>;
export type Favorite = typeof favorites.$inferSelect;

// User notes - stores notes/annotations for projects
export const notes = pgTable(
  "notes",
  {
    id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
    userId: varchar("user_id").notNull().references(() => users.id),
    projectSlug: varchar("project_slug").notNull(),
    content: text("content").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (table) => [
    index("IDX_notes_user").on(table.userId),
    index("IDX_notes_project").on(table.projectSlug),
  ],
);

export const insertNoteSchema = createInsertSchema(notes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertNote = z.infer<typeof insertNoteSchema>;
export type Note = typeof notes.$inferSelect;
