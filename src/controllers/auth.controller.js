const { FIREBASE_API_KEY } = require("../config/env")
console.log("🔥 BACKEND API KEY:", FIREBASE_API_KEY)
const { auth } = require("../services/firebase.service")

const signup=async (req,res)=>{

const {email,password}=req.body
if(!email||!password){
    return res.status(400).json({message:"all the fiel is not entered"})
}
try {
    const userRecord = await auth.createUser({
      email,
      password
    })

    return res.status(201).json({
      message: "User created successfully",
      uid: userRecord.uid,
      email: userRecord.email
    })
  } catch (error) {
    return res.status(400).json({
      message: error.message
    })
  }
}



const login = async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    })
  }

  try {

    const url =
      "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" +
      FIREBASE_API_KEY

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password,
        returnSecureToken: true
      })
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(401).json({
        message: data.error.message
      })
    }

    return res.status(200).json({
      idToken: data.idToken
    })
  } catch (error) {
    return res.status(500).json({
      message: "Login failed"
    })
  }
}

const me = (req, res) => {
  return res.status(200).json({
    user: req.user
  })
}

module.exports = {
  signup,
  login,me
}
