import random
import time
from datetime import datetime

# ==========================================================
# AI-Powered Smart Bridge Health Monitoring System
# Dummy Python Simulation Code for Project Demonstration
# ==========================================================

# ----------------------------------------------------------
# Configuration Section
# ----------------------------------------------------------

SAFE_THRESHOLD = 18000
WARNING_THRESHOLD = 26000
DANGER_THRESHOLD = 35000

TOTAL_SENSORS = 4
SYSTEM_STATUS = "ONLINE"

# ----------------------------------------------------------
# Sensor Simulation Functions
# ----------------------------------------------------------

def generate_sensor_data():
    """
    Simulate MPU6050 vibration data
    """

    ax = random.randint(-5000, 5000)
    ay = random.randint(-5000, 5000)
    az = random.randint(14000, 32000)

    vibration = ((ax ** 2 + ay ** 2 + az ** 2) ** 0.5)

    return {
        "ax": ax,
        "ay": ay,
        "az": az,
        "vibration": round(vibration, 2)
    }


# ----------------------------------------------------------
# Health Classification Logic
# ----------------------------------------------------------

def classify_health(vibration):
    """
    Determine bridge condition based on vibration
    """

    if vibration < SAFE_THRESHOLD:
        return "SAFE"

    elif vibration < WARNING_THRESHOLD:
        return "WARNING"

    else:
        return "DANGER"


# ----------------------------------------------------------
# Alert Management
# ----------------------------------------------------------

def generate_alert(status):
    """
    Generate alert messages
    """

    if status == "SAFE":
        return "System Stable"

    elif status == "WARNING":
        return "Moderate Structural Movement Detected"

    elif status == "DANGER":
        return "CRITICAL ALERT: Immediate Inspection Required"


# ----------------------------------------------------------
# Prediction Engine (Dummy AI Logic)
# ----------------------------------------------------------

def predict_future_risk(vibration):
    """
    Simulated machine learning prediction
    """

    probability = random.randint(65, 98)

    if vibration < SAFE_THRESHOLD:
        return {
            "prediction": "Low Risk",
            "confidence": f"{probability}%"
        }

    elif vibration < WARNING_THRESHOLD:
        return {
            "prediction": "Medium Risk",
            "confidence": f"{probability}%"
        }

    else:
        return {
            "prediction": "High Structural Risk",
            "confidence": f"{probability}%"
        }


# ----------------------------------------------------------
# Dashboard Rendering Function
# ----------------------------------------------------------

def display_dashboard(sensor_data, status, alert, prediction):
    """
    Display simulated dashboard information
    """

    print("\n====================================================")
    print(" AI-Powered Smart Bridge Health Monitoring System")
    print("====================================================")

    print(f"Timestamp            : {datetime.now()}")
    print(f"System Status        : {SYSTEM_STATUS}")
    print(f"Connected Sensors    : {TOTAL_SENSORS}")

    print("\n---------------- Sensor Readings -------------------")
    print(f"X-Axis Acceleration  : {sensor_data['ax']}")
    print(f"Y-Axis Acceleration  : {sensor_data['ay']}")
    print(f"Z-Axis Acceleration  : {sensor_data['az']}")
    print(f"Vibration Magnitude  : {sensor_data['vibration']}")

    print("\n---------------- Structural Status -----------------")
    print(f"Current Condition    : {status}")
    print(f"Alert Message        : {alert}")

    print("\n---------------- AI Prediction ---------------------")
    print(f"Predicted Risk Level : {prediction['prediction']}")
    print(f"Prediction Confidence: {prediction['confidence']}")

    print("====================================================")


# ----------------------------------------------------------
# Data Storage Function
# ----------------------------------------------------------

def store_data(sensor_data, status):
    """
    Store data into CSV file
    """

    with open("bridge_sensor_log.csv", "a") as file:

        log = (
            f"{datetime.now()},"
            f"{sensor_data['ax']},"
            f"{sensor_data['ay']},"
            f"{sensor_data['az']},"
            f"{sensor_data['vibration']},"
            f"{status}\n"
        )

        file.write(log)


# ----------------------------------------------------------
# Main Monitoring Loop
# ----------------------------------------------------------

def main():
    """
    Main execution function
    """

    print("Initializing Smart Bridge Monitoring System...")
    time.sleep(2)

    print("Connecting to Sensors...")
    time.sleep(1)

    print("Establishing Cloud Connection...")
    time.sleep(1)

    print("Launching AI Prediction Engine...")
    time.sleep(1)

    print("System Started Successfully!")

    while True:

        # Step 1: Collect Sensor Data
        sensor_data = generate_sensor_data()

        # Step 2: Analyze Health
        status = classify_health(sensor_data['vibration'])

        # Step 3: Generate Alert
        alert = generate_alert(status)

        # Step 4: Predict Future Risk
        prediction = predict_future_risk(sensor_data['vibration'])

        # Step 5: Display Dashboard
        display_dashboard(sensor_data, status, alert, prediction)

        # Step 6: Store Data
        store_data(sensor_data, status)

        # Step 7: Simulate Real-Time Delay
        time.sleep(2)


# ----------------------------------------------------------
# Entry Point
# ----------------------------------------------------------

if __name__ == "__main__":
    main()
