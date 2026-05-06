import React from 'react';
import RoomList from '../components/rooms/RoomList';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <div style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                color: '#fff',
                padding: '5rem 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>
                        Find Your <span style={{ color: '#e94560' }}>Perfect Room</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '2rem' }}>
                        Book conference rooms, suites, and more with ease
                    </p>
                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                        <div className="text-center p-3">
                            <h3 style={{ color: '#e94560', fontWeight: '800' }}>5+</h3>
                            <p style={{ color: '#ccc', margin: 0 }}>Rooms Available</p>
                        </div>
                        <div className="text-center p-3">
                            <h3 style={{ color: '#e94560', fontWeight: '800' }}>24/7</h3>
                            <p style={{ color: '#ccc', margin: 0 }}>Booking Support</p>
                        </div>
                        <div className="text-center p-3">
                            <h3 style={{ color: '#e94560', fontWeight: '800' }}>100%</h3>
                            <p style={{ color: '#ccc', margin: 0 }}>Secure Booking</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Rooms Section */}
            <div className="container py-5">
                <h2 className="text-center mb-4 fw-bold">Available Rooms</h2>
                <RoomList />
            </div>
        </div>
    );
};

export default Home;