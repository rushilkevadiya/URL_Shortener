const express = require("express");
const User = require("../Models/user");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth");

async function HandleUserSignup(req, res) {
    const { username, password, email } = req.body;

    await User.create({
        username,
        password,
        email
    });

    return res.redirect("/");

}

async function HandleUserLogin(req, res) {
    const { password, email } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
        return res.render("login", { error: "Invalid Username or Password" });
    }

    //const sessionToken = uuidv4();
    const token=setUser(/*sessionToken, */User);
    res.cookie("uid", /*sessionToken*/token);

    return res.redirect("/");

}

module.exports = { HandleUserSignup, HandleUserLogin };