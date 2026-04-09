import React from "react";
import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";

function CardItem({ image, title, description }) {
  return (
    <Card sx={{ maxWidth: 300 }}>
      <CardMedia component="img" height="140" image={image} />
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2">{description}</Typography>
        <Button variant="contained" sx={{ mt: 1 }}>
          View
        </Button>
      </CardContent>
    </Card>
  );
}

export default CardItem;