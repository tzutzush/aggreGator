import {db} from "..";
import {users} from "../schema";
import {eq} from "drizzle-orm/sql/expressions/conditions";

export async function createUser(name: string) {
    const existingUser = await getUser(name)
    if (existingUser) {
        throw new Error("User already exists!");
    } else {
        const [result] = await db.insert(users).values({name: name}).returning();
        return result;
    }
}

export async function getUser(name: string) {
    const [result] = await db.select().from(users).where(eq(users.name, name));
    return result;
}

export async function getUserById(id: string) {
    const [result] = await db.select().from(users).where(eq(users.id, id))
    return result
}

export async function getUsers() {
    return db.select().from(users);
}

export async function deleteUser(name: string) {
    await db.delete(users).where(eq(users.name, name));
}

export async function deleteAllUsers() {
    await db.delete(users)
}

export type User = typeof users.$inferSelect;