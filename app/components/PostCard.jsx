export default function PostCard({ posts }) {
  return (
    <>
      <article className="p-4 border rounded shadow hover:shadow-lg transition">
        <h2 className="text-xl font-bold">{posts.title}</h2>
        <p className="mt-2 text-gray-700">{posts.body}</p>
      </article>
    </>
  );
}
