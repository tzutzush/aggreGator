import {createFeed, Feed, getFeeds, getFeedsOrderedByDate} from "../lib/db/queries/feeds";
import {User} from "../lib/db/queries/users";
import {createFeedFollow} from "../lib/db/queries/follows";
import {UserCommandHandler} from "./commands";

export const handlerAddFeed: UserCommandHandler = async (cmdName: string, user: User, ...args: string[]
) => {
    if (args.length !== 2) {
        throw new Error(`usage: ${cmdName} <name>`);
    }
    const feedName = args[0];
    const feedURL = args[1];
    const feed = await createFeed(feedName, feedURL)
    await createFeedFollow(user.id, feed.id)
    printFeed(feed, user)
}

export async function handlerListFeeds() {
    const feeds: Feed[] = await getFeeds()
    for (const feed of feeds) {
        console.log(`URl: ${feed.url}, Name of feed: ${feed.name}`)
    }
}

export async function getNextFeedToFetch(): Promise<Feed> {
    const feeds: Feed[] = await getFeedsOrderedByDate();
    return feeds[0];
}

function printFeed(feed: Feed, user: User) {
    console.log(`User: ${user}, feed: ${feed}`);
}