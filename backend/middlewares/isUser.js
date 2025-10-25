exports.isUser = (req, res, next) => {
    try {

        const role = "user";

        if (role === "user") {
            next();
        }

        return res.json("user allowed only");

    } catch (e) {
        return res.json("Internal Error");
    }

}