\# SpendWise – Personal Expense Tracker



\## About the Project



SpendWise is a personal expense tracking application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).



It helps users manage their personal finances by recording income and expenses. Users can track transactions, view financial summaries, and manage their spending through a simple dashboard.



\## Features



\- Add income and expense transactions.

\- View transaction history.

\- Edit and delete transactions.

\- Search transactions by category or description.

\- Filter transactions by income or expense.

\- Calculate total income, total expenses, and balance.

\- Store transaction details in MongoDB.

\- Validate transaction inputs.



\## Technologies Used



\- Frontend: React.js, HTML, CSS, JavaScript, Axios, Vite

\- Backend: Node.js, Express.js

\- Database: MongoDB, Mongoose

\- Tools: VS Code, Git, GitHub, Code0



\## Installation and Setup



\### Backend



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder and add your MongoDB connection string:



```env

PORT=5000

MONGO\_URI=your\_mongodb\_connection\_string

```



Start the backend:



```bash

npm run dev

```



\### Frontend



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the local URL displayed in the terminal.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | /api/expenses | View transactions |

| POST | /api/expenses | Add transaction |

| PUT | /api/expenses/:id | Update transaction |

| DELETE | /api/expenses/:id | Delete transaction |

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
![SpendWise Dashboard](screenshots/dashboard.png)

### Add Transaction
![Add Transaction](screenshots/add transaction.png)

### Transaction History
![Transaction History](screenshots/transaction history.png)

### Search and Filter
![Search and Filter](screenshots/filter and search.png)
## Delete
![Delete](screenshoots/delete.png)

\## Author



\*\*Penthala Latha\*\*



GitHub: https://github.com/Latha309



