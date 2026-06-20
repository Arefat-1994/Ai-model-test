# Dire Dawa Property Price Predictor

A full-stack web application that predicts real estate prices (rent and sale) in Dire Dawa, Ethiopia, using a pre-trained Scikit-Learn **Random Forest** machine learning model.

## 🌟 Tech Stack
- **Frontend**: React (Vite) + Leaflet (Interactive Maps) + Vanilla CSS
- **Backend**: Node.js + Express
- **Machine Learning**: Python + Scikit-Learn + Pandas (`joblib`)
- **Database**: PostgreSQL (Stores prediction history)

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your machine:
1. **Node.js** (v16+ recommended): [Download Here](https://nodejs.org/)
2. **Python** (v3.8+ recommended): [Download Here](https://www.python.org/)
3. **PostgreSQL** (v12+ recommended): [Download Here](https://www.postgresql.org/)

---

## 🚀 Setup Instructions

### 1. Database Setup (PostgreSQL)
You need inside your PostgreSQL instance to create the database and required tables.

1. Open your terminal or `psql` shell.
2. Create a database named `property_predictor`:
   ```sql
   CREATE DATABASE property_predictor;
   ```
3. Run the schema script to create the tables. From the root directory, run:
   ```bash
   psql -U postgres -d property_predictor -f database/init.sql
   ```
   *(If prompted, enter your PostgreSQL user password).*

### 2. Backend Setup
The backend receives requests from the frontend and uses a dedicated Python script (`predict.py`) to run inferences against the ML models.

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Install Python Machine Learning dependencies:
   ```bash
   pip install pandas numpy scikit-learn joblib
   ```
4. **Configure Environment Variables**:
   In the `backend` folder, there is a `.env` file. Open it and ensure the database credentials match your local setup:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=property_predictor
   DB_USER=postgres
   DB_PASSWORD=your_postgresql_password
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the React dependencies:
   ```bash
   npm install
   ```

---

## 💻 Running the Application

### Option A: The Easy Way (Windows Only)
Simply double-click the `start.bat` file in the root directory. This batch script will automatically launch two terminal windows—one for the backend and one for the frontend. 
- The React App will be accessible at: **http://localhost:3000** 

### Option B: Manual Startup

**Start the Backend:**
1. Open a terminal in the `backend` folder.
2. Run `npm start` (or `node server.js`).
3. It should show `✅ PostgreSQL connected` and `🚀 Backend listening on port 5000`.

**Start the Frontend:**
1. Open a terminal in the `frontend` folder.
2. Run `npm run dev`.
3. Open your browser and go to the link shown (usually `http://localhost:3000`).

---

## 🧠 Using The Predictor
1. **Coordinates**: Click on the map to set the exact latitude/longitude. You can also manually type exact coordinates if you want to replicate an exact Jupyter Notebook test.
2. **Details**: Fill out the property type, condition, area in square meters, and number of bedrooms/bathrooms.
3. **Amenities**: Toggle the switches for features like Parking, Nearby Schools, etc., and slide the security rating based on the property.
4. **Predict**: Hit the "Predict Price" button. The server will execute the ML model and instantly show you the predicted per-square-meter price alongside the total calculated price for Rent and Sale.
5. **History**: Scroll down to view previous predictions saved from the database.
