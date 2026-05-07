import React from 'react';
import RoomList from '../components/rooms/RoomList';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <div style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                color: '#fff',
                padding: '2rem 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                        Find Your <span style={{ color: '#e94560' }}>Perfect Room</span>
                    </h1>
                    <p style={{ fontSize: '1rem', color: '#ccc', marginBottom: '1rem' }}>
                        Book conference rooms, suites, and more with ease
                    </p>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <div className="text-center px-3">
                            <h5 style={{ color: '#e94560', fontWeight: '800', margin: 0 }}>5+</h5>
                            <p style={{ color: '#ccc', margin: 0, fontSize: '0.85rem' }}>Rooms Available</p>
                        </div>
                        <div className="text-center px-3">
                            <h5 style={{ color: '#e94560', fontWeight: '800', margin: 0 }}>24/7</h5>
                            <p style={{ color: '#ccc', margin: 0, fontSize: '0.85rem' }}>Booking Support</p>
                        </div>
                        <div className="text-center px-3">
                            <h5 style={{ color: '#e94560', fontWeight: '800', margin: 0 }}>100%</h5>
                            <p style={{ color: '#ccc', margin: 0, fontSize: '0.85rem' }}>Secure Booking</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rooms Section */}
            <div className="container py-4">
                <h2 className="text-center mb-4 fw-bold">Available Rooms</h2>
                <RoomList />
            </div>
        </div>
    );
};

export default Home;