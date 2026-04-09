import React from "react";
import { Grid } from "@mui/material";
import CardItem from "./CardItem";

const data = [
  {
    image: "https://via.placeholder.com/300",
    title: "Product 1",
    description: "Description 1",
  },
  {
    image: "https://via.placeholder.com/300",
    title: "Product 2",
    description: "Description 2",
  },
  {
    image: "https://via.placeholder.com/300",
    title: "Product 3",
    description: "Description 3",
  },
  {
    image: "https://via.placeholder.com/300",
    title: "Product 4",
    description: "Description 4",
  },
];

function CardList() {
  return (
    <Grid container spacing={2} padding={2}>
      {data.map((item, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <CardItem {...item} />
        </Grid>
      ))}
    </Grid>
  );
}

export default CardList;