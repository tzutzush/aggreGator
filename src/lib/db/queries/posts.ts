import { posts } from "../schema";
import { db } from "../index";
import { inArray, sql } from "drizzle-orm";

export async function createPost(
  title: string,
  description: string,
  url: string,
  publishedAt: Date,
  feedId: string,
): Promise<Post> {
  console.log(
    `Creating post with parameters ${title}, ${description}, ${url}, ${publishedAt}, ${feedId} `,
  );
  const result = await db
    .insert(posts)
    .values({
      title: title,
      url: url,
      description: description,
      publishedAt: publishedAt,
      feedId: feedId,
    })
    .returning();
  return result[0];
}

export async function getPostsForUser(feedIds: string[], numberOfPosts: number): Promise<Post[]> {
  const result: Post[] = await db
    .select()
    .from(posts)
    .where(inArray(posts.feedId, feedIds))
    .orderBy(
      sql`${posts.publishedAt}
    asc nulls first`,
    )
    .limit(numberOfPosts);
  return result;
}

export type Post = typeof posts.$inferSelect;
