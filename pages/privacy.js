import Head from 'next/head';
import Layout from '@/components/Layout';

export default function Privacy() {
    return (
        <Layout>
            <Head>
                <title>Privacy Policy - LiveHindustan Clone</title>
            </Head>
            <div className="max-w-3xl mx-auto py-10">
                <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
                <div className="prose text-gray-700">
                    <p className="mb-4">
                        At LiveHindustan Clone, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information.
                    </p>
                    <h2 className="text-xl font-bold mt-6 mb-2">Information We Collect</h2>
                    <p className="mb-4">
                        We collect information you provide directly to us, such as when you subscribe to our newsletter or contact us. We also automatically collect certain information about your device and usage of our website.
                    </p>
                    <h2 className="text-xl font-bold mt-6 mb-2">How We Use Your Information</h2>
                    <p className="mb-4">
                        We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to personalize your experience.
                    </p>
                </div>
            </div>
        </Layout>
    );
}
