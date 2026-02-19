import argon2 from "argon2";
import { generateToken, validator } from "./utils.mts";
import userModel from "../models/user.model.mts";
import type { User } from "../models/types.mts";
import { UserSchema } from "../database/json-schema.ts";
import { create } from "domain";

export async function login(email:string, password:string) {
  // Check if the user exists in the database. the user will be providing an email as identifier...so we will need a function in the model to retrieve a user by email
  let user: User | null = null;
  let token = null;
    user = await userModel.getUserbyEmail(email);
    // check to see if a user was found, And that the password provided matches the one returned from the database. Remember that the password in the database is hashed and salted...so we need to use argon2 to verify it "argon2.verify(password, passwordHash)"
    if (user && await argon2.verify(user.password, password)) {
      token = generateToken(user);
    }
    
   // If the user exists and password matches...then generate a token using jsonwebtoken
    // Send back the token and some user info to the route either or both could be null.
    console.log("user.service user:", user);
    return { user, token };
};

export async function register(email:string, password:string, name:string) {
    const hashedPassword = await argon2.hash(password);
    const newUser = {
        email,
        password: hashedPassword,
        name,
        createdAt: new Date(),
        modifiedAt: new Date()
    }
    
    validator(UserSchema, newUser) //UserSchema needs to be imported from our json-schema file.
    // create user
    const createdUser = await userModel.createUser(newUser);
    return createdUser;
}