import AlertDetails from '@/components/AlertDetails';
import { alerts } from '@/lib/data';
import Link from 'next/link'
import { notFound } from 'next/navigation';
import React from 'react'

const alertDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const alert = alerts.find((a) => a.id === id);

    if (!alert) {
        notFound();
    }

    return (
        <div className="bg-gray-100 p-6">
            <Link href="/" className="text-blue-600 underline mb-4 inline-block">
                Back to Alerts
            </Link>
            {alert && <AlertDetails alert={alert} />}
        </div>
    );
}

export default alertDetailsPage