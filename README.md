# Product Recommender (KNN)

A web app that suggests five products similar to the one you select, using a nearest-neighbour approach over a catalog of 25 sample products.

## Features

- Sign up and log in (hashed passwords, JWT sessions)
- Product search and recommendations with similarity scores
- Wishlist
- Ratings and reviews
- Amazon and Flipkart search links

## How recommendations work

1. Price and rating are scaled to comparable ranges.
2. A distance is calculated from the price difference, rating difference and a penalty for a different category.
3. Shared keywords reduce the distance.
4. The five products with the smallest distance are returned.

This is a rule-adjusted nearest-neighbour method with hand-chosen weights, not a trained model.

## Tech stack

React, TypeScript, Tailwind CSS, Express, SQLite, Vite

## Run locally

Requires Node.js 20 or later.

1. Install dependencies: `npm install`
2. Create `.env.local` containing `JWT_SECRET=your-long-random-text`
3. Start the app: `npm run dev`
4. Open `http://localhost:3000`

## Limitations

- Product details, prices and deal notes are hard-coded sample data, not live or verified prices.
- Recommendation quality has not been formally evaluated.
- Built for local learning and demonstration.

## Author

Deepika B
