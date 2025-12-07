import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import cheeseBackBtn from './assets/image.png';

const PricingPage: React.FC = () => {
  const navigate = useNavigate();
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  const pricingPlans = [
    {
      name: "Starter",
      monthlyPrice: "$0",
      yearlyPrice: "$0",
      description: "Perfect for trying out Dishcovery",
      features: [
        "5 recipe searches per day",
        "Basic ingredient recognition",
        "Standard recipe suggestions",
        "Community support"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Explorer",
      monthlyPrice: "$4.99",
      yearlyPrice: "$3.99", // ~20% off
      description: "For the adventurous home cook",
      features: [
        "Unlimited recipe searches",
        "Advanced ingredient recognition",
        "Personalized recommendations",
        "Nutritional information",
        "Save favorite recipes"
      ],
      cta: "Start Exploring",
      popular: true
    },
    {
      name: "Master Chef",
      monthlyPrice: "$9.99",
      yearlyPrice: "$7.99", // ~20% off
      description: "For serious culinary enthusiasts",
      features: [
        "Everything in Explorer",
        "AI-powered meal planning",
        "Priority support",
        "Exclusive recipes",
        "Shopping list generator"
      ],
      cta: "Become a Master",
      popular: false
    }
  ];

  return (
    <div
      style={{
        backgroundColor: 'rgb(233, 153, 82)', // Extracted from image.png for seamless blend
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        fontFamily: 'Arial, sans-serif',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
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
          padding: '0px',
          transition: 'transform 0.1s',
          transform: 'scale(1)'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <img
          src={cheeseBackBtn}
          alt="Back to Home"
          style={{ width: '156px', height: '117px', objectFit: 'contain' }}
        />
      </button>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '30px', zIndex: 10 }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          color: '#3d1f0f',
          marginBottom: '5px',
          fontFamily: 'serif',
          textShadow: '2px 2px 0px rgba(255,255,255,0.2)'
        }}>
          Pricing
        </h1>
        <p style={{ fontSize: '18px', color: '#542315', fontWeight: '500' }}>
          Simple plans for tasty success!
        </p>
      </div>

      {/* Toggle */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '40px',
        zIndex: 10,
        backgroundColor: 'rgba(255,255,255,0.2)',
        padding: '8px 20px',
        borderRadius: '30px',
        border: '2px solid #3d1f0f'
      }}>
        <span style={{
          fontWeight: billingPeriod === 'monthly' ? 'bold' : 'normal',
          color: '#3d1f0f',
          cursor: 'pointer'
        }} onClick={() => setBillingPeriod('monthly')}>
          Monthly
        </span>

        <div
          onClick={() => setBillingPeriod(prev => prev === 'monthly' ? 'yearly' : 'monthly')}
          style={{
            width: '50px',
            height: '26px',
            backgroundColor: '#B05803', // Darker orange/brown
            borderRadius: '13px',
            position: 'relative',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
            border: '2px solid #3d1f0f'
          }}
        >
          <div style={{
            width: '18px',
            height: '18px',
            backgroundColor: '#F4E4BC',
            borderRadius: '50%',
            position: 'absolute',
            top: '2px',
            left: billingPeriod === 'monthly' ? '2px' : '26px',
            transition: 'left 0.3s ease',
            boxShadow: '1px 1px 0px #3d1f0f'
          }} />
        </div>

        <span style={{
          fontWeight: billingPeriod === 'yearly' ? 'bold' : 'normal',
          color: '#3d1f0f',
          cursor: 'pointer'
        }} onClick={() => setBillingPeriod('yearly')}>
          Yearly <span style={{ fontSize: '12px', color: '#B05803', fontWeight: 'bold' }}>(-20%)</span>
        </span>
      </div>

      {/* Cards Container */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        alignItems: 'stretch',
        zIndex: 10
      }}>
        {pricingPlans.map((plan, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#F4E4BC', // From HowToUse card bg
              borderRadius: '24px',
              padding: '25px 20px',
              width: '260px', // Reduced size
              position: 'relative',
              boxShadow: '0px 8px 0px rgba(0,0,0,0.1)', // Cartoonish shadow
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease',
              border: plan.popular ? '3px solid #B05803' : '2px solid transparent',
              transform: plan.popular ? 'scale(1.05)' : 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = plan.popular ? 'scale(1.05) translateY(-5px)' : 'translateY(-5px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = plan.popular ? 'scale(1.05)' : 'none';
            }}
          >
            {plan.popular && (
              <div style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: '#B05803',
                color: '#F4E4BC',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 'bold',
                border: '2px solid #3d1f0f',
                boxShadow: '2px 2px 0px #3d1f0f'
              }}>
                POPULAR
              </div>
            )}

            <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#3d1f0f', marginBottom: '5px', textAlign: 'center' }}>
              {plan.name}
            </h3>
            <p style={{ color: '#542315', marginBottom: '20px', fontSize: '13px', minHeight: '32px', textAlign: 'center', lineHeight: '1.3' }}>
              {plan.description}
            </p>

            <div style={{ marginBottom: '20px', textAlign: 'center' }}>
              <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#3d1f0f' }}>
                {billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
              </span>
              <span style={{ color: '#542315', fontSize: '14px', fontWeight: 'bold' }}>
                /{billingPeriod === 'monthly' ? 'mo' : 'yr'}
              </span>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px 0', flex: 1 }}>
              {plan.features.map((feature, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', color: '#3d1f0f', fontSize: '13px', fontWeight: '500' }}>
                  <span style={{ color: '#B05803', marginRight: '8px', fontWeight: 'bold', fontSize: '16px' }}>•</span>
                  {feature}
                </li>
              ))}
            </ul>

            <button style={{
              width: '100%',
              padding: '12px',
              borderRadius: '20px',
              border: '2px solid #3d1f0f',
              backgroundColor: plan.popular ? '#B05803' : '#fff',
              color: plan.popular ? '#F4E4BC' : '#3d1f0f',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '2px 2px 0px #3d1f0f' // Cartoonish button shadow
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(1px, 1px)';
                e.currentTarget.style.boxShadow = '1px 1px 0px #3d1f0f';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '2px 2px 0px #3d1f0f';
              }}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingPage;