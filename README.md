# User Management Dashboard

## Project Overview
This is a **User Management Dashboard** built using **React.js**. It allows users to **view, add, edit, delete, search, filter, and paginate** user data fetched from a mock API. The dashboard is fully responsive and has modern UI elements for a smooth user experience.

**Features:**
- Fetch and display user data from API
- Add, edit, and delete users dynamically
- Search and filter users by multiple fields
- Pagination with selectable items per page
- Responsive design for mobile and desktop

---

## Setup Instructions
Copy code
cd user-management-dashboard
Install dependencies:

bash
Copy code
npm install
Start the development server:

bash
Copy code
npm start
Open your browser at http://localhost:3000 to view the application.

Run Instructions
Development mode:

bash
Copy code
npm start
Build for production:

bash
Copy code
npm run build
Reflections
Implementing pagination and search filtering was challenging, particularly keeping the current page consistent when changing page size or search query.

Local storage is used to save search and filter states for a better user experience.

Designing a responsive layout required flexbox adjustments and media queries.

Separating CSS files for forms, tables, search filters, and pagination helped keep the project organized.

Tech Stack
Frontend: React.js, HTML5, CSS3

Data Source: JSONPlaceholder API

