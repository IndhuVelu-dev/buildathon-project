# 🚄 Project Aegis: The Proactive Railway Assistant

> **Transforming railway disruptions—before they happen.**

---

## 💡 The Problem

Every year, railways lose millions due to unplanned breakdowns.  
One train failure mid-journey = dozens of cascading delays.  
Passengers stranded, schedules ruined, frustration everywhere.

**Current solutions?** Reactive. Fix only after things break.  
Railway networks need something smarter—a system that sees failures coming and prevents them.

---

## ✨ Our Solution: Project Aegis

**Project Aegis** is a proactive, AI-powered railway ecosystem that prevents failures before they happen.

- **Predictive AI** → Forecasts component failures weeks in advance.
- **Digital Twin Control** → Instantly removes at-risk trains from schedule.
- **Passenger AI Assistant** → Informs, reroutes, and reassures travelers.

Instead of a crisis, disruptions become seamless, managed experiences.

---

## 🎬 Demo Journey

**1. Normal Operations ✅**  
Train 77’s dashboard shows all systems healthy. Passenger Assistant provides an on-time journey.

![Normal Operations](screenshots/normal_operations.png)

**2. Failure Predicted 📉**  
Click “Simulate 12 Hours” → ML model detects compressor risk → dashboard turns red.

![Failure Predicted](screenshots/failure_predicted.png)

**3. Automatic Action 🤖**  
The Digital Twin pulls Train 77 offline, updates the network, and triggers passenger rerouting.

![Automatic Action](screenshots/automatic_action.png)

**4. Passenger Experience ❤️**  
Ask again. Instead of “Train delayed”, the AI assistant calmly reroutes you—and even offers a coffee for the inconvenience.

![Passenger Experience](screenshots/passenger_experience.png)

What could’ve been a nightmare disruption becomes a trust-building moment.

---

## 🛠️ System Architecture

**1. Predictive Engine (The Brain)**  
Tech: Python, TensorFlow/Keras, Scikit-learn  
Method: LSTM model on NASA Turbofan dataset → predicts Remaining Useful Life (RUL).

**2. Digital Twin Backend (The Nerve Center)**  
Tech: Python, Flask  
Role: Manages predictions, network status, and alerts.

**3. Passenger Assistant (The Face)**  
Tech: HTML, CSS, JS + Hugging Face API  
Role: Friendly, context-aware chatbot + real-time dashboard.

---

## 🚀 Live Demo & Video

- [🔗 Try the Live Project](#)
- [🎥 Watch Demo Video](#)

---

## 🔧 How to Run

### On Replit

- Add Hugging Face token (`HF_API_TOKEN`) as Secret.
- Click Run. First run trains ML model (slow), later runs are faster.

### Locally

```bash
git clone [your-repo-url]
cd [your-repo-name]
pip install -r backend/requirements.txt
python ml_model/train_model.py   # first-time only
python backend/app.py
```

Open → [http://127.0.0.1:5000](http://127.0.0.1:5000)

---

## ❓ Troubleshooting: Passenger Chatbot Not Responding

If the Passenger AI Assistant (chatbot) is not responding:

1. **Check Hugging Face API Token**
   - Make sure your `HF_API_TOKEN` is set correctly as a secret (Replit) or environment variable (local).
   - The token must be valid and have access to the required Hugging Face models.

2. **Verify Backend Connectivity**
   - Ensure the Flask backend (`python backend/app.py`) is running without errors.
   - The frontend must be able to reach the backend API endpoints.

3. **Inspect Browser Console**
   - Open browser developer tools (F12) and check for errors in the Console or Network tabs.

4. **Test API Directly**
   - Use a tool like `curl` or Postman to send a test request to the chatbot endpoint (e.g., `POST /api/chat`).
   - Example:
     ```bash
     curl -X POST http://127.0.0.1:5000/api/chat -H "Content-Type: application/json" -d '{"message": "Hello"}'
     ```

5. **Review Code for API URL**
   - In your frontend JS, confirm the chatbot API URL matches your backend (e.g., `/api/chat`).

6. **Check Model Loading**
   - On first run, the ML model may take time to load. Wait for backend logs to confirm readiness.

If issues persist, restart both backend and frontend, and re-check your API token.

---

## 🔭 The Future Vision

Project Aegis isn’t just a hackathon demo—it’s a blueprint for tomorrow’s railways:

- 🌍 **Multi-Agent Digital Twins** → optimize entire rail networks.
- 🌱 **Green Rail** → sync train schedules with renewable energy supply.
- ⚡ **Edge AI** → deploy TinyML models on trains for real-time safety.
- 📱 **Passenger Ecosystem** → personalized journey planning + crowd management.

---

## 👨‍💻 Team

- **[Your Name]** – Full Stack / ML – [GitHub/LinkedIn]
- **[Teammate 2]** – Role – [Link]
- **[Teammate 3]** – Role – [Link]

---

## 🏆 Why Project Aegis Wins

- **Impact:** Turns railway failures into managed, positive passenger experiences.
- **Innovation:** Combines predictive AI, digital twins, and conversational UX.
- **Scalability:** Blueprint for global railways—safer, greener, smarter.
- **Demo:** Seamless, story-driven, and visually compelling.

> With Project Aegis, railways don’t just respond to problems—  
> they prevent them, manage them, and turn them into better passenger experiences.

---

## 📸 Demo Screenshots

| Normal Operations | Failure Predicted | Automatic Action | Passenger Experience |
|-------------------|------------------|------------------|---------------------|
| ![Normal](screenshots/normal_operations.png) | ![Predicted](screenshots/failure_predicted.png) | ![Action](screenshots/automatic_action.png) | ![Passenger](screenshots/passenger_experience.png) |

---

**Ready to build the future of railways?**  
**Project Aegis: Proactive. Predictive. Passenger-first.**