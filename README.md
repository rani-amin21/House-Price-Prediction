# House-Price-Prediction
<img width="1498" height="917" alt="Homepage" src="https://github.com/user-attachments/assets/ecc3dfca-1f8d-4cd1-9b61-3ef63687a41f" />

🏠 HomeValueAI – House Price Prediction Web App 
🔥 Powered by ML Regression Model + Flask + Modern JS Frontend

This project is an end-to-end Property Price Prediction and Analysis Web Application that estimates the market value of a home based on key features such as square feet, location, BHK, and bathrooms. The UI is built as a modern single-page web app (HomeValueAI) with a glassmorphism-style design and dynamic prediction flow.

It connects to a Flask backend that exposes APIs to:
Load available locations dynamically
Predict property prices using a trained ML model

The frontend communicates with endpoints like /get_location_names and /predict_house_price using fetch() and shows animated notifications, loading state, and formatted ₹ price output. 

Built using: Python, Flask, scikit-learn, NumPy, Pandas, HTML, CSS, JavaScript

🚀 Features
✔ Modern HomeValueAI branded UI with glassmorphism layout and background 
✔ Property form with inputs for Square Feet, Location, BHK, Bathrooms
✔ Dynamically loaded location list from /get_location_names API 
✔ Backend prediction via /predict_house_price API
✔ Clean INR currency formatting for predicted price
✔ Loading state with spinner on "Predict Price" button
✔ Success & error toast-style notifications (top-right)
✔ Responsive design for desktop & mobile
✔ JS class-based architecture (PropertyPricePredictor) to manage all UI & API logic 

🧠 Tech Stack
Component	Technology Used
Frontend UI -	HTML, CSS, JavaScript (single-page UI)
Backend -	Flask (Python)
Model -	Regression model (scikit-learn)
Data Handling	- Pandas, NumPy
Visualization	- Matplotlib / Seaborn 
Scaling	- StandardScaler / MinMaxScaler 

▶️ How to Run the Project Locally
✅ Step 1: Clone this repository
git clone <your_repo_url>
cd HomeValueAI-Property-Price-Prediction-and-Analysis

✅ Step 2: Create and activate a virtual environment
python -m venv venv
venv/Scripts/activate        # Windows
# source venv/bin/activate   # macOS / Linux

✅ Step 3: Install dependencies
pip install -r requirements.txt

✅ Step 4: Make sure the model file exists
Ensure house_price_model.pkl (trained regression model) is placed in the project root.
If not, open New_HousePricePrediction.ipynb, run all cells, and save the trained model as house_price_model.pkl.

✅ Step 5: Run the Flask backend
python app.py

By default, the backend will run on:
http://127.0.0.1:5000/

Now you can use the HomeValueAI interface to test predictions.

📊 Output Preview
After submitting the form, the app shows:
Estimated Value in INR with Indian formatting (eg. ₹85,50,000)

🤝 Developer 
Rani Amin

📬 Feedback & Contributions
💡 Suggestions, issues, and pull requests are always welcome!
If you have ideas to improve HomeValueAI, feel free to open an issue or contribute to the codebase.
