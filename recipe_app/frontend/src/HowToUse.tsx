import React from 'react';
import { useNavigate } from 'react-router-dom';
import minilogos from './assets/minilogos.png';
import botChocolate from './assets/bot_chocolate.png';
import coffee from './assets/coffee.png';


const HowToUse: React.FC = () => {
    const navigate = useNavigate();

    // Typography styles
    const Heading_H1: React.CSSProperties = {
        fontFamily: 'serif',
        fontSize: '64px',
        fontWeight: 700,
        letterSpacing: '-0.5px',
        color: '#3d1f0f',
        margin: '15px 0 0 0', // Shift down by 15px
        lineHeight: 1.1,
        textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
        display: 'inline-block',
        paddingBottom: '5px'
    };

    const Card_Title: React.CSSProperties = {
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '16px',
        fontWeight: 700,
        color: '#3d1f0f',
        margin: '12px 0 6px 0',
        lineHeight: 1.2
    };

    const Card_Body: React.CSSProperties = {
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '12px', // Slightly smaller to fit
        fontWeight: 500,
        lineHeight: 1.3,
        color: '#3d1f0f',
        margin: 0
    };

    return (
        <div
            style={{
                width: '100%',
                height: '100vh', // Full viewport height
                maxHeight: '900px', // Cap height to match design frame if needed, or keep 100vh
                backgroundColor: '#A9887D',
                margin: '0 auto',
                padding: '40px 60px 80px 60px', // Increased bottom padding to shift content up
                boxSizing: 'border-box',
                position: 'relative',
                overflow: 'hidden', // Non-scrollable
                display: 'flex',
                gap: '40px'
            }}
        >
            {/* Back Button */}
            <button
                onClick={() => navigate('/')}
                style={{
                    position: 'absolute',
                    top: '40px',
                    left: '40px',
                    zIndex: 100,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.1s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                <div style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: '#F4E4BC', // Light cream background
                    borderRadius: '50%', // Circular
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid #3d1f0f', // Chocolate border
                    boxShadow: '2px 2px 0px #3d1f0f', // 3D "off" effect
                    color: '#3d1f0f',
                    fontSize: '24px',
                    fontWeight: 'bold'
                }}>
                    ←
                </div>
            </button>
            {/* Decorative coffee cups - Absolute positioned relative to container */}
            <div id="Decor_SideIcons" style={{ position: 'absolute', left: '40px', top: '40px', display: 'flex', flexDirection: 'column', gap: '10px', zIndex: 10 }}>
                {/* Cups arranged diagonally/clustered */}
                {/* Large Cup (Bottom Left) */}
                <div style={{ position: 'absolute', left: '0', top: '60px', width: '90px', height: '110px', transform: 'rotate(-25deg)', zIndex: 3 }}>
                    <img src={coffee} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))' }} />
                </div>
                {/* Medium Cup (Top Left) */}
                <div style={{ position: 'absolute', left: '65px', top: '10px', width: '80px', height: '100px', transform: 'rotate(15deg)', zIndex: 2 }}>
                    <img src={coffee} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))' }} />
                </div>
                {/* Small Cup (Top Right) */}
                <div style={{ position: 'absolute', left: '130px', top: '40px', width: '50px', height: '70px', transform: 'rotate(35deg)', zIndex: 1 }}>
                    <img src={coffee} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))' }} />
                </div>
            </div>

            {/* LEFT REGION - ~45% width */}
            <div style={{ width: '45%', display: 'flex', flexDirection: 'column', paddingTop: '40px', height: '100%', justifyContent: 'space-between' }}>

                {/* Heading */}
                <div id="Title_HowToUse" style={{ marginBottom: '30px', paddingLeft: '140px' }}>
                    <h1 style={Heading_H1}>How to use</h1>
                </div>

                {/* 2x2 Card Grid */}
                <div
                    id="Grid_HowToUseSteps"
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, 1fr)',
                        gridTemplateRows: 'repeat(2, 1fr)',
                        gap: '12px', // Tighter gap
                        flex: '0 1 auto', // Allow it to shrink
                        transform: 'translateY(-40px)', // Shift up as requested
                        // Remove fixed max height to allow content to dictate size, but constrain if needed
                    }}
                >
                    {/* Card 1: Select Ingredients */}
                    <div
                        style={{
                            backgroundColor: '#F4E4BC',
                            borderRadius: '24px',
                            padding: '16px 12px',
                            boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.15)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            height: '100%',
                            boxSizing: 'border-box'
                        }}
                    >
                        {/* Icon - Carrot */}
                        <div style={{ width: '40px', height: '56px', marginBottom: '8px', position: 'relative', overflow: 'hidden' }}>
                            <img src={minilogos} alt="" style={{ position: 'absolute', height: '280%', left: '0', top: '-30%', width: '250%' }} />
                        </div>
                        <div style={Card_Title}>1. Select Your Ingredients</div>
                        <div style={Card_Body}>
                            <p style={{ margin: '0 0 8px 0', fontSize: '13px' }}>Start by choosing the ingredients you already have at home.</p>
                            <ul style={{ textAlign: 'left', paddingLeft: '15px', margin: '0', fontSize: '12px', listStyleType: 'disc' }}>
                                <li>Use the ingredient search bar or click on popular items.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Card 2: Get Personalized Recipes */}
                    <div
                        style={{
                            backgroundColor: '#F4E4BC',
                            borderRadius: '24px',
                            padding: '16px 12px',
                            boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.15)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            height: '100%',
                            boxSizing: 'border-box'
                        }}
                    >
                        {/* Icon - Plate */}
                        <div style={{ width: '64px', height: '48px', marginBottom: '8px', position: 'relative', overflow: 'hidden' }}>
                            <img src={minilogos} alt="" style={{ position: 'absolute', height: '300%', left: '-78%', top: '-40%', width: '180%' }} />
                        </div>
                        <div style={Card_Title}>2. Get Personalized Recipes</div>
                        <div style={Card_Body}>
                            <p style={{ margin: '0 0 8px 0', fontSize: '13px' }}>Once your ingredients are selected:</p>
                            <ul style={{ textAlign: 'left', paddingLeft: '15px', margin: '0', fontSize: '12px' }}>
                                <li>Click the "Recommend Recipes" button.</li>
                                <li>Our AI-powered engine will suggest recipes you can make right now.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Card 3: Explore Recipe Details */}
                    <div
                        style={{
                            backgroundColor: '#F4E4BC',
                            borderRadius: '24px',
                            padding: '16px 12px',
                            boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.15)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            height: '100%',
                            boxSizing: 'border-box'
                        }}
                    >
                        {/* Icon - Book */}
                        <div style={{ width: '48px', height: '48px', marginBottom: '8px', position: 'relative', overflow: 'hidden' }}>
                            <img src={minilogos} alt="" style={{ position: 'absolute', height: '300%', left: '0', top: '-140%', width: '200%' }} />
                        </div>
                        <div style={Card_Title}>3. Explore Recipe Details</div>
                        <div style={Card_Body}>
                            <p style={{ margin: '0 0 8px 0', fontSize: '13px' }}>Click on a recommended dish to:</p>
                            <ul style={{ textAlign: 'left', paddingLeft: '15px', margin: '0', fontSize: '12px' }}>
                                <li>View step-by-step cooking instructions</li>
                                <li>See required ingredients (what you have vs. what you might need)</li>
                            </ul>
                        </div>
                    </div>

                    {/* Card 4: Save or Share Your Favorites */}
                    <div
                        style={{
                            backgroundColor: '#F4E4BC',
                            borderRadius: '24px',
                            padding: '16px 12px',
                            boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.15)',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            height: '100%',
                            boxSizing: 'border-box'
                        }}
                    >
                        {/* Icon - Heart */}
                        <div style={{ width: '48px', height: '44px', marginBottom: '12px', position: 'relative', overflow: 'hidden' }}>
                            <img src={minilogos} alt="" style={{ position: 'absolute', height: '330%', left: '-100%', top: '-165%', width: '215%' }} />
                        </div>
                        <div style={Card_Title}>4. Save or Share Your Favorites</div>
                        <div style={Card_Body}>
                            <ul style={{ textAlign: 'left', paddingLeft: '15px', margin: '0', fontSize: '12px' }}>
                                <li style={{ marginBottom: '5px' }}>Create an account to save your favorite recipes.</li>
                                <li>Use the share button to send recipes via WhatsApp, Email, or social media.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT REGION - ~55% width */}
            <div style={{ width: '55%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '100%', boxSizing: 'border-box' }}>
                {/* Large illustration panel */}
                <div
                    id="Panel_Illustration"
                    style={{
                        width: '100%',
                        height: 'auto', // Allow height to be determined by content or aspect ratio if needed, or keep fixed but aligned
                        aspectRatio: '1 / 1', // Make it square-ish or match the grid height visually
                        maxHeight: '100%', // Ensure it doesn't overflow
                        backgroundColor: '#E5C8A8',
                        borderRadius: '40px',
                        boxShadow: '0px 15px 30px rgba(0, 0, 0, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '40px', // Reduced padding to make illustration larger
                        boxSizing: 'border-box'
                    }}
                >
                    {/* Illustration */}
                    <img
                        id="Illustration_ChefBot"
                        src={botChocolate}
                        alt="Chef Bot"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0px 10px 20px rgba(61, 31, 15, 0.4))'
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default HowToUse;
