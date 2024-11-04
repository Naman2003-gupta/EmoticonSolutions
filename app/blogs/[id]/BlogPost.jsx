"use client"; // This component will use client-side rendering

import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import BlogData from '../../../public/BlogData/blogData.json'; // Import BlogData again

const Image = dynamic(() => import('../../../components/Image'));
const HeadingAndText = dynamic(() => import('@/components/blogs/HeadingAndText'));
const Advertisement = dynamic(() => import('@/components/blogs/Advertisement'));

function BlogsPost({ id }) {
  const BlogPost = BlogData.find((val) => val.id === parseInt(id));
  let nextBlogs = [];
  const currentId = parseInt(id);

  for (let i = 1; i < 4; i++) {
    if (BlogData.length > currentId) {
      nextBlogs.push(currentId + i);
    }
  }

  const moreBlogs = BlogData.filter((blog) => nextBlogs.includes(blog.id));

  if (!BlogPost) {
    return <>No Blog Available</>;
  }

  return (
    <div className="flex w-4/5 mx-auto md:p-8 mt-8 md:flex-row flex-col pb-8">
      <div className="mx-auto md:w-[60%]">
        <div className="text-black">
          <HeadingAndText heading1={BlogPost.title} Size="font-extrabold text-3xl" />
          <HeadingAndText heading1={BlogPost.author} Size="font-extrabold text-3xl" />
          <HeadingAndText desc={BlogPost.date} classname="text-lg font-bold" />
        </div>
        <div className="mt-4">
          <Image path={BlogPost.image} alt={`Image for ${BlogPost.title}`} />
        </div>
        <div className="mt-4 p-4">
          <HeadingAndText heading1={BlogPost.subheading} Size="font-semibold" />
        </div>
        <div className="mt-4 p-4">
          <HeadingAndText desc={BlogPost.content} Size="font-semibold" />
        </div>
      </div>

      <div className="md:w-[40%] w-full hidden md:block">
        <Advertisement
          classname="w-full"
          indices={2}
          visibilityOfAd="hidden md:block"
          visibilityOfBlog="md:flex-col"
          moreBlogs={moreBlogs}
          color="black"
        />
      </div>

      <div className="md:hidden mt-4">
        <Image path="https://images.pexels.com/photos/270632/pexels-photo-270632.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" />
      </div>
    </div>
  );
}

export default BlogsPost;
