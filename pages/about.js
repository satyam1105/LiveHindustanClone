import Head from 'next/head';
import Layout from '@/components/Layout';

export default function About() {
    return (
        <Layout>
            <Head>
                <title>About Us - LiveHindustan Clone</title>
            </Head>
            <div className="max-w-3xl mx-auto py-10">
                <h1 className="text-3xl font-bold mb-6">About Us</h1>
                <div className="prose text-gray-700">
                    <p className="mb-4">
                        Welcome to LiveHindustan Clone, your trusted source for the latest news and updates from India and around the world.
                    </p>
                    <p className="mb-4">
                        Our mission is to provide accurate, unbiased, and timely information to our readers. We cover a wide range of topics including national politics, international affairs, sports, entertainment, technology, and more.
                    </p>
                    <p>
                        This website is a demonstration project built with Next.js and Tailwind CSS.
                    </p>
                </div>
            </div>
        </Layout>
    );
}
