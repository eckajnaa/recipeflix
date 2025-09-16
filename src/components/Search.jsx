import React from 'react'

const Search = ({searchFood, setSearchFood}) => {
    return (
        <div className="search-section">
            <h4>Find Your Perfect Recipe</h4>
            <h5>Search through thousands of delicious recipes from around the world</h5>
            <div className="search">
                <img src="./search.svg" />
                <input 
                    type="text"
                    placeholder="Search for recipes, ingredients, or cuisine..."
                    value={searchFood}
                    onChange={(event) => setSearchFood(event.target.value)}
                />
            </div>
            <div className="popular-categories">
                <div className="categ-logoapp">
                    <img src="./filter.svg" />
                    <p>Popular Categories:</p>
                </div>
                <div className="category-bts">
                    <button>Chicken</button>
                    <button>Vegetarian</button>
                    <button>Pasta</button>
                    <button>Healthy</button>
                    <button>Quick</button>
                    <button>Asian</button>
                    <button>Filipino</button>
                    <button>Italian</button>
                </div>
            </div>
        </div>
    )
}
 
export default Search;