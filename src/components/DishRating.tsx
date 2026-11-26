/*
  DishRating.tsx
  Responsible: TODO - add the group member who owns this component

  Five clickable stars that let a student rate a single dish from 1 to 5.
  Used inside every dish card on the MenuPage.
*/

import { useState } from "react";
import styled from "styled-components";

// Lines the five stars up in a row
const StarContainer = styled.div`
    display: flex;
    gap: 5px;
    margin-top: 15px;
`;

// $selected is passed in as a prop: gold if the star is part of the
// rating, gray if it is not
const StarButton = styled.button<{ $selected: boolean }>`
    background: none;
    border: none;
    cursor: pointer;
    font-size: 30px;
    color: ${(props) => props.$selected ? "goldenrod" : "lightgray"};

    &:hover {
        transform: scale(1.1);
    }
`;

const RatingText = styled.p`
    font-size: 14px;
    margin-top: 10px;
    color: dimgray;
`;

export default function DishRating() {

    // 0 means the student has not rated this dish yet.
    // This temporary state resets when the card unmounts or the page reloads.
    const [rating, setRating] = useState(0);

    // Called when a star is clicked, and saves how many stars were picked
    function handleRating(stars: number) {
        setRating(stars);
    }

    return (
        <div>
            <StarContainer>
                {/* map() over 1-5 so we don't have to write five buttons by hand.
                    A star lights up if its number is less than or equal to the rating. */}
                {[1, 2, 3, 4, 5].map((star) => (
                    <StarButton
                        key={star}
                        type="button"
                        $selected={star <= rating}
                        onClick={() => handleRating(star)}
                        aria-label={`Rate ${star} stars`}
                        aria-pressed={star === rating}
                    >
                        ★
                    </StarButton>
                ))}
            </StarContainer>

            <RatingText>
                {rating === 0 ? "Rate this dish" : `Your rating: ${rating}/5`}
            </RatingText>
        </div>
    );
}
