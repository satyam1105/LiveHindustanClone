import Head from 'next/head';
import Layout from '@/components/Layout';

export default function Advertise() {
    return (
        <Layout>
            <Head>
                <title>Advertise - LiveHindustan Clone</title>
            </Head>
            <div className="max-w-3xl mx-auto py-10">
                <h1 className="text-3xl font-bold mb-6">Advertise With Us</h1>
                <div className="prose text-gray-700">
                    <p className="mb-4">
                        Reach millions of engaged readers by advertising on LiveHindustan Clone. We offer a variety of advertising solutions tailored to your brand's needs.
                    </p>
                    <ul className="list-disc pl-5 mb-6">
                        <li>Display Banners</li>
                        <li>Sponsored Content</li>
                        <li>Video Ads</li>
                        <li>Newsletter Sponsorships</li>
                    </ul>
                    <p>
                        Contact our sales team at <a href="mailto:ads@example.com" className="text-red-600 hover:underline">ads@example.com</a> for media kits and pricing.
                    </p>
                </div>
            </div>
        </Layout>
    );
}
