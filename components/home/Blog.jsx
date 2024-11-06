import React from 'react';
import { motion } from 'framer-motion';
import Button from '../../components/buttons/button';

const Blog = () => {
    const blogPosts = [
        {
            title: 'Blog',
            summary: 'Home Services Apps - The Future Of Tomorrow | App Development Guide',
            date: 'January 1, 2023',
            image: 'https://flowbite.s3.amazonaws.com/docs/gallery/masonry/image-3.jpg',
            link: '#',
        },
        {
            title: 'Blog',
            summary: 'Complete Guide On Taxi Booking App Development - With Benefits And Features',
            date: 'February 1, 2023',
            image: 'https://img.freepik.com/free-vector/hand-drawn-flat-design-sql-illustration_23-2149245997.jpg?t=st=1726479250~exp=1726482850~hmac=df40ac554d1faa269a582558ac1a44d68a204e6ce522a2cd4c0c770b54fb834c&w=826',
            link: '#',
        },
        {
            title: 'Blog',
            summary: 'App Monetization Strategies: How to Make Money From an App?',
            date: 'March 1, 2023',
            image: 'https://images.pexels.com/photos/5685821/pexels-photo-5685821.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            link: '#',
        },
    ];

    return (
        <div className="container mx-auto px-4 sm:px-6 py-10 h-full">
            <h2 className="text-3xl font-bold text-center mb-8"></h2>
            <div className="text-center pb-[2vw]">
                <h2 className="font-medium text-[3vh] md:text-[4vw] text-black">
                Featured <span className="text-[#ffab00]">Blog</span>
                </h2>
            </div>
            <motion.div
                className="flex flex-col md:flex-row gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
                }}
            >
                <div className="flex flex-col w-full md:w-1/2 gap-4">
                    {blogPosts.slice(0, 2).map((post, index) => (
                        <motion.div
                            key={index}
                            className="bg-gray-100 text-black px-4 py-6 rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row transition-transform transform hover:bg-[#ffab00] hover:text-white hover:shadow-xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.5 }}
                        >
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-40 object-cover md:w-1/2 md:h-auto"
                                loading="lazy" 
                            />
                            <div className="p-4 flex flex-col justify-between w-full md:w-1/2">
                                <div>
                                    <h3 className="text-xl font-semibold">{post.title}</h3>
                                    <p className="mt-1 text-gray-500">{post.date}</p>
                                    <p className="mt-2 text-gray-600">{post.summary}</p>
                                </div>
                                <Button
                                    size="py-1.5 px-3 mt-2"
                                    name="Learn More"
                                    onClick={() => window.location.href = post.link}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex flex-col w-full md:w-1/2 justify-center p-4">
                    <motion.div
                        className="bg-gray-100 text-black px-4 py-6 rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:bg-[#ffab00] hover:text-white hover:shadow-xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.5 }}
                    >
                        <img
                            src={blogPosts[2].image} 
                            alt={blogPosts[2].title}
                            className="w-full h-40 object-cover md:w-1/2 md:h-auto"
                            loading="lazy"  
                        />
                        <div className="p-4 flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-semibold">{blogPosts[2].title}</h3>
                                <p className="mt-1 text-gray-500">{blogPosts[2].date}</p>
                                <p className="mt-2 text-gray-600">{blogPosts[2].summary}</p>
                            </div>
                            <Button
                                size="py-1.5 px-3 mt-2"
                                name="Learn More"
                                onClick={() => window.location.href = blogPosts[2].link}
                            />
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default Blog;
