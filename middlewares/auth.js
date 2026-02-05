const { getUser } = require("../service/auth");


async function authMiddleware(req, res, next) {

    const userUid = req.cookies.uid;
    if (!userUid) {
        return res.redirect("/login");
    }
    const user = getUser(userUid);
    if (!user) {
        return res.redirect("/login");
    }
    req.user = user;
    next();
}

async function checkAuth(req, res, next) {      

    const userUid = req.cookies.uid;

    const user = getUser(userUid);

    req.user = user || null;

    next();
}

module.exports = {authMiddleware ,checkAuth};