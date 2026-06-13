# ==========================================================
# AI-Powered Smart Bridge Health Monitoring System
# Random Forest Prediction Model
# ==========================================================
# Install Required Packages:
# pip install pandas scikit-learn joblib matplotlib
# ==========================================================

import pandas as pd
import random
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib
import matplotlib.pyplot as plt

# ==========================================================
# STEP 1 — GENERATE DUMMY DATASET
# ==========================================================

rows = []

for i in range(2000):

    ax = random.randint(-5000, 5000)
    ay = random.randint(-5000, 5000)
    az = random.randint(14000, 35000)

    vibration = ((ax**2 + ay**2 + az**2) ** 0.5)

    # Classification Logic
    if vibration < 18000:
        status = "SAFE"

    elif vibration < 26000:
        status = "WARNING"

    else:
        status = "DANGER"

    rows.append([
        ax,
        ay,
        az,
        vibration,
        status
    ])

# Create DataFrame
columns = [
    'ax',
    'ay',
    'az',
    'vibration',
    'status'
]

bridge_data = pd.DataFrame(rows, columns=columns)

# Save dataset
bridge_data.to_csv('bridge_sensor_dataset.csv', index=False)

print("Dataset Generated Successfully!")
print(bridge_data.head())

# ==========================================================
# STEP 2 — PREPARE DATA FOR ML
# ==========================================================

X = bridge_data[['ax', 'ay', 'az', 'vibration']]
y = bridge_data['status']

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# ==========================================================
# STEP 3 — TRAIN RANDOM FOREST MODEL
# ==========================================================

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(X_train, y_train)

print("\nRandom Forest Model Trained Successfully!")

# ==========================================================
# STEP 4 — TEST MODEL
# ==========================================================

predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print(f"\nModel Accuracy: {accuracy * 100:.2f}%")

print("\nClassification Report:\n")
print(classification_report(y_test, predictions))

# ==========================================================
# STEP 5 — SAVE MODEL
# ==========================================================

joblib.dump(model, 'bridge_health_model.pkl')

print("\nModel Saved Successfully!")

# ==========================================================
# STEP 6 — TEST LIVE PREDICTION
# ==========================================================

print("\n============= LIVE TEST =============")

sample_input = [[
    3000,
    2000,
    25000,
    27000
]]

prediction = model.predict(sample_input)

print("\nPrediction Result:")
print(prediction[0])

# ==========================================================
# STEP 7 — VISUALIZATION
# ==========================================================

status_counts = bridge_data['status'].value_counts()

plt.figure(figsize=(8,5))
plt.bar(status_counts.index, status_counts.values)
plt.title('Bridge Health Status Distribution')
plt.xlabel('Status')
plt.ylabel('Count')
plt.grid(True)

plt.show()

# ==========================================================
# STEP 8 — REALTIME SERIAL DATA EXAMPLE
# ==========================================================
# Future Integration:
# ESP32 → Serial Data → Python → Predict → Dashboard
# ==========================================================

'''
Example Future Serial Data:

X:1200 Y:-300 Z:16000 Vibration:16500 Status:SAFE

You can parse this and send to model:

live_data = [[1200, -300, 16000, 16500]]
prediction = model.predict(live_data)

print(prediction)
'''

print("\nAI Bridge Health Monitoring System Ready!")
