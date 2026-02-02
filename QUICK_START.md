# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Set Up Supabase Database (One-time)

1. Go to https://app.supabase.com and select your project
2. Open **SQL Editor**
3. Copy the entire contents of `supabase-schema.sql` from this folder
4. Paste and run it in the Supabase SQL Editor
5. Go to **Replication** and enable real-time for the `sensor_data` table

### Step 2: Start Development Server

```bash
pnpm dev
```

The app will start at `http://localhost:3000` (or next available port)

### Step 3: Insert Sample Data

Open a terminal and run:

```bash
# Copy the command below into your terminal (replace with your Supabase API key if needed)
curl -X POST https://hgbpafgjtvcooeeneumb.supabase.co/rest/v1/sensor_data \
  -H "apikey: sb_publishable_JqMXKpqUDeNDyrZZowRW3A_yF54Q4Qh" \
  -H "Content-Type: application/json" \
  -d '{
    "parameter_id": "temperature",
    "parameter_name": "Temperature",
    "value": 25.5,
    "unit": "°C",
    "status": "normal"
  }'
```

Or insert via Supabase Dashboard:
1. Go to your Supabase project
2. Click **Database** → `sensor_data` table
3. Click **Insert Row**
4. Fill in the fields with sample values

## 📊 View Real-time Data

1. Navigate to `/dashboard` in your app
2. You should see the sensor cards with:
   - **Temperature**: Current temperature reading
   - **Humidity**: Current humidity percentage
   - **Rainfall**: Current rainfall amount
   - Other parameters (pH, TDS, Water Level, etc.)

3. When you insert new data in Supabase, it updates instantly on the dashboard!

## 🔧 Insert Sensor Data from Code

```javascript
import { supabase } from '@/lib/supabase'

// Insert a single reading
await supabase.from('sensor_data').insert({
  parameter_id: 'temperature',
  parameter_name: 'Temperature',
  value: 26.3,
  unit: '°C',
  status: 'normal'
})

// Insert multiple readings
await supabase.from('sensor_data').insert([
  {
    parameter_id: 'temperature',
    parameter_name: 'Temperature',
    value: 26.3,
    unit: '°C',
    status: 'normal'
  },
  {
    parameter_id: 'humidity',
    parameter_name: 'Humidity',
    value: 68.0,
    unit: '%',
    status: 'normal'
  },
  {
    parameter_id: 'rainfall',
    parameter_name: 'Rainfall',
    value: 5.2,
    unit: 'mm',
    status: 'normal'
  }
])
```

## 📱 IoT Device Integration

To send sensor data from your IoT devices:

```python
# Python example
import requests
import json

SUPABASE_URL = "https://hgbpafgjtvcooeeneumb.supabase.co"
SUPABASE_KEY = "sb_publishable_JqMXKpqUDeNDyrZZowRW3A_yF54Q4Qh"

def send_sensor_reading(parameter_id, parameter_name, value, unit, status="normal"):
    url = f"{SUPABASE_URL}/rest/v1/sensor_data"
    headers = {
        "apikey": SUPABASE_KEY,
        "Content-Type": "application/json"
    }
    data = {
        "parameter_id": parameter_id,
        "parameter_name": parameter_name,
        "value": value,
        "unit": unit,
        "status": status
    }
    response = requests.post(url, json=data, headers=headers)
    return response.json()

# Example usage
send_sensor_reading("temperature", "Temperature", 25.5, "°C")
send_sensor_reading("humidity", "Humidity", 65.0, "%")
send_sensor_reading("rainfall", "Rainfall", 5.2, "mm")
```

## 🎯 Available Parameters

| Parameter | Min | Max | Unit |
|-----------|-----|-----|------|
| temperature | 20 | 28 | °C |
| humidity | 50 | 70 | % |
| rainfall | 0 | 100 | mm |
| ph | 6.0 | 7.5 | pH |
| tds | 700 | 1000 | ppm |
| water-level | 70 | 100 | % |
| water-temp | 18 | 26 | °C |

When values go outside the range, the status changes to "warning" or "critical"

## 🔐 Environment Variables

Your `.env.local` file contains:

```env
NEXT_PUBLIC_SUPABASE_URL=https://hgbpafgjtvcooeeneumb.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=sb_publishable_JqMXKpqUDeNDyrZZowRW3A_yF54Q4Qh
```

These are already set up and ready to use!

## 📋 Project Structure

```
myFarm/
├── app/
│   ├── dashboard/page.tsx        ← View real-time sensor data here
│   ├── layout.tsx
│   └── ...
├── components/
│   ├── parameter-cards.tsx       ← Updated to show Supabase data
│   └── ui/
├── hooks/
│   └── use-sensor-readings.ts    ← Real-time subscription hook
├── lib/
│   └── supabase.ts               ← Supabase client setup
├── .env.local                    ← Environment variables
├── supabase-schema.sql           ← Database schema
├── SUPABASE_SETUP.md             ← Detailed setup guide
└── INTEGRATION_COMPLETE.md       ← Full integration summary
```

## ⚡ Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production build
pnpm start

# Run linter
pnpm lint
```

## 🎉 You're All Set!

Your dashboard is now connected to Supabase and will display real-time sensor data for:
- ✅ Temperature
- ✅ Humidity  
- ✅ Rainfall
- ✅ Plus 5 more parameters

Start inserting data and watch it appear in real-time!

---

Need help? See:
- `SUPABASE_SETUP.md` - Detailed setup and troubleshooting
- `INTEGRATION_COMPLETE.md` - Full integration documentation
