/*
  DiningHallCard.tsx
  Responsible: TODO - add the group member who owns this component

  A clickable card for one dining hall. It shows the hall's photo, name, and
  a short description. Clicking it opens that hall's menu page.
*/

import { Link } from "react-router-dom";
import styled from "styled-components";

// The information each card needs from its parent (HomePage)
interface DiningHallProps {
    name: string;
    description: string;
    hallId: string;
    image: string;
}

// The whole card is a styled Link component, so clicking anywhere on it works
const Card = styled(Link)`
    display: block;
    background-color: white;
    border-radius: 12px;
    overflow: hidden; // cuts any part of the card that extends beyond the boundaries and ensures that the card borders are rounded
    box-shadow: 0 4px 12px lightgray;
    transition: transform 0.2s;

    // lifts the card up a little when the mouse is over it to give a hover effect
    &:hover {
        transform: translateY(-5px);
    }
`;

// Photo fills te top of the card without stretching
const HallImage = styled.img`
    width: 100%;
    height: 200px;
    object-fit: cover; // fills the card with the image without cropping or stretching it
`;

const CardContent = styled.div`
    padding: 25px;
`;

const CardTitle = styled.h2`
    color: darkred;
    font-size: 24px;
    margin-bottom: 12px;
`;

const CardDescription = styled.p`
    font-size: 16px;
    line-height: 1.5;
`;

export default function DiningHallCard({ name, description, hallId, image }: DiningHallProps) {
    return (
        // hallId goes into the URL, and MenuPage reads it back with useParams(), so this essentially links the card to the appropriate menu page
        <Card to={`/menu/${hallId}`}>
            <HallImage src={image} alt={`${name} dining hall`} />

            <CardContent>
                <CardTitle>{name}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardContent>
        </Card>
    );
}
