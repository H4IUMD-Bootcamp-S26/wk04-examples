// https://medium.com/@ishaqibrahimbss/reacts-favorite-warning-each-child-in-a-list-should-have-a-unique-key-prop-909dfe50cbe3
// https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key

import "./App.css";
import Review from "./components/Review";
import { reviews, ingredients } from "./data/data";

function App() {
  return (
    <>
      <h1>🌯 Brandon's Burritos 🌯</h1>
      <section id="about">
        <h2>About Us</h2>
        <div id="description">
          <h3>WE ARE BRANDON'S BURRITOS</h3>
          <p>
            Located in the heart of Terrapin Row, we serve delicious
            experiences, where locals can enjoy exceptional dishes made of fresh
            and healthy ingredients. Our menu features mouthwatering options and
            our team is here to help you plan your next big celebration. Take a
            look now!
          </p>
        </div>

        <div id="contact">
          <h3>Contact Us</h3>
          <p>Email: brandonsburritos@gmail.com</p>
          <p>Phone: (248)-434-5508</p>
        </div>

        <address>
          <h3>Address</h3>
          <p>
            8150 Baltimore Ave Unit 232, College Park, MD 20740, United States
          </p>
        </address>
      </section>

      <section id="reviews">
        <h2>Reviews</h2>
        {reviews.map((review) => (
          <Review
            key={review.id} 
            name={review.name}
            starCount={review.starCount}
            experience={review.experience}
            isoTime={review.isoTime}
            explanation={review.explanation}
          />
        ))}
      </section>

      <section id="menu">
        <h2>Traditional Menu</h2>
        <div id="comfort">
          <h3>Comfort Burritos</h3>
          <div className="comfort-item">
            <h4 className="dish">Chicken</h4>
          </div>
          <div className="comfort-item">
            <h4 className="dish">Veggie</h4>
          </div>
          <div className="comfort-item">
            <h4 className="dish">Cheese</h4>
          </div>
        </div>

        <div id="gourmet">
          <h3>Gourmet Burritos</h3>
          <div className="gourmet-item">
            <h4 className="dish">Beef Burrito</h4>
            <p>
              Luxury burrito stuffed with a fine combination of beef, cheese,
              beans, and rice.
            </p>
          </div>
          <div className="gourmet-item">
            <h4 className="dish">Custom Burrito</h4>
            <p>
              A gourmet burrito made to your liking. Choose any combination of
              these options:
            </p>
            <ul id="custom-options">
              {/* 
              TODO: 
              1.) Create a component in src/components called CustomOption
              (the file should be CustomOption.jsx) that takes in two properties: label and choices.
              2.) Use map to take the ingredients array and turn it
              into the expected list items below:
              <li className="custom-option">
                <h4>Tortilla</h4>
                <p>Corn Tortilla</p>
                <p>Flour Tortilla</p>
                <p>Blue Corn Tortilla</p>
              </li>
              <li className="custom-option">
                <h4>Base</h4>
                <p>White Rice</p>
                <p>Brown Rice</p>
                <p>Black Beans</p>
              </li>
              <li className="custom-option">
                <h4>Protein</h4>
                <p>Beef</p>
                <p>Chicken</p>
                <p>Carnitas</p>
              </li>
              <li className="custom-option">
                <h4>Toppings</h4>
                <p>Cheese</p>
                <p>Jalapeños</p>
                <p>Fajita Veggies</p>
              </li>
              <li className="custom-option">
                <h4>Sauces</h4>
                <p>Salsa</p>
                <p>Jalapeño Sauce</p>
                <p>Habanero Sauce</p>
              </li>
              <li className="custom-option">
                <h4>Funky Extras</h4>
                <p>Chocolate</p>
                <p>Fruity Pebbles</p>
                <p>Marshmallows</p>
              </li>
              */}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
