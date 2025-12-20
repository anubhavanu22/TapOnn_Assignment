const admin =require("firebase-admin")
const serviceAccount=require("../config/serviceAccountKey.json")
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
})
const auth=admin.auth()
const firestore=admin.firestore()
module.exports={auth,firestore}
