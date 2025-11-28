import Head from 'next/head';
import Layout from '@/components/Layout';

export default function Contact() {
    return (
        <Layout>
            <Head>
                <title>Contact Us - LiveHindustan Clone</title>
            </Head>
            <div className="max-w-3xl mx-auto py-10">
                <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                    <p className="mb-6 text-gray-700">
                        We'd love to hear from you! Please fill out the form below or reach out to us via email.
                    </p>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea rows="4" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-red-500 focus:ring-red-500 border p-2"></textarea>
                        </div>
                        <button type="button" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
