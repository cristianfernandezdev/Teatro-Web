import React from 'react';
import Image from 'next/image';

const TrisTrasLogo = () => {
    return (
        <Image
            src="/images/logo-tris-tras-negro.jpg"
            alt="Tris Tras Farándula"
            width={180}
            height={120}
            style={{ objectFit: 'contain' }}
            priority
        />
    );
};

export default TrisTrasLogo;

