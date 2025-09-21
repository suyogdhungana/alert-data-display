import React from 'react';
import Detail from './Detail';
import { Alert } from '@/lib/types';

const AlertDetails = ({ alert }: { alert: Alert }) => {
    const { enrichment } = alert;

    return (
        <div className="bg-white p-6 rounded shadow-md max-w-4xl w-full mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Alert Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <Detail label="Alert ID" value={alert.id} />
                <Detail label="Severity" value={alert.severity} color={alert.severity} />
                <Detail label="Source IP" value={alert.source_ip} />
                <Detail label="Timestamp" value={new Date(alert.timestamp).toLocaleString()} />
            </div>

            <hr className="border-t border-gray-200 my-6" />

            <h3 className="text-xl font-semibold text-gray-800 mb-3">Enriched Data</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Detail label="Location" value={enrichment.location} />
                <Detail label="IP Reputation" value={enrichment.reputation} />
                <Detail label="Description" value={enrichment.description} />
                <Detail label="Threat Score" value={enrichment.threat_score.toString()} />
            </div>
        </div>
    );
};

export default AlertDetails;
