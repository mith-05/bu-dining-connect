/*
  VotePage.tsx
  Author: Tanvi Khandelwal
  A frontend-only voting demo with three dish choices for each meal. Each MealVote component keeps its own vote in useState. Sample totals are fictional and the votes do not store since we do not have a backend
*/

import { useState } from "react";
import styled from "styled-components";

interface DishOption {
    name: string;
    description: string;
    dietaryNote: string;
    sampleVotes: number;
}

interface MealChoices {
    meal: string;
    dishes: DishOption[];
}

// Each meal has three candidates. Starting totals are fictional sample data written ourselves.
const mealChoices: MealChoices[] = [
    {
        meal: "Breakfast",
        dishes: [
            { name: "Garden Vegetable Omelet", description: "Eggs with spinach, peppers, and tomatoes, served with toast.", dietaryNote: "Vegetarian · Contains eggs and wheat", sampleVotes: 24 },
            { name: "French Toast", description: "Golden French toast with berries and maple syrup.", dietaryNote: "Vegetarian · Contains eggs, milk, and wheat", sampleVotes: 20 },
            { name: "Banana bowl", description: "Warm oats topped with banana, cinnamon, and brown sugar.", dietaryNote: "Plant-based ingredients", sampleVotes: 18 },
        ],
    },
    {
        meal: "Lunch",
        dishes: [
            { name: "Grilled Chicken Rice Bowl", description: "Grilled chicken with rice, roasted vegetables, and lemon dressing.", dietaryNote: "Non-vegetarian", sampleVotes: 38 },
            { name: "Black Bean Burrito", description: "Black beans, rice, corn, and salsa wrapped in a tortilla.", dietaryNote: "Vegetarian · Contains wheat", sampleVotes: 29 },
            { name: "Margherita Pizza", description: "Pizza with tomato sauce, mozzarella, and basil.", dietaryNote: "Vegetarian · Contains milk and wheat", sampleVotes: 35 },
        ],
    },
    {
        meal: "Dinner",
        dishes: [
            { name: "Marinara Pasta", description: "Pasta with seasonal vegetables and a light tomato sauce.", dietaryNote: "Vegetarian · Contains wheat", sampleVotes: 31 },
            { name: "Baked Salmon", description: "Baked salmon with roasted potatoes and green beans.", dietaryNote: "Non-vegetarian · Contains fish", sampleVotes: 27 },
            { name: "Tofu Vegetable Stir Fry", description: "Tofu and mixed vegetables over steamed rice.", dietaryNote: "Vegetarian · Contains soy", sampleVotes: 22 },
        ],
    },
];

const Container = styled.main`
    min-height: 100vh;
    max-width: 1100px;
    margin: 0 auto;
    padding: 50px 30px;
`;

const Heading = styled.h1`
    color: darkred;
    text-align: center;
    font-size: calc(21px + 1vw);
    margin-bottom: 15px;
`;

const Introduction = styled.p`
    text-align: center;
    line-height: 1.5;
    margin-bottom: 25px;
`;

const MealGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;

    @media (max-width: 750px) {
        grid-template-columns: 1fr;
    }
`;

const MealSection = styled.section`
    margin-bottom: 40px;
`;

const MealCard = styled.article`
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 4px 12px lightgray;
    padding: 25px;
`;

const MealHeading = styled.h2`
    color: darkred;
    font-size: calc(18px + 0.4vw);
    margin-bottom: 15px;
`;

const DishHeading = styled.h3`
    font-size: calc(16px + 0.4vw);
    margin-bottom: 15px;
`;

const Detail = styled.p`
    line-height: 1.5;
    margin-bottom: 15px;
`;

const VoteTotal = styled.p`
    color: darkred;
    font-size: calc(22px + 0.4vw);
    font-weight: bold;
    margin-bottom: 8px;
`;

const VoteButton = styled.button`
    width: 100%;
    background-color: darkred;
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px;
    font-size: calc(13px + 0.2vw);
    cursor: pointer;
`;

//Author: Tanvi Khandelwal
function MealVote({ meal, dishes }: MealChoices) {
    const [selectedDish, setSelectedDish] = useState("");

    return (
        <MealSection>
            <MealHeading>{meal}</MealHeading>
            <Detail>
                {selectedDish === ""
                    ? `Choose one dish for ${meal}.`
                    : `Your ${meal} vote: ${selectedDish}. You can change your choice below.`}
            </Detail>
            <MealGrid>
                {dishes.map((dish) => (
                    <MealCard key={dish.name}>
                        <DishHeading>{dish.name}</DishHeading>
                        <Detail>{dish.description}</Detail>
                        <Detail>{dish.dietaryNote}</Detail>
                        {/* Only the chosen dish receives this visit's extra vote. */}
                        <VoteTotal>{dish.sampleVotes + (selectedDish === dish.name ? 1 : 0)} votes</VoteTotal>
                        {selectedDish === dish.name ? (
                            <Detail><strong>Your selected dish</strong></Detail>
                        ) : (
                            <VoteButton type="button" onClick={() => setSelectedDish(dish.name)}>
                                {selectedDish === "" ? `Vote for ${dish.name}` : `Change vote to ${dish.name}`}
                            </VoteButton>
                        )}
                    </MealCard>
                ))}
            </MealGrid>
        </MealSection>
    );
}

export default function VotePage() {
    return (
        <Container>
            <Heading>Vote for the Next Menu</Heading>
            <Introduction>Three meals. Three choices each. Pick one dish per meal that you would like to see served.</Introduction>

            {/* Each meal owns its selection; changing breakfast does not affect lunch or dinner. */}
            {mealChoices.map((meal) => (
                <MealVote key={meal.meal} meal={meal.meal} dishes={meal.dishes} />
            ))}
        </Container>
    );
}
