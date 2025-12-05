import { db } from "../index";
import { feeds } from "../schema";
import { eq } from "drizzle-orm/sql/expressions/conditions";
import { sql } from "drizzle-orm";

export async function getFeed(name: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.name, name));
  return result;
}

export async function getFeeds(): Promise<Feed[]> {
  const result: Feed[] = await db.select().from(feeds);
  return result;
}

export async function getFeedsOrderedByDate(): Promise<Feed[]> {
  const result: Feed[] = await db
    .select()
    .from(feeds)
    .orderBy(
      sql`${feeds.lastFetchedAt}
    asc nulls first`,
    )
    .limit(1);
  return result;
}

export async function createFeed(name: string, url: string): Promise<Feed> {
  const existingFeed = await getFeed(name);
  if (existingFeed) {
    throw new Error("Feed already exists!");
  } else {
    const [result] = await db.insert(feeds).values({ name: name, url: url }).returning();
    return result;
  }
}

export async function deleteAllFeeds() {
  await db.delete(feeds);
}

export async function markFeedFetched(feedId: string) {
  await db
    .update(feeds)
    .set({
      lastFetchedAt: sql`NOW
        ()`,
    })
    .where(eq(feeds.id, feedId));
}

export async function getFeedByURL(url: string): Promise<Feed> {
  const result: Feed[] = await db.select().from(feeds).where(eq(feeds.url, url));
  return result[0];
}

export type Feed = typeof feeds.$inferSelect;
