import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const NewsCard = ({ article }) => {
    const [imgSrc, setImgSrc] = useState(article.imageUrl);

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
            <div className="relative h-48 w-full">
                <Image
                    src={imgSrc}
                    alt={article.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    onError={() => setImgSrc('https://via.placeholder.com/400x300?text=No+Image')}
                />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-red-600 uppercase mb-2">
                    {article.category}
                </span>
                <Link href={`/article/${article.id}`} className="hover:text-red-600">
                    <h3 className="text-lg font-bold mb-2 line-clamp-2">{article.title}</h3>
                </Link>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                    {article.summary}
                </p>
                <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center text-xs text-gray-500">
                    <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                    <Link href={`/article/${article.id}`} className="text-red-600 font-medium hover:underline">
                        Read More
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
