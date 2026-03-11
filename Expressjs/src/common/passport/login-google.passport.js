import passport from "passport";
import { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from "../constant/app.constant.js";

import { Strategy as GoogleStrategy } from "passport-google-oauth20"
// var GoogleStrategy = require('passport-google-oauth20').Strategy;

export const initLoginGooglePassport = () => {
    passport.use(new GoogleStrategy({
        clientID: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        callbackURL: "http://localhost:3069/api/auth/google/callback"
    },
        function (accessTokenGG, refreshTokenGG, profile, cb) {
            console.log({ accessTokenGG, refreshTokenGG, profile });
            //hợp lệ
            return cb(null, "token");
            //không hợp lệ
            return cb("err", null);
        },
    ));
}

