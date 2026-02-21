import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow">
                            <h3 className="text-lg font-semibold">Live Trades</h3>
                            <p className="text-gray-500">0 Active Positions</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow">
                            <h3 className="text-lg font-semibold">Portfolio Value</h3>
                            <p className="text-gray-500">£0.00</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow">
                            <h3 className="text-lg font-semibold">Daily Profit/Loss</h3>
                            <p className="text-gray-500">£0.00</p>
                        </div>

                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
