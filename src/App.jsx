import { useState, useEffect } from 'react'
import './App.css'
import Search from './components/Search.jsx'

function App() {
  const [searchFood, setSearchFood] = useState("");
  const [mealList, setMealList] = useState([]);

  // For displaying meal list through search
  useEffect(() => {
    if (searchFood.trim() === "") return;

    const fetchMeals = async () => {
      try {
        const response = await fetch (`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchFood}`);
        const data = await response.json();

        setMealList(data.meals || []);
      } catch (error) {
        console.error("Error fetching meals: ", error)
      }
    }

    fetchMeals();
  }, [searchFood]);


  // For displaying meal list in the body
  useEffect(() => {
    const fetchMealList = async () => {
      try {
        let randomMeals = [];
        
        for (let i=0; i<12; i++) {
          const response = await fetch ("https://www.themealdb.com/api/json/v1/1/random.php");

          const data = await response.json();
          if (data.meals) 
            randomMeals.push(data.meals[0]);
        }

        setMealList(randomMeals);
        

      } catch (error) {
        console.error("Error loading meals", error);
      }
    }

    fetchMealList();
  }, [])


  return (
    <main>
      <div className="hero">
        <img src="/hero-bg.jpeg" />

        <div className="wrapper">
          <header>
            <div className="logo-appname">
              <img className="" src="./chef-hat.svg" />
              <h5>RecipeFlix</h5>
            </div>
            <h1>Discover Your Next <br /> <span className="text-gradient">Favorite Dish</span></h1>
            <h3>Explore thousands of recipes from around the world. Like Netflix, but for food lovers.</h3>
            <div className="extra-hero">
              <button className="search-bt">Start Exploring</button>
              <h4>1M+ Recipes</h4>
              <h4>Trending Daily</h4>
            </div>
          </header>
        </div>

        <Search searchFood={searchFood} setSearchFood={setSearchFood} />

        {/* div for the whole body */}
        <div className="body">     
          {/* div for upper text of the body */}
          <div className="body-header">
            <h4>Popular Recipes</h4>
            <h5>Trending recipes loved by our community</h5>
          </div>    
          {/* div for meals section which contains indiv cards */}
          <div className="all-recipes">
              {mealList.length > 0 ? (
                mealList.map((meal) => (
                  // div for indiv meal cards
                  <div key={meal.idMeal} className="meal-card">
                    <img src={meal.strMealThumb} alt={meal.strMeal} />
                    <h3>{meal.strMeal}</h3>
                    <p className="meal-desc">{meal.strInstructions}</p>
                    <div className="meal-deets">             
                      <img src="/star.svg" />
                      <p>{meal.strArea} • {meal.strCategory}</p> 
                    </div>
                  </div>
                ))
              ) : (
                <h1 id="food-result"> No results for "{searchFood}" </h1>
              )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
