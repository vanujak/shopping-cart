# Shopping Cart Food App

A responsive React food ordering app with menu cards, cart quantity controls, cart persistence, and a mobile-friendly cart drawer.

## Features

- Responsive menu grid for mobile, tablet, and desktop screens
- Add items to the shopping cart
- Increase, decrease, remove, and clear cart items
- Cart total calculation
- Cart data saved in `localStorage`
- Mobile-optimized navigation and cart panel

## Tech Stack

- React
- Parcel
- Tailwind CSS
- Docker
- Nginx

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
src/
  app.js
  styles.css
  components/
    Cart.js
    CartItem.js
    FoodCard.js
    Navbar.js
  data/
    data.js
```

## Docker

Build the Docker image:

```bash
docker build -t shopping-cart .
```

Run the container:

```bash
docker run -p 8080:80 shopping-cart
```

Then open:

```text
http://localhost:8080
```

## Notes

The app stores cart items in the browser using `localStorage`, so the cart remains available after refreshing the page.
