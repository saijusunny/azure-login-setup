// 👉 Server & Client compatible Fetch API

export async function getUsers() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users", {
        cache: "no-store", // ⚡ always fetch fresh data
      });
  
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }
  
      return res.json();
    } catch (error) {
      console.error("GET USERS ERROR:", error);
      throw error;
    }
  }
  

  // 👉 NEW API CALL (Example: Posts)
export async function getPosts() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        cache: "no-store",
      });
  
      if (!res.ok) throw new Error("Failed to fetch posts");
  
      return res.json();
    } catch (error) {
      console.error("GET POSTS ERROR:", error);
      throw error;
    }
  }