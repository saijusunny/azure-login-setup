// import { getUsers, getPosts } from "@/lib/api";

// export default async function Fetching() {
//   // const users = await getUsers(); // SSR fetching
//   // const posts = await getPosts(); // SSR fetching
//   const [users, posts] = await Promise.all([
//     getUsers(),
//     getPosts(),
//   ]);
//   return (
//     <div className="p-6">
//       <h1 className="text-xl font-bold mb-3">Users</h1>

//       {users.map((user) => (
//         <div key={user.id} className="p-3 border rounded mb-2">
//           <p className="font-semibold">{user.name}</p>
//           <p className="text-sm text-gray-600">{user.email}</p>
//         </div>
//       ))}

//       <h1 className="text-xl font-bold mb-3">Posts</h1>

//       {posts.map((post) => (
//         <div key={post.id} className="p-3 border rounded mb-3">
//           <h2 className="font-semibold">{post.title}</h2>
//           <p className="text-gray-600 text-sm">{post.body}</p>
//         </div>
//       ))}
//     </div>
//   );
// }



// Solution 1: Parallel fetching(fastest)

// import { getUsers, getPosts } from "@/lib/api";

// export default async function Fetching() {
//   // ✅ Fetch both in parallel - reduces time by ~50%
//   const [users, posts] = await Promise.all([
//     getUsers(),
//     getPosts(),
//   ]);

//   return (
//     <div className="p-6">
//       {/* ... rest of your code ... */}
//     </div>
//   );
// }


// Solution 2: Add caching (reduces repeat requests)
// Update your API functions to cache responses:

// export async function getUsers() {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users", {
//       cache: "force-cache", // ✅ Cache for 60 seconds
//       next: { revalidate: 60 }, // Revalidate every 60 seconds
//     });
//     // ... rest of code
//   }
// }

// export async function getPosts() {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
//       cache: "force-cache", // ✅ Cache for 60 seconds
//       next: { revalidate: 60 }, // Revalidate every 60 seconds
//     });
//     // ... rest of code
//   }
// }



// Solution 3: Streaming with Suspense(show content as it loads)

// import { Suspense } from "react";
// import { getUsers, getPosts } from "@/lib/api";
// import Skeleton from "@/components/ui/feedback/Skeleton";

// // Separate component for Users
// async function UsersList() {
//   const users = await getUsers();
//   return (
//     <>
//       <h1 className="text-xl font-bold mb-3">Users</h1>
//       {users.map((user) => (
//         <div key={user.id} className="p-3 border rounded mb-2">
//           <p className="font-semibold">{user.name}</p>
//           <p className="text-sm text-gray-600">{user.email}</p>
//         </div>
//       ))}
//     </>
//   );
// }

// // Separate component for Posts
// async function PostsList() {
//   const posts = await getPosts();
//   return (
//     <>
//       <h1 className="text-xl font-bold mb-3">Posts</h1>
//       {posts.map((post) => (
//         <div key={post.id} className="p-3 border rounded mb-3">
//           <h2 className="font-semibold">{post.title}</h2>
//           <p className="text-gray-600 text-sm">{post.body}</p>
//         </div>
//       ))}
//     </>
//   );
// }

// export default function Fetching() {
//   return (
//     <div className="p-6">
//       <Suspense fallback={<Skeleton className="w-full h-32" />}>
//         <UsersList />
//       </Suspense>
      
//       <Suspense fallback={<Skeleton className="w-full h-32" />}>
//         <PostsList />
//       </Suspense>
//     </div>
//   );
// }

import { Suspense } from "react";
import { getUsers, getPosts } from "@/lib/api";
import Skeleton from "@/components/ui/feedback/Skeleton";

// Separate component for Users
async function UsersList() {
  const users = await getUsers();
  return (
    <>
      <h1 className="text-xl font-bold mb-3">Users</h1>
      {users.map((user) => (
        <div key={user.id} className="p-3 border rounded mb-2">
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-gray-600">{user.email}</p>
        </div>
      ))}
    </>
  );
}

// Separate component for Posts
async function PostsList() {
  const posts = await getPosts();
  return (
    <>
      <h1 className="text-xl font-bold mb-3">Posts</h1>
      {posts.map((post) => (
        <div key={post.id} className="p-3 border rounded mb-3">
          <h2 className="font-semibold">{post.title}</h2>
          <p className="text-gray-600 text-sm">{post.body}</p>
        </div>
      ))}
    </>
  );
}

export default function Fetching() {
  return (
    <div className="p-6">
      <Suspense fallback={<Skeleton className="w-full h-32" />}>
        <UsersList />
      </Suspense>
      
      <Suspense fallback={<Skeleton className="w-full h-32" />}>
        <PostsList />
      </Suspense>
    </div>
  );
}