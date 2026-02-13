async function BlogPostPage({ params }) {
  const { slug } = await params     // 👈 await the params Promise
  return <p>ID: {slug}</p>
}

export default BlogPostPage