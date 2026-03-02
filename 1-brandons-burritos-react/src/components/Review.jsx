// See https://www.npmjs.com/package/luxon
// luxon was installed using 'npm install luxon', which also added luxon
// to package.json as a dependency.
import { DateTime } from "luxon";

const Review = ({ name, starCount, experience, isoTime, explanation }) => {
  // Don't worry too much about this luxon DateTime stuff,
  // it's just meant to show how you can use npm to install
  // different Node.js packages to use in your apps!
  const date = DateTime.fromISO(isoTime).toFormat("MMMM dd, yyyy 'at' h:m a");
  return (
    <div className="review">
      <h3 className="name">{name}</h3>
      <p className="stars">{"⭐".repeat(starCount)}</p>
      <p className="experience">{experience}</p>
      <p className="date">{date}</p>
      <p className="explanation">{explanation}</p>
    </div>
  );
};

export default Review;
