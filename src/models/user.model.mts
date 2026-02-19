import mongodb from '../database/index.mts';
import type { User } from "./types.mts";


async function getUserbyEmail(email: string) {
    const user = await mongodb.getDb().collection<User>('users').findOne({ email: email });
    return user;
}

async function createUser(user: User) {
    if (user.email) {
        const existingUser = await getUserbyEmail(user.email);
        if (existingUser) {
            console.log("error: account with that email already exists");
            return null;
        }
    }
    const result = await mongodb.getDb().collection<User>('users').insertOne(user);
    console.log("CreateUserresult:", result);
    return result;
}

export default {
    getUserbyEmail,
    createUser
};
