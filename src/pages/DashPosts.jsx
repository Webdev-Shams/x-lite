import { useEffect, useState } from "react";
import { useAuth } from "../contexts/useAuth"; // gives us the logged-in user
import { db } from "../firebase"; // Firestore connection
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  orderBy, 
  query 
} from "firebase/firestore";

export default function DashPosts() {
  // 1. Get the current logged-in user
  const { user } = useAuth();

  // 2. Local state to hold the text input and the list of posts
  const [post, setPost] = useState("");
  const [posts, setPosts] = useState([]);

  // 3. Fetch posts from Firestore in real-time when `user` is ready
  useEffect(() => {
    // If there is no user, don't even try
    if (!user) return;

    // Reference to "users/{uid}/posts"
    const postsRef = collection(db, "users", user.uid, "posts");

    // Make a query to order posts by `createdAt` (newest first)
    const q = query(postsRef, orderBy("createdAt", "desc"));

    // `onSnapshot` sets up a real-time listener
    const unsubscribe = onSnapshot(q, (snapshot) => {
      // Transform Firestore docs into plain JS objects
      const userPosts = snapshot.docs.map((doc) => ({
        id: doc.id,       // unique ID from Firestore
        ...doc.data(),    // all fields (like content, createdAt)
      }));

      // Update our local state so React re-renders
      setPosts(userPosts);
    });

    // Cleanup the listener when component unmounts or user changes
    return () => unsubscribe();
  }, [user]);

  // 4. Handle creating a new post
  const handleSave = async () => {
    // If no user is logged in, or if post is empty, stop
    if (!user || !post.trim()) return;

    try {
      // Reference to the user's posts subcollection
      const postsRef = collection(db, "users", user.uid, "posts");

      // Add a new document with content + timestamp
      await addDoc(postsRef, {
        content: post,
        createdAt: new Date(),
      });

      // Clear the input box
      setPost("");

      alert("Successfully posted!");
    } catch (error) {
      // Show any errors
      alert("Error saving post: " + error.message);
    }
  };

  // 5. Render the component
  return (
    <div>
      <h2>Share your thought</h2>

      {/* Input box */}
      <input
        type="text"
        placeholder="let the world know..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      {/* Post button */}
      <button onClick={handleSave}>Post</button>

      {/* List of posts */}
      <div>
        <h3>Your posts</h3>
        {posts.length === 0 && <p>No posts yet.</p>}
        {posts.map((p) => (
          <div key={p.id} style={{ borderBottom: "1px solid #ccc", margin: "8px 0" }}>
            <p>{p.content}</p>
            <small>{p.createdAt?.toDate().toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
