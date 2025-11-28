import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { mockNews } from '@/data/mockNews';

export default function Article({ article }) {
    if (!article) {
        return (
            <Layout>
                <div className="text-center py-20">
                    <h1 className="text-2xl font-bold text-gray-700">Article not found</h1>
                    <Link href="/" className="text-red-600 hover:underline mt-4 inline-block">
                        Go back home
                    </Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <Head>
                <title>{article.title} - LiveHindustan Clone</title>
                <meta name="description" content={article.summary} />
            </Head>

            <article className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="relative h-64 md:h-96 w-full">
                    <Image
                        src={article.imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="p-6 md:p-10">
                    <div className="flex items-center space-x-4 mb-6">
                        <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                            {article.category}
                        </span>
                        <span className="text-gray-500 text-sm">
                            {new Date(article.publishedAt).toLocaleDateString(undefined, {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                            })}
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                        {article.title}
                    </h1>

                    <div className="prose prose-lg max-w-none text-gray-700">
                        <p className="lead text-xl mb-6 font-medium text-gray-600">
                            {article.summary}
                        </p>
                        <div className="whitespace-pre-line">
                            {article.content}
                        </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-gray-100">
                        <Link href="/" className="text-red-600 font-medium hover:underline flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Home
                        </Link>
                    </div>
                </div>
            </article>
        </Layout>
    );
}

export async function getStaticPaths() {
    const paths = mockNews.map((article) => ({
        params: { id: article.id },
    }));

    return {
        paths,
        fallback: true, // Enable fallback for new articles not generated at build time
    };
}

export async function getStaticProps({ params }) {
    const article = mockNews.find((a) => a.id === params.id);

    if (!article) {
        return {
            notFound: true,
        };
    }

    return {
        props: {
            article,
        },
        revalidate: 60,
    };
}
