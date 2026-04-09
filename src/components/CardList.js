import React from "react";
import { Grid } from "@mui/material";
import CardItem from "./CardItem";

const data = [
  {
    title: "Mountain",
    description: "Beautiful mountain",
    image: "https://source.unsplash.com/300x200/?mountain"
  },
  {
    title: "Beach",
    description: "Relax beach",
    image: "https://source.unsplash.com/300x200/?beach"
  },
  {
    title: "Forest",
    description: "Green forest",
    image: "https://source.unsplash.com/300x200/?forest"
  }
];

function CardList() {
  return (
    <Grid container spacing={3} sx={{ padding: 2 }}>
      {data.map((item, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <CardItem {...item} />
        </Grid>
      ))}
    </Grid>
  );
}

export default CardList;