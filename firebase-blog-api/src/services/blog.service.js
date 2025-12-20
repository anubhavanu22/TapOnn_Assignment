//const { firestore } = require("./firebase.service")

const { firestore } = require("./firebase.service")

const createBlog = async (blog) => {
  const docRef = await firestore.collection("blogs").add({
    ...blog,
    createdAt: new Date()
  })
  return docRef.id
}

const listBlogs = async () => {
  const snapshot = await firestore
    .collection("blogs")
    .orderBy("createdAt", "desc")
    .limit(20)
    .get()

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }))
}

const getBlogById = async (id) => {
  const doc = await firestore.collection("blogs").doc(id).get()

  if (!doc.exists) return null

  return { id: doc.id, ...doc.data() }
}

module.exports = {
  createBlog,
  listBlogs,
  getBlogById
}
