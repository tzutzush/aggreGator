import {User} from "../lib/db/queries/users";
import {createFeedFollow, deleteFeedFollow, getFeedFollowsForUser} from "../lib/db/queries/follows";
import {getFeedByURL} from "../lib/db/queries/feeds";
import {UserCommandHandler} from "./commands";

export const handlerFollow: UserCommandHandler = async (cmdName: string, user: User, ...args: string[]) => {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <feed_url>`);
    }
    const feedURL = args[0];
    const feed = await getFeedByURL(feedURL);
    if (!feed) {
        throw new Error(`Feed not found: ${feedURL}`);
    }

    const ffRow = await createFeedFollow(user.id, feed.id);

    console.log(`Feed follow created:`);
    printFeedFollow(ffRow.userName, ffRow.feedName);
}

export const handlerListFeedFollows: UserCommandHandler = async (cmdName: string, user: User, ...args: string[]) => {
    const feedFollows = await getFeedFollowsForUser(user.id);
    if (feedFollows.length === 0) {
        console.log(`No feed follows found for this user.`);
        return;
    }

    console.log(`Feed follows for user %s:`, user.id);
    for (let ff of feedFollows) {
        console.log(`* %s`, ff.feedname);
    }
}

export const handlerUnfollow: UserCommandHandler = async (cmdName: string, user: User, ...args: string[]) => {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <feed_url>`);
    }
    const feedURL = args[0];
    const feed = await getFeedByURL(feedURL);
    if (!feed) {
        throw new Error(`Feed not found: ${feedURL}`);
    }
    await deleteFeedFollow(user.id, feed.id)
}

export function printFeedFollow(username: string, feedname: string) {
    console.log(`* User:          ${username}`);
    console.log(`* Feed:          ${feedname}`);
}
