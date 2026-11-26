/*
  VotePage.tsx
  Responsible: TODO - add the group member who owns these components

  A frontend-only voting demo with three dish choices for each meal.
  Each MealVote component keeps its own vote in useState. Sample totals are
  fictional, and votes reset when leaving this page or refreshing it.

  Course patterns: lecture 6 (typed props and styled-components), lecture 7
  (useState/useEffect), lecture 8 (setInterval/clearInterval), lecture 3 (map).
*/

import { useEffect, useState } from "react";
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

// Each meal has three candidates. Starting totals are fictional sample data.
const mealChoices: MealChoices[] = [
    {
        meal: "Breakfast",
        dishes: [
            { name: "Garden Vegetable Omelet", description: "Eggs with spinach, peppers, and tomatoes, served with toast.", dietaryNote: "Vegetarian · Contains eggs and wheat", sampleVotes: 24 },
            { name: "French Toast", description: "Golden French toast with berries and maple syrup.", dietaryNote: "Vegetarian · Contains eggs, milk, and wheat", sampleVotes: 20 },
            { name: "Banana Oatmeal Bowl", description: "Warm oats topped with banana, cinnamon, and brown sugar.", dietaryNote: "Plant-based ingredients", sampleVotes: 18 },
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
            { name: "Pasta Primavera", description: "Pasta with seasonal vegetables and a light tomato sauce.", dietaryNote: "Vegetarian · Contains wheat", sampleVotes: 31 },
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
    font-size: 36px;
    margin-bottom: 15px;
`;

const Introduction = styled.p`
    text-align: center;
    line-height: 1.5;
    margin-bottom: 25px;
`;

// ===== TICKER STYLING START =====
// A dark notice bar gives the rotating text a stock-ticker appearance.
// It wraps on small screens so the closing information is never cut off.
const Ticker = styled.div`
    background-color: black;
    color: white;
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 25px;
`;

const TickerLabel = styled.p`
    color: white;
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 8px;
`;

const TickerMessage = styled.p`
    font-size: 18px;
    line-height: 1.5;
`;

// Every message repeats the deadline, so it remains visible throughout the rotation.
const tickerMessages = [
    "VOTING CLOSES at 11:59 PM the night before each meal is served.",
    "Breakfast, lunch & dinner: voting closes at 11:59 PM the night before serving.",
    "Choose one dish per meal. Voting closes at 11:59 PM the night before serving.",
];
// ===== TICKER STYLING AND MESSAGES END =====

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
    font-size: 24px;
    margin-bottom: 15px;
`;

const DishHeading = styled.h3`
    font-size: 22px;
    margin-bottom: 15px;
`;

const Detail = styled.p`
    line-height: 1.5;
    margin-bottom: 15px;
`;

const VoteTotal = styled.p`
    color: darkred;
    font-size: 28px;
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
    font-size: 16px;
    cursor: pointer;
`;

/*
  MealVote
  Responsible: TODO - add the group member who owns this component

  One state value belongs to the whole meal, rather than to individual dishes.
  Choosing another dish moves this visit's vote instead of adding a second vote.
*/
function MealVote({ meal, dishes }: MealChoices) {
    const [selectedDish, setSelectedDish] = useState("");

    return (
        <MealSection>
            <MealHeading>{meal}</MealHeading>
            <Detail>
                {selectedDish === ""
                    ? `Choose one dish for ${meal.toLowerCase()}.`
                    : `Your ${meal.toLowerCase()} vote: ${selectedDish}. You can change your choice below.`}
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
    // ===== TICKER LOGIC START =====
    // Save the index of the visible message in state (lecture 7).
    const [tickerIndex, setTickerIndex] = useState(0);

    useEffect(() => {
        // Lecture 8: setInterval repeats a task after a delay in milliseconds.
        // Move to the next message every four seconds, returning to zero at the end.
        const intervalId = setInterval(() => {
            if (tickerIndex === tickerMessages.length - 1) {
                setTickerIndex(0);
            } else {
                setTickerIndex(tickerIndex + 1);
            }
        }, 4000);

        // Clear the old timer before restarting it or leaving the page.
        return () => clearInterval(intervalId);
    }, [tickerIndex]);
    // ===== TICKER LOGIC END =====

    return (
        <Container>
            <Heading>Vote for the Next Menu</Heading>
            <Introduction>Three meals. Three choices each. Pick one dish per meal that you would like to see served.</Introduction>

            {/* ===== TICKER DISPLAY START ===== */}
            <Ticker>
                <TickerLabel>VOTING NOTICE · THE NIGHT BEFORE</TickerLabel>
                <TickerMessage>{tickerMessages[tickerIndex]}</TickerMessage>
            </Ticker>
            {/* ===== TICKER DISPLAY END ===== */}

            {/* Each meal owns its selection; changing breakfast does not affect lunch or dinner. */}
            {mealChoices.map((meal) => (
                <MealVote key={meal.meal} meal={meal.meal} dishes={meal.dishes} />
            ))}
        </Container>
    );
}
