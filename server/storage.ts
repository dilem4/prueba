import { 
  users, 
  favorites, 
  notes, 
  type User, 
  type UpsertUser, 
  type Favorite, 
  type InsertFavorite,
  type Note,
  type InsertNote
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Favorites
  getFavorites(userId: string): Promise<Favorite[]>;
  addFavorite(data: InsertFavorite): Promise<Favorite>;
  removeFavorite(userId: string, projectSlug: string): Promise<void>;
  isFavorite(userId: string, projectSlug: string): Promise<boolean>;
  
  // Notes
  getNotes(userId: string): Promise<Note[]>;
  getNote(userId: string, projectSlug: string): Promise<Note | undefined>;
  upsertNote(data: InsertNote): Promise<Note>;
  deleteNote(userId: string, projectSlug: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Favorites
  async getFavorites(userId: string): Promise<Favorite[]> {
    return db.select().from(favorites).where(eq(favorites.userId, userId));
  }

  async addFavorite(data: InsertFavorite): Promise<Favorite> {
    const [favorite] = await db.insert(favorites).values(data).returning();
    return favorite;
  }

  async removeFavorite(userId: string, projectSlug: string): Promise<void> {
    await db
      .delete(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.projectSlug, projectSlug)));
  }

  async isFavorite(userId: string, projectSlug: string): Promise<boolean> {
    const [favorite] = await db
      .select()
      .from(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.projectSlug, projectSlug)));
    return !!favorite;
  }

  // Notes
  async getNotes(userId: string): Promise<Note[]> {
    return db.select().from(notes).where(eq(notes.userId, userId));
  }

  async getNote(userId: string, projectSlug: string): Promise<Note | undefined> {
    const [note] = await db
      .select()
      .from(notes)
      .where(and(eq(notes.userId, userId), eq(notes.projectSlug, projectSlug)));
    return note || undefined;
  }

  async upsertNote(data: InsertNote): Promise<Note> {
    const existing = await this.getNote(data.userId, data.projectSlug);
    if (existing) {
      const [updated] = await db
        .update(notes)
        .set({ content: data.content, updatedAt: new Date() })
        .where(eq(notes.id, existing.id))
        .returning();
      return updated;
    }
    const [note] = await db.insert(notes).values(data).returning();
    return note;
  }

  async deleteNote(userId: string, projectSlug: string): Promise<void> {
    await db
      .delete(notes)
      .where(and(eq(notes.userId, userId), eq(notes.projectSlug, projectSlug)));
  }
}

export const storage = new DatabaseStorage();
