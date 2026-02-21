import {Head, Link} from '@inertiajs/react';

export default function Landing() {
    return (
        <>
            <Head title="Trader Tracker"/>

            <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">
                <div className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div>
                        <h1 className="text-5xl font-bold text-brand-dark mb-6">
                            Track Smarter. Trade Better.
                        </h1>

                        <p className="text-lg text-slate-600 mb-8">
                            Trader Tracker helps you monitor positions,
                            analyse strategies, and manage risk — all in one clean dashboard.
                        </p>

                        <div className="flex gap-4">
                            <Link href={route("register")}
                                  className="bg-brand-green text-white px-6 py-3 rounded-xl shadow hover:opacity-90 transition">
                                Get Started
                            </Link>

                            <Link href={route("login")}
                                  className="border border-brand-dark text-brand-dark px-6 py-3 rounded-xl hover:bg-brand-dark hover:text-white transition">
                                Login
                            </Link>
                        </div>
                    </div>

                    {/* Right Logo */}
                    <div className="flex justify-center">
                        <img
                            src="/images/logos/logo-transparent.png"
                            alt="Trader Tracker Logo"
                            className="w-96"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}
