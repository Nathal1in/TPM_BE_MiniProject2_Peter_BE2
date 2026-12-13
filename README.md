# CampusFind — Mini Project 2
Campus Lost & Found System using Express, MySQL and Prisma 6. Original Week 1 interface retained with a category selector.

## Setup (Node.js 20 or 22, MySQL 8)
1. Start MySQL
2. Open this folder in VS Code and run `npm install`.
3. Copy `.env.example` to `.env` and edit the database username/password. For XAMPP root without a password use `mysql://root:@localhost:3306/campusfind`. URL-encode special characters in passwords.
4. Run `npx prisma migrate dev --name init` (generates migration and Prisma Client).
5. Run `npm run seed`.
6. Run `npm start`, then open http://localhost:3000. Do not use Live Server for this frontend.

## API testing
Import `postman_collection.json` into Postman. With the server running, run the collection in order using Collection Runner. It creates temporary test records and removes them. Check all assertions and then test the website by adding, editing, deleting and refreshing items. The collection has not been executed against a live database by the authoring environment.

## API
Both `/api/items` and `/api/categories` support GET list, GET by ID, POST, PUT by ID, DELETE by ID. PUT requires all fields. Categories with existing items cannot be deleted. Status codes: 200, 201, 204, 400, 404, 500. The frontend uses same-origin fetch and the server enables CORS for local development.
