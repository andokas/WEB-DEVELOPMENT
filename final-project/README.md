# CRUD Authentication App

A full-stack CRUD application built with Next.js 14, Auth.js (NextAuth v5), PostgreSQL, and Prisma ORM.

## Features

- 🔐 **Authentication**: User sign-up and sign-in with secure password hashing (bcrypt)
- ✅ **CRUD Operations**: Create, Read, Update, Delete items
- 🗄️ **PostgreSQL Database**: Running in Docker container
- 🎨 **Modern UI**: Clean, responsive interface with inline styles
- 🔒 **Protected Routes**: Middleware-protected dashboard
- 🛠️ **Database GUI**: pgAdmin for easy database inspection

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Backend**: Next.js API Routes
- **Authentication**: Auth.js v5 (NextAuth)
- **Database**: PostgreSQL 16
- **ORM**: Prisma
- **Password Hashing**: bcryptjs
- **Validation**: Zod
- **Containerization**: Docker & Docker Compose

## Prerequisites

- Node.js 18+ 
- Docker Desktop
- npm or yarn
- Postman or Insomnia (for API testing)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start PostgreSQL Database

Start the PostgreSQL and pgAdmin containers:

```bash
docker-compose up -d
```

This will start:
- PostgreSQL on `localhost:5432`
- pgAdmin on `localhost:5050`

### 3. Set Up Environment Variables

The `.env` file is already created. Update `AUTH_SECRET` with a secure random string:

```bash
# Generate a secure secret (optional)
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4. Initialize Database

If this is the first time you run the project run the initial migration and generate the client:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

If the project was updated (for example `servings` type changed to accept text/ranges or image column changes), run the new migrations and regenerate the client. Example commands used during development here:

```bash
# change servings column from Int to String
npx prisma migrate dev --name change_servings_to_string

# add imageUrl column
npx prisma migrate dev --name add_image_url

# make imageUrl use TEXT (for base64 uploads)
npx prisma migrate dev --name change_imageurl_to_text

# remove default for servings
npx prisma migrate dev --name remove_servings_default

# then regenerate Prisma Client
npx prisma generate
```

### 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Database Access

### pgAdmin (GUI)

1. Open [http://localhost:5050](http://localhost:5050)
2. Login credentials:
   - Email: `admin@admin.com`
   - Password: `admin123`
3. Add new server:
   - Name: `crud-postgres`
   - Host: `postgres` (or `localhost` if connecting from host)
   - Port: `5432`
   - Username: `admin`
   - Password: `admin123`
   - Database: `crud_app`

### Prisma Studio (Alternative GUI)

```bash
npx prisma studio
```

Opens at [http://localhost:5555](http://localhost:5555)

### Command Line

```bash
docker exec -it crud-postgres psql -U admin -d crud_app
```

## API Endpoints

### Authentication

#### Sign Up
```http
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### Sign In
```http
POST /api/auth/signin
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Items (Protected - Requires Authentication)

#### Get All Items
```http
GET /api/items
```

#### Create Item
```http
POST /api/items
Content-Type: application/json

