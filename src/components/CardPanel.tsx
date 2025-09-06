"use client";

import { useReducer } from "react";
import Card from "./Card";

type State = {
  ratings: Map<string, number>;
  listed: Set<string>;
};

type Action =
  | { type: "set"; venue: string; rating: number }
  | { type: "removeFromList"; venue: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "set": {
      const nextRatings = new Map(state.ratings);
      nextRatings.set(action.venue, action.rating);

      const nextListed = new Set(state.listed);
      nextListed.add(action.venue);

      return { ratings: nextRatings, listed: nextListed };
    }
    case "removeFromList": {
      const nextListed = new Set(state.listed);
      nextListed.delete(action.venue);
      return { ratings: state.ratings, listed: nextListed };
    }
    default:
      return state;
  }
}

export default function CardPanel() {
  const initial: State = {
    ratings: new Map<string, number>([
      ["The Bloom Pavilion", 0],
      ["Spark Space", 0],
      ["The Grand Table", 0],
    ]),
    listed: new Set<string>([
      "The Bloom Pavilion",
      "Spark Space",
      "The Grand Table",
    ]),
  };

  const [state, dispatch] = useReducer(reducer, initial);

  return (
    <div>
      <div
        style={{
          margin: "20px",
          display: "flex",
          flexDirection: "row",
          alignContent: "space-around",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}
      >
        <Card
          venueName="The Bloom Pavilion"
          imgSrc="/img/bloom.jpg"
          rating={state.ratings.get("The Bloom Pavilion") ?? 0}
          onRatingChange={(value) =>
            dispatch({
              type: "set",
              venue: "The Bloom Pavilion",
              rating: value,
            })
          }
        />
        <Card
          venueName="Spark Space"
          imgSrc="/img/sparkspace.jpg"
          rating={state.ratings.get("Spark Space") ?? 0}
          onRatingChange={(value) =>
            dispatch({ type: "set", venue: "Spark Space", rating: value })
          }
        />
        <Card
          venueName="The Grand Table"
          imgSrc="/img/grandtable.jpg"
          rating={state.ratings.get("The Grand Table") ?? 0}
          onRatingChange={(value) =>
            dispatch({ type: "set", venue: "The Grand Table", rating: value })
          }
        />
      </div>

      <div className="w-full text-xl mt-4">
        {Array.from(state.listed.values()).map((venue) => (
          <div
            key={venue}
            data-testid={venue}
            className="cursor-pointer"
            onClick={() => dispatch({ type: "removeFromList", venue })}
          >
            {venue} Rating: {state.ratings.get(venue) ?? 0}
          </div>
        ))}
      </div>
    </div>
  );
}
