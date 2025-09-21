import React from 'react'

const Detail = ({
    label,
    value,
    color,
}: {
    label: string;
    value: string;
    color?: string;
}) => {
    const colorClass =
        color === 'high'
            ? 'text-red-600'
            : color === 'medium'
                ? 'text-yellow-600'
                : 'text-gray-900';

    return (
        <div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className={`text-md font-medium ${color ? colorClass : 'text-gray-900'}`}>
                {value}
            </p>
        </div>
    );
}

export default Detail