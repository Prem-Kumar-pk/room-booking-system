import React from 'react';

const Footer = () => {
    return (
        <footer style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', color: '#ccc', padding: '2rem 0', textAlign: 'center' }}>
            <div className="container">
                <p className="mb-1" style={{ color: '#fff', fontWeight: '700', fontSize: '1.1rem' }}>
                    🏨 <span style={{ color: '#e94560' }}>Room</span>Booking
                </p>
                <p className="mb-0" style={{ fontSize: '0.85rem' }}>© 2026 Room Booking System. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;