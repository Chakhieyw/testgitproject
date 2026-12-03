"use client";

import React from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";

const pages = [
  { title: "Three Ton", description: "ไปยังหน้า Three Ton", href: "/three_ton" },
  {
    title: "Three Frank",
    description: "ไปยังหน้า Three Frank",
    href: "/three_frank",
  },
];

function page() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Welcome to the dashboard!
      </Typography>
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        }}
      >
        {pages.map((p) => (
          <Card key={p.href} variant="outlined">
            <CardContent>
              <Typography variant="h6">{p.title}</Typography>
              <Typography color="text.secondary">{p.description}</Typography>
            </CardContent>
            <CardActions>
              <Button component={Link} href={p.href} size="small">
                เปิดหน้า
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default page;
