import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/Layout';
import NewsCard from '@/components/NewsCard';
import { mockNews } from '@/data/mockNews';

export default function CategoryPage({ category, articles }) {
    if (!category) return null;

    const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

    return (
        <Layout>
            <Head>
                <title>{categoryName} News - LiveHindustan Clone</title>
                <meta name="description" content={`Latest ${categoryName} news headlines.`} />
            </Head>

            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 border-l-4 border-red-600 pl-4">
                    {categoryName}
                </h1>
            </div>

            {articles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map((article) => (
                        <NewsCard key={article.id} article={article} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="text-xl text-gray-600">No articles found in this category.</p>
                    <Link href="/" className="text-red-600 hover:underline mt-4 inline-block">
                        Back to Home
                    </Link>
                </div>
            )}
        </Layout>
    );
}

export async function getStaticPaths() {
    // Define the categories we want to support
    const categories = ['nation', 'world', 'cricket', 'entertainment', 'tech', 'sports', 'business', 'environment', 'culture', 'science'];

    const paths = categories.map((slug) => ({
        params: { slug },
    }));

    return {
        paths,
        fallback: false, // Return 404 for unknown categories
    };
}

export async function getStaticProps({ params }) {
    const categorySlug = params.slug.toLowerCase();

    // Filter mock news by category (case-insensitive)
    const articles = mockNews.filter(
        (article) => article.category.toLowerCase() === categorySlug
    );

    return {
        props: {
            category: params.slug,
            articles,
        },
        revalidate: 3600,
    };
}
