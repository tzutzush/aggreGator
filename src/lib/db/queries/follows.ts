import { feed_follows, feeds, users } from "../schema";
import { db } from "../index";
import { and, eq } from "drizzle-orm/sql/expressions/conditions";

export async function createFeedFollow(user_id: string, feed_id: string) {
  const [newFeedFollow] = await db.insert(feed_follows).values({ feed_id, user_id }).returning();

  const [result] = await db
    .select({
      id: feed_follows.id,
      createdAt: feed_follows.createdAt,
      updatedAT: feed_follows.updatedAt,
      user_id: feed_follows.user_id,
      feed_id: feed_follows.feed_id,
      feedName: feeds.name,
      userName: users.name,
    })
    .from(feed_follows)
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .where(and(eq(feed_follows.id, newFeedFollow.id), eq(users.id, newFeedFollow.user_id)));

  return result;
}

export async function getFeedFollowsForUser(
  user_id: string,
): Promise<(FeedFollow & { feedname: string })[]> {
  const result = await db
    .select({
      id: feed_follows.id,
      createdAt: feed_follows.createdAt,
      updatedAt: feed_follows.updatedAt,
      user_id: feed_follows.user_id,
      feed_id: feed_follows.feed_id,
      feedname: feeds.name,
    })
    .from(feed_follows)
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .where(eq(feed_follows.user_id, user_id));

  return result;
}

export async function deleteFeedFollow(user_id: string, feed_id: string) {
  await db
    .delete(feed_follows)
    .where(and(eq(feed_follows.feed_id, feed_id), eq(feed_follows.user_id, user_id)));
}

export type FeedFollow = typeof feed_follows.$inferSelect;
