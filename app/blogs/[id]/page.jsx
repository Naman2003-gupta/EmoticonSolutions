// Import BlogData from JSON
import BlogData from '../../../public/BlogData/blogData.json';
import BlogsPost from './BlogPost'

export async function generateStaticParams() {
  // Generate paths for all blogs based on their IDs
  return BlogData.map((blog) => ({
    id: blog.id.toString(),
  }));
}

export default function Page({ params }) {
  // Pass the id as a prop to the BlogsPost component
  return <BlogsPost id={params.id} />;
}
