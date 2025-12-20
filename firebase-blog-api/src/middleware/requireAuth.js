

const { auth } = require("../services/firebase.service")

const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized"
      })
    }

    const token = authHeader.split(" ")[1]

    const decodedToken = await auth.verifyIdToken(token)

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email
    }

    next()
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    })
  }
}

module.exports = requireAuth
