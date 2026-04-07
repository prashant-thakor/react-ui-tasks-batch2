import React from "react";
import { Card, CardMedia, CardContent, Typography, Button, CardActions } from "@mui/material";

function CardItem({ image, title, description }) {
  return (
    <Card>
      <CardMedia
        component="img"
        height="140"
        image={image}
        alt={title}
      />
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2">{description}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant="contained">View</Button>
        <Button size="small" variant="outlined">Buy</Button>
      </CardActions>
    </Card>
  );
}

export default CardItem;