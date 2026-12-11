# SpendWise – Personal Expense Tracker

## About the Project

SpendWise is a personal expense tracking application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

It helps users manage their personal finances by recording income and expenses. Users can track transactions, view financial summaries, and manage their spending through a simple dashboard.

## Features

- Add income and expense transactions.
- View transaction history.
- Edit and delete transactions.
- Search transactions by category or description.
- Filter transactions by income or expense.
- Calculate total income, total expenses, and balance.
- Store transaction details in MongoDB.
- Validate transaction inputs.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML, CSS, JavaScript, Axios, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Tools | VS Code, Git, GitHub, Code0 |

## Installation and Setup

### Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | View transactions |
| POST | `/api/expenses` | Add transaction |
| PUT | `/api/expenses/:id` | Update transaction |
| DELETE | `/api/expenses/:id` | Delete transaction |

## Application Architecture

SpendWise uses the MERN stack architecture.

- **Frontend:** React.js displays the dashboard and handles user interactions.
- **Backend:** Node.js and Express.js handle API requests.
- **Database:** MongoDB stores income and expense transactions.
- **API Communication:** Axios connects the frontend with the backend.

### Data Flow

User → React Frontend → Axios → Express Backend → MongoDB

## Application Screenshots

### Dashboard

![SpendWise Dashboard](screenshoots/dashboard.png)

### Add Transaction

![Add Transaction](screenshoots/addtransaction.png)

### Transaction History

![Transaction History](screenshoots/transactionhistory.png)

### Search and Filter

![Search and Filter](screenshoots/filtersearch.png)

### Delete

![Delete](screenshoots/delete.png)

## Testing

The SpendWise application was manually tested to verify its main features and functionality.

### Test Cases Performed

- Add income transactions.
- Add expense transactions.
- View transaction history.
- Edit existing transactions.
- Delete transactions.
- Search transactions by category and description.
- Filter income and expense transactions.
- Verify total income, total expenses and balance calculations.
- Validate empty and invalid form inputs.

### Testing Result

All the above manual test cases were executed successfully. The application behaved as expected during testing.

### AI-Assisted Testing

Code0 was used to analyze the SpendWise source code and generate nine manual test cases. These test cases were then executed manually to verify the application's functionality.

## Code0 Usage

Code0 was used as an AI-assisted development tool during the development of SpendWise.

### Activities Performed

1. **Code Exploration:** Used Code0 to understand the project folder structure, React components, backend APIs, and MongoDB database flow.

2. **Test Case Generation:** Used Code0 to generate nine manual test cases covering the major application features. These test cases were executed manually.

3. **Backend Code Review:** Used Code0 to review backend files and identify possible improvements related to API error handling, MongoDB ID validation, input validation, and database connections.

### Independent Verification

The generated test cases were manually executed, and the suggested backend improvements were reviewed before implementation.

## Live Application

**Live Demo:** [https://spentwise-personel-expenses-tracker-three.vercel.app/](https://spentwise-personel-expenses-tracker-three.vercel.app/)

**GitHub Repository:** [https://github.com/Latha309/Spentwise-Personel-Expenses--Tracker](https://github.com/Latha309/Spentwise-Personel-Expenses--Tracker)

**Backend API:** [https://spentwise-personel-expenses-tracker.onrender.com](https://spentwise-personel-expenses-tracker.onrender.com)

## Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## Live Testing

All major application features were tested successfully on the deployed application, including:

1. Add income transaction.
2. Add expense transaction.
3. Verify summary calculations.
4. Edit transactions.
5. Delete transactions.
6. Search transactions.
7. Filter transactions.

**Testing Status:** All tests passed.

## Author

**Penthala Latha**

GitHub: [https://github.com/Latha309]