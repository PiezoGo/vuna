# Vuna - B2B Agricultural Marketplace

Vuna is a mobile-first, full-stack B2B marketplace designed to connect farmers and buyers in Kenya. Built using **Django REST Framework (Backend)** and **React + Vite + Tailwind CSS (Frontend)**, it supports real-time reciprocal chat, transaction logging, price/earnings calculators, and delivery confirmation flows.

---

## Project Directory Structure

```text
vuna/
├── backend/            # Django API Application
│   ├── api/            # App containing models, serializers, and views
│   ├── backend/        # Project settings and URL configurations
│   ├── test_integration.py  # Programmatic end-to-end test suite
│   └── manage.py
├── frontend/           # React + Vite Client Application
│   ├── src/            # Components, pages, assets, and styling
│   ├── tailwind.config.js
│   └── package.json
└── venv/               # Python Virtual Environment
```

---

## Prerequisites

Ensure you have the following installed on your local machine:
- **Python 3.10+**
- **Node.js 18+** & **npm**

---

## Installation & Setup

### 1. Backend Setup

1. Navigate to the project root directory:
   ```bash
   cd /home/piento/Desktop/vuna
   ```

2. Activate the virtual environment:
   - **Linux/macOS**:
     ```bash
     source venv/bin/activate
     ```
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```

3. Run database migrations:
   ```bash
   python backend/manage.py migrate
   ```

4. Create a superuser (for backend Django Admin access):
   ```bash
   python backend/manage.py createsuperuser
   ```

5. Start the backend development server:
   ```bash
   python backend/manage.py runserver 0.0.0.0:8000
   ```
   *The API will be available at [http://localhost:8000/api/](http://localhost:8000/api/)*

---

### 2. Frontend Setup

1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```

2. Install the frontend dependencies (if not already done):
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev -- --host 0.0.0.0
   ```
   *The client application will be available at [http://localhost:5173](http://localhost:5173)*

---

## Running Automated Integration Tests

A comprehensive integration test suite is available to verify the end-to-end flow programmatically (registration, product listing, order placement, 5-second polling chat thread aggregation, status updates, and earnings tracking).

1. Ensure the Django server is running.
2. In an active terminal with the python `venv` activated, run:
   ```bash
   python backend/test_integration.py
   ```

---

## Key Features & User Roles

- **Farmer Dashboard**:
  - Create, view, edit, and delete commodity listings (Tubers, Fruits, Vegetables, etc.) with custom weights, units, and delivery estimates.
  - Active chat thread inbox to reply to buyer inquiries.
  - Earnings estimator tool.
  - Order status updates (e.g. marking as `delivered`).

- **Buyer Dashboard**:
  - Live search and filter feed for available crops in Kenya.
  - Instant purchase checkout modal.
  - Bidirectional communication window with auto-polling.
  - **Delivery Confirmation Popup**: On login or page refresh, if there are pending deliveries, a popup prompts the buyer to either complete the order (archiving the listing) or flag it as disputed.
