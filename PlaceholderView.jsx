import React from 'react';

const PlaceholderView = ({ title }) => (
    <div className="p-6">
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <p className="text-gray-500">Esta funcionalidad está en desarrollo o no disponible en esta vista.</p>
    </div>
);

export default PlaceholderView;
