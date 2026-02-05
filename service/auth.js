//const sessionIdToUserMap = new Map();
const jwt = require('jsonwebtoken');
const secret = "Rushil@123";

function setUser(/*id,*/ user) {
    //sessionIdToUserMap.set(id, user);
    // const payload={
    // id,
    // ...user
    // };

    return jwt.sign(/*payload*/{ _id: user._id, email: user.email }, secret);

}

function getUser(token) {
    // return sessionIdToUserMap.get(id);
    if (!token) {
        return null;
    }
    try {
        return jwt.verify(token, secret);
    } catch (err) {
        return null;
    }

}

module.exports = { setUser, getUser };