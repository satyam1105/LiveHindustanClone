import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const HeroSection = ({ article }) => {
    const [imgSrc, setImgSrc] = useState(article?.imageUrl);

    if (!article) return null;

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
            <div className="md:flex">
                <div className="md:w-2/3 relative h-64 md:h-auto">
                    <Image
                        src={imgSrc}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                        onError={() => setImgSrc('https://via.placeholder.com/800x600?text=No+Image')}
                    />
                </div>
                <div className="p-6 md:w-1/3 flex flex-col justify-center">
                    <span className="text-sm font-bold text-red-600 uppercase mb-2">
                        Top Story
                    </span>
                    <Link href={`/article/${article.id}`} className="hover:text-red-600">
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">{article.title}</h2>
                    </Link>
                    <p className="text-gray-600 mb-6">
                        {article.summary}
                    </p>
                    <Link
                        href={`/article/${article.id}`}
                        className="inline-block bg-red-600 text-white px-6 py-2 rounded font-medium hover:bg-red-700 transition-colors self-start"
                    >
                        Read Full Story
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