{
  "title": "My Todo Item",
  "description": "Item description",
  "completed": false
}
```

#### Get Single Item
```http
GET /api/items/{id}
```

#### Update Item
```http
PUT /api/items/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true
}
```

#### Delete Item
```http
DELETE /api/items/{id}
```

## Testing with Postman/Insomnia

1. **Sign Up**: Create a new user via `POST /api/auth/signup`
2. **Sign In**: Login via the web interface or programmatically
3. **Get Session Cookie**: After signing in, copy the session cookie from browser
4. **Test CRUD**: Use the cookie in your API client to test protected endpoints

### Setting Up Authentication in Postman

After signing in via browser:
1. Open DevTools → Application → Cookies
2. Copy the `authjs.session-token` cookie value
3. In Postman, add cookie header:
   ```
   Cookie: authjs.session-token=<your-token>
   ```

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/route.ts  # Auth.js handler
│   │   │   └── signup/route.ts         # Sign up endpoint
│   │   └── items/
│   │       ├── route.ts                # GET all, POST create
│   │       └── [id]/route.ts           # GET, PUT, DELETE single
│   ├── dashboard/
│   │   └── page.tsx                    # Protected dashboard
│   ├── signin/
│   │   └── page.tsx                    # Sign in page
│   ├── signup/
│   │   └── page.tsx                    # Sign up page
│   ├── layout.tsx                      # Root layout
│   ├── page.tsx                        # Home page
│   └── globals.css                     # Global styles
├── prisma/
│   └── schema.prisma                   # Database schema
├── lib/
│   └── prisma.ts                       # Prisma client
├── auth.ts                             # Auth.js configuration
├── middleware.ts                       # Route protection
├── docker-compose.yml                  # Docker services
├── .env                                # Environment variables
└── package.json
```

## Database Schema

### Users Table
- `id` (UUID, Primary Key)
- `email` (String, Unique)
- `password` (String, Hashed)
- `name` (String, Optional)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Recipes Table (this project)
- `id` (UUID, Primary Key)
- `name` (String)
- `ingredients` (String) — stored as multi-line text; displayed as a list (one item per line)
- `instructions` (String) — stored as multi-line text; displayed as an ordered list (one step per line)
- `cookingTime` (Int?, minutes)
- `servings` (String?, optional) — supports values like `4`, `4-6`, `2-3` (no DB default)
- `imageUrl` (String?, optional) — can be a remote URL or a base64 data URI when uploading a file (stored as TEXT)
- `userId` (String, Foreign Key)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

## Development Tools

### DBeaver (Recommended)

1. Download from [dbeaver.io](https://dbeaver.io)
2. Create new PostgreSQL connection:
   - Host: `localhost`
   - Port: `5432`
   - Database: `crud_app`
   - Username: `admin`
   - Password: `admin123`

## Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Reset database (careful!)
docker-compose down -v
```

## Troubleshooting

### Database Connection Issues
- Ensure Docker containers are running: `docker ps`
- Check logs: `docker-compose logs postgres`
- Verify `.env` DATABASE_URL is correct

### Authentication Issues
- Clear browser cookies
- Ensure AUTH_SECRET is set in `.env`
- Check session cookie is being sent in API requests

### Prisma Issues
- Regenerate client: `npx prisma generate`
- Reset database: `npx prisma migrate reset`

### Common issues you may encounter

- "Type 'string' is not assignable to type 'number'": this happens when the Prisma Client types are out of sync with `schema.prisma` (for example you changed `servings` from `Int` to `String` in the schema). Fix steps:
  1. Run the migration(s) that update the DB schema (see commands above).
  2. Run `npx prisma generate` to regenerate the client and types.
  3. Restart your Next.js dev server (`npm run dev`).

- Images uploaded from the UI: the app supports both a remote URL and uploading a file. When uploading a file the image is converted to a base64 data URI and stored in the `imageUrl` column (type `TEXT`). If an uploaded image doesn't show:
  - Verify the migration that made `imageUrl` a `Text` column was applied.
  - Run `npx prisma migrate dev --name change_imageurl_to_text` (if not applied) and `npx prisma generate`.
  - Confirm the `recipes` table contains the base64 string for the image.

- Existing rows keep their previous values. For example, if older recipes were created with a default `servings` value of `4`, they will still have that value until you update them. New recipes won't get a default if you removed it.

### Behavior notes

- "All Recipes" view: toggling to view all recipes shows recipes created by other users. The Add Recipe form is intentionally hidden while in the "All Recipes" view—switch back to "My Recipes" to add new recipes.
- Ingredients and Instructions are displayed as lists in the UI: put each ingredient/instruction on its own line when creating/editing.

## License

MIT
