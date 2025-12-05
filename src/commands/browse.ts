import { UserCommandHandler } from "./commands";
import { User } from "../lib/db/queries/users";
import { getFeedFollowsForUser } from "../lib/db/queries/follows";
import { getPostsForUser, Post } from "../lib/db/queries/posts";

export const handlerBrowse: UserCommandHandler = async (
  cmdName: string,
  user: User,
  ...args: string[]
) => {
  const numberOfPosts = Number(args[0]) || 2;
  const feedList = await getFeedFollowsForUser(user.id);
  const feedIdList = feedList.map((feed) => feed.feed_id);
  const postList: Post[] = await getPostsForUser(feedIdList, numberOfPosts);
  for (const post of postList) {
    console.log(`${post.title}`);
  }
};
