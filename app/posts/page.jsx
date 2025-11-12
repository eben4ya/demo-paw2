import PostCard from "../components/PostCard";
import Link from "next/link";

export default async function PostsPage() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
    {
      next: {
        revalidate: 60, // Revalidate every 60 seconds  }
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts = await res.json();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-6">
          <Link href="/" className="text-blue-600 hover:underline">
            Back to Home
          </Link>
        </div>
        <h1 classname="text-3xl font-bold mb-6"></h1>
        <div className="space-y-6">
          {!posts || posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No posts available yet. </p>
            </div>
          ) : (
            posts.map((post) => <PostCard key={post.id} posts={post} />)
          )}
        </div>
      </div>
    </div>
  );
}
