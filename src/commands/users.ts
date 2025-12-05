import {readConfig, setUser} from "../config.js";
import {createUser, deleteAllUsers, deleteUser, getUser, getUsers} from "../lib/db/queries/users";
import {deleteAllFeeds} from "../lib/db/queries/feeds";

export async function handlerLogin(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <name>`);
    }
    const userName = args[0];
    const user = await getUser(userName);
    if (!user) {
        throw new Error(`User does not exist`);
    }
    setUser(user.name)
    console.log("User switched successfully!");

}

export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <name>`);
    }
    const userName = args[0];
    const user = await createUser(userName)
    setUser(user.name);
    console.log("User created successfully!");
    console.log(user);
}

export async function handlerDelete(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <name>`);
    }
    const userName = args[0];
    const user = await getUser(userName);
    if (!user) {
        throw new Error(`User does not exist`);
    } else {
        await deleteUser(user.name);
        console.log("User deleted successfully!");
    }
}

export async function handlerReset() {
    await deleteAllUsers();
    await deleteAllFeeds()
    console.log("All users deleted successfully!");
    console.log("All feeds deleted successfully!");
}

export async function handlerListUsers() {
    const currentUser = readConfig().currentUserName
    const results = await getUsers()
    for (const result of results) {
        console.log(`* ${result.name} ${result.name === currentUser ? "(current)" : ""}`);
    }
}