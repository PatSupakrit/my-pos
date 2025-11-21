# POS System - Setup Instructions

## 📋 Prerequisites

- Node.js 20+ installed
- MySQL database server running
- npm or yarn package manager

## 🚀 Quick Start

### 1. Install Dependencies

Already done! Dependencies are installed.

### 2. Configure Database

Create a `.env.local` file in the root directory with your MySQL connection string:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"
```

**Example:**

```env
DATABASE_URL="mysql://root:@localhost:3306/pos_db"
```

Replace:

- `USER` - your MySQL username (e.g., `root`)
- `PASSWORD` - your MySQL password (leave empty if no password)
- `HOST` - database host (usually `localhost`)
- `PORT` - MySQL port (usually `3306`)
- `DATABASE_NAME` - name of your database (e.g., `pos_db`)

### 3. Create Database

Create the database in MySQL:

```sql
CREATE DATABASE pos_db;
```

### 4. Run Migrations

Generate Prisma client and create database tables:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Seed Database

Populate the database with sample data:

```bash
npx prisma db seed
```

This will create:

- **Categories**: All, Beverages, Food, Snacks, Desserts
- **Products**: Cappuccino (฿45), Latte (฿50), Espresso (฿35), Sandwich (฿120), Croissant (฿65), Chips (฿25), Chocolate Cake (฿85), Ice Cream (฿75)
- **Sample Customer**: John Doe

### 6. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Features

- ✅ Modern, beautiful UI with glassmorphism effects
- ✅ Product grid with category filtering
- ✅ Real-time search functionality
- ✅ Shopping cart with quantity management
- ✅ Automatic tax calculation (7%)
- ✅ Discount support
- ✅ Order processing and database storage
- ✅ Responsive design for tablets and desktop
- ✅ Smooth animations and transitions

## 🗄️ Database Management

### View Database with Prisma Studio

```bash
npx prisma studio
```

This opens a visual database browser at [http://localhost:5555](http://localhost:5555)

### Reset Database

```bash
npx prisma migrate reset
```

This will drop the database, recreate it, and run the seed script.

## 📱 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: MySQL with Prisma ORM
- **Icons**: Lucide React

## 🎯 Usage

1. **Browse Products**: Click on category tabs to filter products
2. **Search**: Use the search bar to find specific items
3. **Add to Cart**: Click on any product card to add it to the cart
4. **Manage Quantities**: Use +/- buttons in the cart
5. **Apply Discount**: Click "Discount" button and enter percentage
6. **Checkout**: Click "Payment" button to complete the order

## 🔧 Troubleshooting

### Database Connection Error

Make sure:

- MySQL server is running
- Database credentials in `.env.local` are correct
- Database exists (run `CREATE DATABASE pos_db;`)

### Prisma Client Error

Run:

```bash
npx prisma generate
```

### Port Already in Use

Change the port:

```bash
npm run dev -- -p 3001
```

## 📝 API Endpoints

- `GET /api/categories` - Fetch all categories
- `GET /api/products?category=X&search=Y` - Fetch products with filters
- `GET /api/customers` - Fetch all customers
- `POST /api/customers` - Create new customer
- `GET /api/orders` - Fetch all orders
- `POST /api/orders` - Create new order

## 🎨 Customization

### Add New Products

Use Prisma Studio or modify `prisma/seed.ts` and run:

```bash
npx prisma db seed
```

### Change Tax Rate

Edit `app/api/orders/route.ts` and `components/CurrentBill.tsx`:

```typescript
const tax = subtotal * 0.07; // Change 0.07 to your tax rate
```

### Modify Colors

Edit `app/globals.css` CSS variables in `:root` section.

## 📄 License

MIT
