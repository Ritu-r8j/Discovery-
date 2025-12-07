import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoImage from './assets/35dd126ac9aa72fcdf8133bd6fcce4084523d35b.png';
import berriesImage from './assets/d3bcfaa4722b8b9ade9aa47898d0282fbaea115e.png';
import kiwiImage from './assets/26882f62512ab32566450935e038c80c30739dae.png';
import chocolateImage from './assets/d4ed2d9133e5dd2bb6c728c0d60abdbbc9057b30.png';
import cheeseImage from './assets/b340368e1324741f9ee24027dcd9fe98788ff092.png';
import dishcoveryImage from './assets/green.png';
import orangeDishcoveryImage from './assets/orange.png';
import brownDishcoveryImage from './assets/brown.png';
import pinkDishcoveryImage from './assets/pink.png';
import bowlImage from './assets/2e9da307aa8c3ad245a3f0badf9c0dd936406945.png';
import newKiwiImage from './assets/image copy 2.png';
import berrieBowlImage from './assets/berrieBowl.png';
import chocoBowlImage from './assets/chocoBowl.png';
import kiviBowlImage from './assets/kiviBowl.png';
import pizzaImage from './assets/pizza.png';
import { searchRecipes, SearchRequest } from "./api";

const SimpleLandingPage: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [newIngredient, setNewIngredient] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hoveredIngredientButton, setHoveredIngredientButton] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleAddIngredient = () => {
    if (newIngredient.trim() && !ingredients.includes(newIngredient.trim())) {
      setIngredients([...ingredients, newIngredient.trim()]);
      setNewIngredient("");
    }
  };

  const handleRemoveIngredient = (ingredient: string) => {
    setIngredients(ingredients.filter(item => item !== ingredient));
  };

  const handleSearch = async () => {
    if (ingredients.length === 0) {
      setError("Please add at least one ingredient");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Store ingredients in localStorage to pass to the results page
      localStorage.setItem('recipeIngredients', JSON.stringify(ingredients));

      // Navigate to the recipes page
      navigate('/recipes');
    } catch (err) {
      setError("Failed to search recipes. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleIngredientClick = (ingredient: string) => {
    console.log(`${ingredient} clicked`);
    if (!ingredients.includes(ingredient)) {
      setIngredients([...ingredients, ingredient]);
    }
  };

  const handleNavClick = (section: string) => {
    console.log(`${section} clicked`);
    if (section === 'How to use') {
      navigate('/how-to-use');
    } else if (section === 'Pricing') {
      navigate('/pricing');
    } else {
      alert(`Navigating to ${section}`);
    }
  };

  const handleKiwiHover = () => {
    console.log("Applying kiwi hover effects");
    // Change main background color
    const mainDiv = document.getElementById('main-container');
    if (mainDiv) {
      mainDiv.style.backgroundColor = '#EB9D54';
    }

    // Change SVG background color
    const svgPath = document.querySelector('svg path');
    if (svgPath) {
      svgPath.setAttribute('fill', '#EB7F18');
    }

    // Change dishcovery image to orange.png
    const dishcoveryImg = document.querySelector('img[alt="Dishcovery"]');
    if (dishcoveryImg) {
      dishcoveryImg.setAttribute('src', orangeDishcoveryImage);
    }

    // Change table-frame color
    const tableFrame = document.getElementById('table-frame');
    if (tableFrame) {
      (tableFrame as HTMLElement).style.backgroundColor = '#EB7F18';
    }

    // Change login button color and shadow
    const loginButton = document.querySelector('nav button:last-child');
    if (loginButton) {
      (loginButton as HTMLElement).style.backgroundColor = '#EB7F18';
      (loginButton as HTMLElement).style.boxShadow = '0px 10px 15px 0px #B05803';
    }

    // Change add button color and shadow (Add Ingredient button)
    const addIngredientButton = document.getElementById('add-ingredient-btn');
    if (addIngredientButton) {
      (addIngredientButton as HTMLElement).style.backgroundColor = '#B05803';
      (addIngredientButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #B05803';
    }

    // Change find recipes button color and shadow (Find Recipes button)
    const findRecipesButton = document.getElementById('find-recipes-btn');
    if (findRecipesButton) {
      (findRecipesButton as HTMLElement).style.backgroundColor = '#EB7F18';
      (findRecipesButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #B05803';
    }

    // Change search bar border and shadow
    const searchInput = document.querySelector('input[placeholder="Add an ingredient..."]') as HTMLInputElement;
    if (searchInput) {
      searchInput.style.border = '2px solid #B05803';
      searchInput.style.boxShadow = '0px 5px 10px 0px #B05803';
    }

    // Change all other shadows to B05803
    const elementsWithShadow = document.querySelectorAll('[style*="boxShadow"]');
    elementsWithShadow.forEach(element => {
      const currentStyle = (element as HTMLElement).style;
      if (currentStyle.boxShadow && currentStyle.boxShadow.includes('#5B6519')) {
        currentStyle.boxShadow = currentStyle.boxShadow.replace(/#5B6519/g, '#B05803');
      }
      if (currentStyle.boxShadow && currentStyle.boxShadow.includes('#992254')) {
        currentStyle.boxShadow = currentStyle.boxShadow.replace(/#992254/g, '#B05803');
      }
    });

    // Update ingredient button shadows
    const ingredientButtons = document.querySelectorAll('button[title*="ingredient"]');
    ingredientButtons.forEach(button => {
      (button as HTMLElement).style.boxShadow = '0px 15px 25px 0px #B05803';
    });
  };

  const handleKiwiLeave = () => {
    console.log("Removing kiwi hover effects");
    // Revert main background color
    const mainDiv = document.getElementById('main-container');
    if (mainDiv) {
      mainDiv.style.backgroundColor = '#D8DA9D';
    }

    // Revert SVG background color
    const svgPath = document.querySelector('svg path');
    if (svgPath) {
      svgPath.setAttribute('fill', '#B1C050');
    }

    // Revert dishcovery image to green.png
    const dishcoveryImg = document.querySelector('img[alt="Dishcovery"]');
    if (dishcoveryImg) {
      dishcoveryImg.setAttribute('src', dishcoveryImage);
    }

    // Revert table-frame color
    const tableFrame = document.getElementById('table-frame');
    if (tableFrame) {
      (tableFrame as HTMLElement).style.backgroundColor = '#B1C050';
    }

    // Revert login button color and shadow
    const loginButton = document.querySelector('nav button:last-child');
    if (loginButton) {
      (loginButton as HTMLElement).style.backgroundColor = '#B1C050';
      (loginButton as HTMLElement).style.boxShadow = '0px 10px 15px 0px #5B6519';
    }

    // Revert add button color and shadow (Add Ingredient button)
    const addIngredientButton = document.getElementById('add-ingredient-btn');
    if (addIngredientButton) {
      (addIngredientButton as HTMLElement).style.backgroundColor = '#5B6519';
      (addIngredientButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert find recipes button color and shadow (Find Recipes button)
    const findRecipesButton = document.getElementById('find-recipes-btn');
    if (findRecipesButton) {
      (findRecipesButton as HTMLElement).style.backgroundColor = '#B1C050';
      (findRecipesButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert search bar border and shadow
    const searchInput = document.querySelector('input[placeholder="Add an ingredient..."]') as HTMLInputElement;
    if (searchInput) {
      searchInput.style.border = '2px solid #5B6519';
      searchInput.style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert all shadows back to original
    const elementsWithShadow = document.querySelectorAll('[style*="boxShadow"]');
    elementsWithShadow.forEach(element => {
      const currentStyle = (element as HTMLElement).style;
      if (currentStyle.boxShadow && currentStyle.boxShadow.includes('#B05803')) {
        currentStyle.boxShadow = currentStyle.boxShadow.replace(/#B05803/g, '#5B6519');
      }
    });

    // Revert ingredient button shadows
    const ingredientButtons = document.querySelectorAll('button[title*="ingredient"]');
    ingredientButtons.forEach(button => {
      (button as HTMLElement).style.boxShadow = '0px 15px 25px 0px #5B6519';
    });
  };

  const handleChocolateHover = () => {
    console.log("Applying chocolate hover effects");
    // Change main background color
    const mainDiv = document.getElementById('main-container');
    if (mainDiv) {
      mainDiv.style.backgroundColor = '#936B60';
    }

    // Change SVG background color
    const svgPath = document.querySelector('svg path');
    if (svgPath) {
      svgPath.setAttribute('fill', '#542315');
    }

    // Change dishcovery image to brown.png
    const dishcoveryImg = document.querySelector('img[alt="Dishcovery"]');
    if (dishcoveryImg) {
      dishcoveryImg.setAttribute('src', brownDishcoveryImage);
    }

    // Change table-frame color
    const tableFrame = document.getElementById('table-frame');
    if (tableFrame) {
      (tableFrame as HTMLElement).style.backgroundColor = '#542315';
    }

    // Change login button color and shadow
    const loginButton = document.querySelector('nav button:last-child');
    if (loginButton) {
      (loginButton as HTMLElement).style.backgroundColor = '#542315';
      (loginButton as HTMLElement).style.boxShadow = '0px 10px 15px 0px #542315';
    }

    // Change add button color and shadow (Add Ingredient button)
    const addIngredientButton = document.getElementById('add-ingredient-btn');
    if (addIngredientButton) {
      (addIngredientButton as HTMLElement).style.backgroundColor = '#542315';
      (addIngredientButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #542315';
    }

    // Change find recipes button color and shadow (Find Recipes button)
    const findRecipesButton = document.getElementById('find-recipes-btn');
    if (findRecipesButton) {
      (findRecipesButton as HTMLElement).style.backgroundColor = '#844D3D';
      (findRecipesButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #542315';
    }

    // Change search bar border and shadow
    const searchInput = document.querySelector('input[placeholder="Add an ingredient..."]') as HTMLInputElement;
    if (searchInput) {
      searchInput.style.border = '2px solid rgba(84, 35, 21, 0.75)';
      searchInput.style.boxShadow = '0px 5px 10px 0px #542315';
    }

    // Update ingredient button shadows
    const ingredientButtons = document.querySelectorAll('button[title*="ingredient"]');
    ingredientButtons.forEach(button => {
      (button as HTMLElement).style.boxShadow = '0px 15px 25px 0px #542315';
    });
  };

  const handleChocolateLeave = () => {
    console.log("Removing chocolate hover effects");
    // Revert main background color
    const mainDiv = document.getElementById('main-container');
    if (mainDiv) {
      mainDiv.style.backgroundColor = '#D8DA9D';
    }

    // Revert SVG background color
    const svgPath = document.querySelector('svg path');
    if (svgPath) {
      svgPath.setAttribute('fill', '#B1C050');
    }

    // Revert dishcovery image to green.png
    const dishcoveryImg = document.querySelector('img[alt="Dishcovery"]');
    if (dishcoveryImg) {
      dishcoveryImg.setAttribute('src', dishcoveryImage);
    }

    // Revert table-frame color
    const tableFrame = document.getElementById('table-frame');
    if (tableFrame) {
      (tableFrame as HTMLElement).style.backgroundColor = '#B1C050';
    }

    // Revert login button color and shadow
    const loginButton = document.querySelector('nav button:last-child');
    if (loginButton) {
      (loginButton as HTMLElement).style.backgroundColor = '#B1C050';
      (loginButton as HTMLElement).style.boxShadow = '0px 10px 15px 0px #5B6519';
    }

    // Revert add button color and shadow (Add Ingredient button)
    const addIngredientButton = document.getElementById('add-ingredient-btn');
    if (addIngredientButton) {
      (addIngredientButton as HTMLElement).style.backgroundColor = '#5B6519';
      (addIngredientButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert find recipes button color and shadow (Find Recipes button)
    const findRecipesButton = document.getElementById('find-recipes-btn');
    if (findRecipesButton) {
      (findRecipesButton as HTMLElement).style.backgroundColor = '#B1C050';
      (findRecipesButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert search bar border and shadow
    const searchInput = document.querySelector('input[placeholder="Add an ingredient..."]') as HTMLInputElement;
    if (searchInput) {
      searchInput.style.border = '2px solid #5B6519';
      searchInput.style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert ingredient button shadows
    const ingredientButtons = document.querySelectorAll('button[title*="ingredient"]');
    ingredientButtons.forEach(button => {
      (button as HTMLElement).style.boxShadow = '0px 15px 25px 0px #5B6519';
    });
  };

  const handleBerryHover = () => {
    console.log("Applying berry hover effects");
    // Change main background color
    const mainDiv = document.getElementById('main-container');
    if (mainDiv) {
      mainDiv.style.backgroundColor = '#F89BC2';
    }

    // Change SVG background color
    const svgPath = document.querySelector('svg path');
    if (svgPath) {
      svgPath.setAttribute('fill', '#FF4F99');
    }

    // Change table-frame color to pink
    const tableFrame = document.getElementById('table-frame');
    if (tableFrame) {
      (tableFrame as HTMLElement).style.backgroundColor = '#FD62A3';
    }

    // Change login button color and shadow
    const loginButton = document.querySelector('nav button:last-child');
    if (loginButton) {
      (loginButton as HTMLElement).style.backgroundColor = '#FD62A3';
      (loginButton as HTMLElement).style.boxShadow = '0px 10px 15px 0px #992254';
    }

    // Change dishcovery image to pink.png
    const dishcoveryImg = document.querySelector('img[alt="Dishcovery"]');
    if (dishcoveryImg) {
      dishcoveryImg.setAttribute('src', pinkDishcoveryImage);
    }

    // Change add button color and shadow (target button with text "Add")
    const addButton = Array.from(document.querySelectorAll('button')).find(button =>
      button.textContent && button.textContent.trim() === 'Add'
    );
    if (addButton) {
      (addButton as HTMLElement).style.backgroundColor = '#992254';
      (addButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #992254';
    }

    // Change search button shadow (the button with the camera icon)
    const searchButton = document.querySelector('div[style*="position: relative"] button');
    if (searchButton) {
      (searchButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #992254';
    }

    // Change all #5B6519 color variants to #992254 with 75% transparency
    const elementsWithColor = document.querySelectorAll('[style*="#5B6519"]');
    elementsWithColor.forEach(element => {
      const currentStyle = (element as HTMLElement).style;
      // Update border color
      if (currentStyle.border && currentStyle.border.includes('#5B6519')) {
        currentStyle.border = '2px solid rgba(153, 34, 84, 0.75)';
      }
      // Update boxShadow color
      if (currentStyle.boxShadow && currentStyle.boxShadow.includes('#5B6519')) {
        currentStyle.boxShadow = currentStyle.boxShadow.replace(/#5B6519/g, '#992254');
      }
      // Update backgroundColor if it's #5B6519
      if (currentStyle.backgroundColor === '#5B6519') {
        currentStyle.backgroundColor = 'rgba(153, 34, 84, 0.75)';
      }
      // Update SVG stroke colors
      const svgElements = element.querySelectorAll('svg path');
      svgElements.forEach(svgElement => {
        if (svgElement.getAttribute('stroke') === '#5B6519') {
          svgElement.setAttribute('stroke', 'rgba(153, 34, 84, 0.75)');
        }
      });
    });

    // Specifically target the search bar border and shadow
    const searchInput = document.querySelector('input[placeholder="Add an ingredient..."]') as HTMLInputElement;
    if (searchInput) {
      searchInput.style.border = '2px solid rgba(153, 34, 84, 0.75)';
      searchInput.style.boxShadow = '0px 5px 10px 0px #992254';
    }

    // Update ingredient button shadows
    const ingredientButtons = document.querySelectorAll('button[title*="ingredient"]');
    ingredientButtons.forEach(button => {
      (button as HTMLElement).style.boxShadow = '0px 15px 25px 0px #992254';
    });

    // Change the "Add Ingredient" and "Find Recipes" buttons when hovering over berry
    const addIngredientBtn = document.getElementById('add-ingredient-btn');
    const findRecipesBtn = document.getElementById('find-recipes-btn');

    if (addIngredientBtn) {
      addIngredientBtn.style.backgroundColor = '#992254';
      addIngredientBtn.style.boxShadow = '0px 5px 10px 0px #992254';
    }

    if (findRecipesBtn) {
      findRecipesBtn.style.backgroundColor = '#FD62A3';
      findRecipesBtn.style.boxShadow = '0px 5px 10px 0px #992254';
    }

    // Change ingredient spans to match the Find Recipes button color
    setHoveredIngredientButton('berry');
  };

  const handleBerryLeave = () => {
    console.log("Removing berry hover effects");
    // Revert main background color
    const mainDiv = document.getElementById('main-container');
    if (mainDiv) {
      mainDiv.style.backgroundColor = '#D8DA9D';
    }

    // Revert SVG background color
    const svgPath = document.querySelector('svg path');
    if (svgPath) {
      svgPath.setAttribute('fill', '#B1C050');
    }

    // Restore the Home button appearance
    const homeButton = document.getElementById('home-nav-button');
    if (homeButton) {
      homeButton.style.color = 'black';
      homeButton.style.backgroundColor = 'transparent';
      homeButton.style.border = 'none';
      homeButton.style.cursor = 'pointer';
      homeButton.style.pointerEvents = 'auto';
    }

    // Revert table-frame color to green
    const tableFrame = document.getElementById('table-frame');
    if (tableFrame) {
      (tableFrame as HTMLElement).style.backgroundColor = '#B1C050';
    }

    // Revert login button color and shadow
    const loginButton = document.querySelector('nav button:last-child');
    if (loginButton) {
      (loginButton as HTMLElement).style.backgroundColor = '#B1C050';
      (loginButton as HTMLElement).style.boxShadow = '0px 10px 15px 0px #5B6519';
    }

    // Revert dishcovery image to green.png
    const dishcoveryImg = document.querySelector('img[alt="Dishcovery"]');
    if (dishcoveryImg) {
      dishcoveryImg.setAttribute('src', dishcoveryImage);
    }

    // Revert add button color and shadow (target button with text "Add")
    const addButton = Array.from(document.querySelectorAll('button')).find(button =>
      button.textContent && button.textContent.trim() === 'Add'
    );
    if (addButton && (addButton as HTMLElement).style.backgroundColor === 'rgb(153, 34, 84)') {
      (addButton as HTMLElement).style.backgroundColor = '#5B6519';
      (addButton as HTMLElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert search button shadow (the button with the camera icon)
    const searchButton = document.querySelector('div[style*="position: relative"] button');
    if (searchButton) {
      (searchButton as HTMLElement).style.boxShadow = 'none';
    }

    // Revert all #992254 color variants back to #5B6519
    const elementsWithColor = document.querySelectorAll('[style*="rgba(153, 34, 84, 0.75)"], [style*="#992254"]');
    elementsWithColor.forEach(element => {
      const currentStyle = (element as HTMLElement).style;
      // Update border color
      if (currentStyle.border && currentStyle.border.includes('rgba(153, 34, 84, 0.75)')) {
        currentStyle.border = '2px solid #5B6519';
      }
      // Update boxShadow color
      if (currentStyle.boxShadow && (currentStyle.boxShadow.includes('rgba(153, 34, 84, 0.75)') || currentStyle.boxShadow.includes('#992254'))) {
        currentStyle.boxShadow = currentStyle.boxShadow.replace(/rgba\(153, 34, 84, 0\.75\)/g, '#5B6519');
        currentStyle.boxShadow = currentStyle.boxShadow.replace(/#992254/g, '#5B6519');
      }
      // Update backgroundColor if it's rgba(153, 34, 84, 0.75)
      if (currentStyle.backgroundColor === 'rgba(153, 34, 84, 0.75)') {
        currentStyle.backgroundColor = '#5B6519';
      }
      // Update SVG stroke colors
      const svgElements = element.querySelectorAll('svg path');
      svgElements.forEach(svgElement => {
        if (svgElement.getAttribute('stroke') === 'rgba(153, 34, 84, 0.75)') {
          svgElement.setAttribute('stroke', '#5B6519');
        }
      });
    });

    // Specifically target the search bar border and shadow
    const searchInput = document.querySelector('input[placeholder="Add an ingredient..."]') as HTMLInputElement;
    if (searchInput) {
      searchInput.style.border = '2px solid #5B6519';
      searchInput.style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert ingredient button shadows
    const ingredientButtons = document.querySelectorAll('button[title*="ingredient"]');
    ingredientButtons.forEach(button => {
      (button as HTMLElement).style.boxShadow = '0px 15px 25px 0px #5B6519';
    });

    // Revert the "Add Ingredient" and "Find Recipes" buttons when leaving berry hover
    const addIngredientBtn = document.getElementById('add-ingredient-btn');
    const findRecipesBtn = document.getElementById('find-recipes-btn');

    if (addIngredientBtn) {
      addIngredientBtn.style.backgroundColor = '#5B6519';
      addIngredientBtn.style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    if (findRecipesBtn) {
      findRecipesBtn.style.backgroundColor = '#B1C050';
      findRecipesBtn.style.boxShadow = '0px 5px 10px 0px #5B6519';
    }

    // Revert ingredient spans to original color
    setHoveredIngredientButton(null);
  };

  return (
    <div id="main-container" style={{
      backgroundColor: '#D8DA9D',
      minHeight: '100vh',
      width: '100vw',
      overflow: 'hidden',
      fontFamily: 'Arial, sans-serif',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Decorative SVG at Top Left */}
      <svg
        width="1497"
        height="942"
        viewBox="0 0 1497 942"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          zIndex: 0,
          width: '85%', // Scaled width
          height: 'auto'
        }}
      >
        <path d="M0 0H1497V0C1497 36.2294 1471.21 67.3272 1435.61 74.0296L1346.3 90.8418C1271.15 104.989 1221.86 177.582 1236.43 252.651V252.651C1249.72 321.142 1209.77 388.772 1143.37 410.186L1103.24 423.126C1037.84 444.218 995.131 507.06 999.598 575.637L1001.56 605.794C1006.62 683.425 951.487 752.038 874.588 763.815L775.173 779.041C747.604 783.263 721.759 795.088 700.539 813.187L592.016 905.751C543.986 946.718 475.448 953.229 420.564 922.04L301.183 854.2C263.911 833.02 218.199 833.212 181.107 854.704V854.704C100.687 901.302 0 843.274 0 750.33V0Z" fill="#B1C050" fillOpacity="0.75" />
      </svg>

      {/* Navigation */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        zIndex: 10,
        width: '100%',
        padding: '20px 40px', // Reduced padding
        boxSizing: 'border-box'
      }}>
        <div
          style={{
            width: '120px', // Scaled down from 150px
            height: '120px',
            cursor: 'pointer'
          }}
          onClick={() => handleNavClick('Home')}
          title="Dishcovery Home"
        >
          <img
            src={logoImage}
            alt="Dishcovery Logo"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '40px', marginLeft: 'auto' }}> {/* Reduced gap */}
          <button
            id="home-nav-button"
            onClick={() => handleNavClick('Home')}
            onMouseEnter={() => {
              console.log("Home button hovered - removing berry effects");
              handleBerryLeave();
            }}
            style={{ fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }} // Scaled font
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('How to use')}
            style={{ fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }} // Scaled font
          >
            How to use
          </button>
          <button
            onClick={() => handleNavClick('Pricing')}
            style={{ fontSize: '24px', background: 'none', border: 'none', cursor: 'pointer' }} // Scaled font
          >
            Pricing
          </button>
          <button
            onClick={() => handleNavClick('Login')}
            style={{
              backgroundColor: '#B1C050',
              height: '44px', // Scaled height
              borderRadius: '34px',
              boxShadow: '0px 10px 15px 0px #5B6519',
              border: 'none',
              color: 'white',
              fontSize: '18px', // Scaled font
              padding: '0 25px', // Scaled padding
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#FD62A3';
              (e.target as HTMLButtonElement).style.boxShadow = '0px 10px 15px 0px #992254';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#B1C050';
              (e.target as HTMLButtonElement).style.boxShadow = '0px 10px 15px 0px #5B6519';
            }}
          >
            LOGIN
          </button>
        </div>
      </nav>

      {/* Main Content Wrapper */}
      <div style={{
        position: 'absolute',
        top: '140px', // Fixed position from top
        left: '8%', // Responsive left padding
        zIndex: 5,
        marginLeft: '-10px'
      }}>
        <div style={{
          textAlign: 'center',
          maxWidth: '600px', // Constrain width
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <div style={{
            width: '400px', // Scaled down from 508px
            height: '100px',
            marginBottom: '10px',
          }}>
            <img
              src={dishcoveryImage}
              alt="Dishcovery"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center'
              }}
            />
          </div>

          <p style={{
            fontSize: '20px', // Scaled down from 24px
            lineHeight: '1.5',
            marginBottom: '20px'
          }}>
            Dishcovery – Turning "what's for dinner?" into "wow, that's dinner?!"
            <br />
            An AI-powered recipe matchmaker that helps you cook what you love with what you have.
            No stress, just tasty success!
          </p>

          {/* Ingredient Search Bar */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            marginBottom: '20px',
            maxWidth: '600px'
          }}>
            <div style={{ width: '100%' }}>
              <input
                type="text"
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddIngredient()}
                placeholder="Add an ingredient..."
                style={{
                  padding: '12px 25px', // Reduced vertical padding
                  fontSize: '16px', // Original font
                  borderRadius: '30px',
                  border: '2px solid #992254',
                  outline: 'none',
                  width: '100%',
                  boxSizing: 'border-box',
                  boxShadow: '0px 5px 10px 0px #992254'
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              gap: '10px',
              width: '100%'
            }}>
              <button
                id="add-ingredient-btn"
                onClick={handleAddIngredient}
                style={{
                  backgroundColor: '#5B6519',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '12px 30px', // Reduced vertical padding
                  fontSize: '16px', // Original font
                  cursor: 'pointer',
                  boxShadow: '0px 5px 10px 0px #5B6519',
                  flex: '1',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLButtonElement).style.backgroundColor = '#992254';
                  (e.target as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #992254';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLButtonElement).style.backgroundColor = '#5B6519';
                  (e.target as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
                }}
              >
                Add Ingredient
              </button>
              <button
                id="find-recipes-btn"
                onClick={handleSearch}
                disabled={ingredients.length === 0 || loading}
                style={{
                  backgroundColor: '#B1C050',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '30px',
                  padding: '12px 30px', // Reduced vertical padding
                  fontSize: '16px', // Original font
                  cursor: (ingredients.length === 0 || loading) ? 'not-allowed' : 'pointer',
                  boxShadow: '0px 5px 10px 0px #5B6519',
                  opacity: (ingredients.length === 0 || loading) ? 0.6 : 1,
                  flex: '1',
                  whiteSpace: 'nowrap'
                }}
                onMouseEnter={(e) => {
                  if (ingredients.length > 0 && !loading) {
                    (e.target as HTMLButtonElement).style.backgroundColor = '#FD62A3';
                    (e.target as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #992254';
                  }
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLButtonElement).style.backgroundColor = '#B1C050';
                  (e.target as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
                }}
              >
                {loading ? "Searching..." : "Find Recipes"}
              </button>
            </div>
          </div>

          {/* Selected Ingredients Display */}
          {ingredients.length > 0 && (
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              maxWidth: '400px',
              marginBottom: '15px',
              justifyContent: 'center'
            }}>
              {ingredients.map((ingredient, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: '#B1C050',
                    padding: '5px 10px',
                    borderRadius: '15px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    fontWeight: '500',
                    color: 'white'
                  }}
                >
                  {ingredient}
                  <button
                    onClick={() => handleRemoveIngredient(ingredient)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '14px',
                      color: 'white',
                      fontWeight: 'bold'
                    }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div style={{
              color: 'red',
              marginBottom: '10px',
              padding: '8px',
              backgroundColor: '#ffebee',
              borderRadius: '4px',
              maxWidth: '400px',
              fontSize: '13px'
            }}>
              {error}
            </div>
          )}

          {/* Ingredients Circles */}
          <div style={{
            display: 'flex',
            gap: '15px',
            marginTop: '20px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <button
              onMouseEnter={() => {
                console.log("Berries button hovered - applying berry effects");
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(90deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(90deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(90deg)';

                handleBerryHover();

                const addButton = document.getElementById('add-ingredient-btn');
                const findButton = document.getElementById('find-recipes-btn');
                if (addButton) {
                  (addButton as HTMLButtonElement).style.backgroundColor = '#992254';
                  (addButton as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #992254';
                }
                if (findButton) {
                  (findButton as HTMLButtonElement).style.backgroundColor = '#FD62A3';
                  (findButton as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #992254';
                }
              }}
              onMouseLeave={() => {
                console.log("Berries button unhovered - removing berry effects");
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(0deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(0deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(0deg)';

                handleBerryLeave();

                const addButton = document.getElementById('add-ingredient-btn');
                const findButton = document.getElementById('find-recipes-btn');
                if (addButton) {
                  (addButton as HTMLButtonElement).style.backgroundColor = '#5B6519';
                  (addButton as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
                }
                if (findButton) {
                  (findButton as HTMLButtonElement).style.backgroundColor = '#B1C050';
                  (findButton as HTMLButtonElement).style.boxShadow = '0px 5px 10px 0px #5B6519';
                }
              }}
              onClick={() => handleIngredientClick('Berries')}
              style={{
                width: '110px', // Scaled down from 130px
                height: '110px',
                borderRadius: '50%',
                border: 'none',
                outline: 'none',
                backgroundColor: '#e74c3c',
                boxShadow: '0px 15px 25px 0px #5B6519',
                cursor: 'pointer',
                fontSize: '16px',
                color: 'white',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: 0,
                margin: 0
              }}
              title="Berries ingredient"
            >
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img
                  src={berriesImage}
                  alt="Berries"
                  style={{
                    width: '120%',
                    height: '120%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    marginLeft: '-10%',
                    marginTop: '-10%',
                    position: 'relative',
                    left: '5px',
                    top: '5px'
                  }}
                />
              </div>
            </button>

            <button
              onMouseEnter={() => {
                console.log("Kiwi button hovered - applying kiwi effects");
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(180deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(180deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(180deg)';

                handleKiwiHover();
              }}
              onMouseLeave={() => {
                console.log("Kiwi button unhovered - removing kiwi effects");
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(0deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(0deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(0deg)';

                handleKiwiLeave();
              }}
              onClick={() => handleIngredientClick('Kiwi')}
              style={{
                width: '110px', // Scaled down
                height: '110px',
                borderRadius: '50%',
                border: 'none',
                outline: 'none',
                backgroundColor: '#27ae60',
                boxShadow: '0px 15px 25px 0px #5B6519',
                cursor: 'pointer',
                fontSize: '16px',
                color: 'white',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: 0,
                margin: 0
              }}
              title="Kiwi ingredient"
            >
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img
                  src={cheeseImage} // Assuming this is correct from original code
                  alt="Cheese"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center'
                  }}
                />
              </div>
            </button>

            <button
              onMouseEnter={() => {
                console.log("Chocolate button hovered - applying chocolate effects");
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(270deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(270deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(270deg)';

                handleChocolateHover();
              }}
              onMouseLeave={() => {
                console.log("Chocolate button unhovered - removing chocolate effects");
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(0deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(0deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(0deg)';

                handleChocolateLeave();
              }}
              onClick={() => handleIngredientClick('Chocolate')}
              style={{
                width: '110px', // Scaled down
                height: '110px',
                borderRadius: '50%',
                border: 'none',
                outline: 'none',
                backgroundColor: '#7d3c98',
                boxShadow: '0px 15px 25px 0px #5B6519',
                cursor: 'pointer',
                fontSize: '16px',
                color: 'white',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: 0,
                margin: 0
              }}
              title="Chocolate ingredient"
            >
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img
                  src={chocolateImage}
                  alt="Chocolate"
                  style={{
                    width: '140%',
                    height: '140%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    marginLeft: '-20%',
                    marginTop: '-20%',
                    position: 'relative',
                    left: '10px',
                    top: '10px'
                  }}
                />
              </div>
            </button>

            <button
              onMouseEnter={() => {
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(360deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(360deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(360deg)';
              }}
              onMouseLeave={() => {
                const tableFrame = document.getElementById('table-frame');
                const platesContainer = document.getElementById('plates-container');
                const centralFrame = document.getElementById('central-frame');

                if (tableFrame) tableFrame.style.transform = 'rotate(0deg)';
                if (platesContainer) platesContainer.style.transform = 'rotate(0deg)';
                if (centralFrame) centralFrame.style.transform = 'rotate(0deg)';
              }}
              onClick={() => handleIngredientClick('Cheese')}
              style={{
                width: '110px', // Scaled down
                height: '110px',
                borderRadius: '50%',
                border: 'none',
                outline: 'none',
                backgroundColor: '#f1c40f',
                boxShadow: '0px 15px 25px 0px #5B6519',
                cursor: 'pointer',
                fontSize: '16px',
                color: 'white',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: 0,
                margin: 0
              }}
              title="Cheese ingredient"
            >
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img
                  src={kiwiImage}
                  alt="Kiwi"
                  style={{
                    width: '120%',
                    height: '120%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    marginLeft: '-10%',
                    marginTop: '-10%',
                    position: 'relative',
                    left: '7px',
                    top: '5px'
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Combined table and central frame container */}
      <div
        id="table-container"
        style={{
          position: 'absolute',
          bottom: '-360px', // Centered on bottom edge (half of 720px)
          right: '-360px',  // Centered on right edge (half of 720px)
          width: '720px',
          height: '720px',
          borderRadius: '50%',
          zIndex: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none'
        }}
      >
        {/* Table (bigger circular frame) */}
        <div
          id="table-frame"
          style={{
            position: 'absolute',
            width: '780px', // Scaled up by 20%
            height: '780px',
            borderRadius: '50%',
            backgroundColor: '#B1C050',
            zIndex: 3,
            transition: 'transform 1.5s ease'
          }}
        ></div>

        {/* Central bigger circular frame */}
        <div
          id="central-frame"
          style={{
            position: 'absolute',
            width: '420px', // Scaled up by 20%
            height: '420px',
            borderRadius: '50%',
            backgroundColor: 'transparent',
            zIndex: -1,
            transition: 'transform 1.5s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
        </div>

        {/* Plates container */}
        <div
          id="plates-container"
          style={{
            position: 'absolute',
            width: '480px', // Scaled up by 20%
            height: '480px',
            borderRadius: '50%',
            zIndex: 6,
            transition: 'transform 1.5s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {/* Plate 1 - Kivi Bowl */}
          <div
            id="plate-1"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) translate(-306px, -306px)', // Scaled offset
              width: '480px', // Scaled up by 20%
              height: '480px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              fontWeight: 'bold',
              color: 'white',
              boxShadow: '0px 5px 15px rgba(0,0,0,0.3)',
              transition: 'all 1.5s ease',
              zIndex: 7,
              overflow: 'hidden'
            }}
          >
            <img
              src={kiviBowlImage}
              alt="Kivi Bowl"
              style={{
                width: '110%',
                height: '110%',
                objectFit: 'cover',
                borderRadius: '50%',
                position: 'relative',
                top: '30px' // Adjusted
              }}
            />
          </div>

          {/* Plate 2 - Chocolate Bowl */}
          <div
            id="plate-2"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) translate(306px, -306px)', // Scaled offset
              width: '480px',
              height: '480px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              fontWeight: 'bold',
              color: 'white',
              boxShadow: '0px 5px 15px rgba(0,0,0,0.3)',
              transition: 'all 1.5s ease',
              zIndex: 7,
              overflow: 'hidden'
            }}
          >
            <img
              src={chocoBowlImage}
              alt="Chocolate Bowl"
              style={{
                width: '110%',
                height: '110%',
                objectFit: 'cover',
                borderRadius: '50%',
                position: 'relative',
                top: '30px'
              }}
            />
          </div>

          {/* Plate 3 - Berrie Bowl */}
          <div
            id="plate-3"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) translate(-306px, 306px)', // Scaled offset
              width: '480px',
              height: '480px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              fontWeight: 'bold',
              color: 'white',
              boxShadow: '0px 5px 15px rgba(0,0,0,0.3)',
              transition: 'all 1.5s ease',
              zIndex: -1,
              overflow: 'hidden'
            }}
          >
            <img
              src={berrieBowlImage}
              alt="Berrie Bowl"
              style={{
                width: '110%',
                height: '110%',
                objectFit: 'cover',
                borderRadius: '50%',
                position: 'relative',
                top: '30px'
              }}
            />
          </div>

          {/* Plate 4 - Pizza */}
          <div
            id="plate-4"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%) translate(306px, 306px)', // Scaled offset
              width: '480px',
              height: '480px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              fontWeight: 'bold',
              color: 'white',
              boxShadow: '0px 5px 15px rgba(0,0,0,0.3)',
              transition: 'all 1.5s ease',
              zIndex: 7,
              overflow: 'hidden'
            }}
          >
            <img
              src={pizzaImage}
              alt="Pizza"
              style={{
                width: '110%',
                height: '110%',
                objectFit: 'cover',
                borderRadius: '50%',
                position: 'relative',
                top: '30px'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );

};

export default SimpleLandingPage;