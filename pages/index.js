import Head from 'next/head';
import Layout from '@/components/Layout';
import HeroSection from '@/components/HeroSection';
import NewsCard from '@/components/NewsCard';
import { mockNews } from '@/data/mockNews';

export default function Home({ topStory, otherStories }) {
    return (
        <Layout>
            <Head>
                <title>LiveHindustan Clone - Latest News</title>
                <meta name="description" content="Latest news from India and around the world." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <div className="space-y-8">
                {/* Hero Section */}
                <section>
                    <HeroSection article={topStory} />
                </section>

                {/* Latest News Grid */}
                <section>
                    <h2 className="text-2xl font-bold mb-6 border-l-4 border-red-600 pl-3">
                        Latest News
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {otherStories.map((article) => (
                            <NewsCard key={article.id} article={article} />
                        ))}
                    </div>
                </section>
            </div>
        </Layout>
    );
}

export async function getStaticProps() {
    // Simulate API fetch
    const news = mockNews;

    // Logic to select top story (e.g., first one marked as top story, or just the first one)
    const topStory = news.find(article => article.isTopStory) || news[0];
    const otherStories = news.filter(article => article.id !== topStory.id);

    return {
        props: {
            topStory,
            otherStories,
        },
        // Revalidate every 1 hour (ISR) - optional but good practice
        revalidate: 3600,
    };
}
