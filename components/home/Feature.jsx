import React from 'react';
import { motion } from 'framer-motion';

const Feature = () => {
    const featuresData = [
        {
            title: 'Quality',
            description: 'We aim to deliver high-quality products.',
            image: 'https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2023/09/08190533/On-Time-Delivery.png',
        },
        {
            title: 'Reliability',
            description: 'We are always dependable and consistent.',
            image: 'https://cdn-hjokj.nitrocdn.com/xKvPrJeRKcMfBVHKpjbxbYMvqmxtHXge/assets/images/optimized/rev-0a84b58/d3l9a8mvoa6cl8.cloudfront.net/wp-content/uploads/2023/09/08190520/Agile-Development.png',
        },
        {
            title: 'Flexibility',
            description: 'We adapt to meet our clients\' needs.',
            image: 'https://images.pexels.com/photos/3862599/pexels-photo-3862599.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        },
        {
            title: 'Competence',
            description: 'Our team consists of highly skilled professionals.',
            image: 'https://images.pexels.com/photos/3184289/pexels-photo-3184289.jpeg',
        },
    ];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h2 className="text-3xl font-bold text-center mb-8">FEATURES</h2>
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
                }}
            >
                {featuresData.map((feature, index) => (
                    <motion.div
                        key={index}
                        className="bg-gray-100 text-black p-4 rounded-lg border border-[#f06529] flex flex-col items-center justify-center gap-4 transition-all duration-300 ease-in-out hover:bg-[#ffab00] hover:text-white hover:shadow-lg"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.5 }}
                    >
                        <motion.img
                            src={feature.image}
                            alt={feature.title}
                            className="w-24 h-24 mb-4 rounded-full object-cover"
                            loading="lazy"
                            initial={{ rotate: 0 }}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.5 }}
                        />
                        <h3 className="text-lg font-semibold text-center">{feature.title}</h3>
                        <p className="text-center text-sm">{feature.description}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Feature;
