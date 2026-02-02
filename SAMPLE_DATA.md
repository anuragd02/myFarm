# Sample Data & Examples

## Real-time Dashboard Display

When your app is running, the dashboard will show sensor cards like this:

### Example 1: Normal Temperature Reading
```
┌─────────────────┐
│ Temperature     │ 🌡️
│                 │
│      25.5       │
│      °C         │
│                 │
│ 20-28 Normal ●  │
└─────────────────┘
```

### Example 2: Warning Humidity (Too High)
```
┌─────────────────┐
│ Humidity        │ 💧
│                 │
│      72         │
│      %          │
│                 │
│ 50-70 Warning ⚠ │
└─────────────────┘
```

### Example 3: Critical Rainfall
```
┌─────────────────┐
│ Rainfall        │ 🌧️
│                 │
│      85         │
│      mm         │
│                 │
│ 0-100 Critical 🔴│
└─────────────────┘
```

## Sample API Responses

### Single Sensor Reading
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "parameter_id": "temperature",
  "parameter_name": "Temperature",
  "value": 25.5,
  "unit": "°C",
  "status": "normal",
  "timestamp": "2026-02-02T10:30:00Z",
  "created_at": "2026-02-02T10:30:00Z",
  "updated_at": "2026-02-02T10:30:00Z"
}
```

### Multiple Sensor Readings (Initial Fetch)
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440001",
    "parameter_id": "temperature",
    "parameter_name": "Temperature",
    "value": 25.5,
    "unit": "°C",
    "status": "normal",
    "created_at": "2026-02-02T10:30:00Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440002",
    "parameter_id": "humidity",
    "parameter_name": "Humidity",
    "value": 65.0,
    "unit": "%",
    "status": "normal",
    "created_at": "2026-02-02T10:30:00Z"
  },
  {
    "id": "550e8400-e29b-41d4-a716-446655440003",
    "parameter_id": "rainfall",
    "parameter_name": "Rainfall",
    "value": 5.2,
    "unit": "mm",
    "status": "normal",
    "created_at": "2026-02-02T10:30:00Z"
  }
]
```

## SQL Insert Examples

### Insert Single Temperature Reading
```sql
INSERT INTO sensor_data 
  (parameter_id, parameter_name, value, unit, status)
VALUES 
  ('temperature', 'Temperature', 25.5, '°C', 'normal');
```

### Insert Multiple Readings at Once
```sql
INSERT INTO sensor_data 
  (parameter_id, parameter_name, value, unit, status)
VALUES 
  ('temperature', 'Temperature', 25.5, '°C', 'normal'),
  ('humidity', 'Humidity', 65.0, '%', 'normal'),
  ('rainfall', 'Rainfall', 5.2, 'mm', 'normal'),
  ('ph', 'pH Level', 6.8, 'pH', 'normal'),
  ('tds', 'TDS Level', 850, 'ppm', 'normal'),
  ('water-level', 'Water Level', 85, '%', 'normal'),
  ('water-temp', 'Water Temp', 24.0, '°C', 'normal');
```

### Insert with WARNING Status
```sql
INSERT INTO sensor_data 
  (parameter_id, parameter_name, value, unit, status)
VALUES 
  ('humidity', 'Humidity', 72, '%', 'warning');
  -- Will show yellow indicator because 72 > 70 (max threshold)
```

### Insert with CRITICAL Status
```sql
INSERT INTO sensor_data 
  (parameter_id, parameter_name, value, unit, status)
VALUES 
  ('temperature', 'Temperature', 30.0, '°C', 'critical');
  -- Will show red indicator because 30 > 28 (max threshold)
```

## JavaScript/TypeScript Examples

### Using Supabase Client Directly
```typescript
import { supabase } from '@/lib/supabase'

// Insert a single reading
const { data, error } = await supabase
  .from('sensor_data')
  .insert({
    parameter_id: 'temperature',
    parameter_name: 'Temperature',
    value: 25.5,
    unit: '°C',
    status: 'normal'
  })

// Insert multiple readings
const { data, error } = await supabase
  .from('sensor_data')
  .insert([
    {
      parameter_id: 'temperature',
      parameter_name: 'Temperature',
      value: 25.5,
      unit: '°C',
      status: 'normal'
    },
    {
      parameter_id: 'humidity',
      parameter_name: 'Humidity',
      value: 65.0,
      unit: '%',
      status: 'normal'
    }
  ])

// Query readings
const { data, error } = await supabase
  .from('sensor_data')
  .select('*')
  .order('created_at', { ascending: false })
  .limit(10)
```

### In a React Component
```typescript
'use client'

import { useSensorDatas } from '@/hooks/use-sensor-readings'

export function MyComponent() {
  const { readings, loading, error } = useSensorDatas()

  if (loading) return <div>Loading sensor data...</div>
  if (error) return <div>Error: {error}</div>

  const temperature = readings['temperature']
  const humidity = readings['humidity']
  const rainfall = readings['rainfall']

  return (
    <div>
      <h1>Current Conditions</h1>
      {temperature && <p>Temperature: {temperature.value}°C</p>}
      {humidity && <p>Humidity: {humidity.value}%</p>}
      {rainfall && <p>Rainfall: {rainfall.value}mm</p>}
    </div>
  )
}
```

## Real-time Event Examples

### Insert Event (Received via WebSocket)
```json
{
  "type": "INSERT",
  "table": "sensor_data",
  "schema": "public",
  "record": {
    "id": "550e8400-e29b-41d4-a716-446655440004",
    "parameter_id": "temperature",
    "parameter_name": "Temperature",
    "value": 26.0,
    "unit": "°C",
    "status": "normal",
    "timestamp": "2026-02-02T10:35:00Z",
    "created_at": "2026-02-02T10:35:00Z",
    "updated_at": "2026-02-02T10:35:00Z"
  },
  "old_record": null
}
```

### Update Event (Received via WebSocket)
```json
{
  "type": "UPDATE",
  "table": "sensor_data",
  "schema": "public",
  "record": {
    "id": "550e8400-e29b-41d4-a716-446655440004",
    "parameter_id": "temperature",
    "parameter_name": "Temperature",
    "value": 26.5,
    "unit": "°C",
    "status": "normal",
    "timestamp": "2026-02-02T10:35:00Z",
    "created_at": "2026-02-02T10:35:00Z",
    "updated_at": "2026-02-02T10:40:00Z"
  },
  "old_record": {
    "value": 26.0,
    "updated_at": "2026-02-02T10:35:00Z"
  }
}
```

## Status Indicator Examples

### Normal Status (Green) ✅
```
Value: 25.5°C (within 20-28 range)
Status: normal
Color: Green
Icon: ●
```

### Warning Status (Yellow) ⚠️
```
Value: 72% humidity (above 70 max)
Status: warning
Color: Yellow
Icon: ⚠
```

### Critical Status (Red) 🔴
```
Value: 30°C (above 28 max)
Status: critical
Color: Red
Icon: 🔴
```

## Test Data Sets

### Ideal Growing Conditions
```json
[
  { "parameter_id": "temperature", "value": 25.0, "unit": "°C", "status": "normal" },
  { "parameter_id": "humidity", "value": 65.0, "unit": "%", "status": "normal" },
  { "parameter_id": "rainfall", "value": 20.0, "unit": "mm", "status": "normal" },
  { "parameter_id": "ph", "value": 6.8, "unit": "pH", "status": "normal" },
  { "parameter_id": "tds", "value": 850, "unit": "ppm", "status": "normal" }
]
```

### Alert Scenario - Too Hot
```json
[
  { "parameter_id": "temperature", "value": 32.0, "unit": "°C", "status": "critical" },
  { "parameter_id": "humidity", "value": 45.0, "unit": "%", "status": "warning" },
  { "parameter_id": "water-temp", "value": 28.0, "unit": "°C", "status": "critical" }
]
```

### Alert Scenario - Heavy Rain
```json
[
  { "parameter_id": "rainfall", "value": 95.0, "unit": "mm", "status": "critical" },
  { "parameter_id": "humidity", "value": 85.0, "unit": "%", "status": "critical" },
  { "parameter_id": "water-level", "value": 100, "unit": "%", "status": "warning" }
]
```

## Python IoT Device Example

```python
import requests
import json
import time
from datetime import datetime

SUPABASE_URL = "https://hgbpafgjtvcooeeneumb.supabase.co"
SUPABASE_KEY = "sb_publishable_JqMXKpqUDeNDyrZZowRW3A_yF54Q4Qh"

class SensorDataSender:
    def __init__(self):
        self.headers = {
            "apikey": SUPABASE_KEY,
            "Content-Type": "application/json"
        }
        self.url = f"{SUPABASE_URL}/rest/v1/sensor_data"
    
    def determine_status(self, value, param_id):
        """Determine status based on thresholds"""
        thresholds = {
            'temperature': (20, 28),
            'humidity': (50, 70),
            'rainfall': (0, 100),
            'ph': (6.0, 7.5),
            'tds': (700, 1000),
            'water-temp': (18, 26),
            'water-level': (70, 100)
        }
        
        if param_id not in thresholds:
            return 'normal'
        
        min_val, max_val = thresholds[param_id]
        if value < min_val:
            return 'warning'
        elif value > max_val:
            return 'critical'
        return 'normal'
    
    def send_reading(self, parameter_id, parameter_name, value, unit):
        """Send a single sensor reading"""
        status = self.determine_status(value, parameter_id)
        
        data = {
            "parameter_id": parameter_id,
            "parameter_name": parameter_name,
            "value": value,
            "unit": unit,
            "status": status
        }
        
        response = requests.post(self.url, json=data, headers=self.headers)
        return response.status_code == 201
    
    def send_batch(self, readings):
        """Send multiple readings at once"""
        data = []
        for reading in readings:
            status = self.determine_status(reading['value'], reading['parameter_id'])
            data.append({
                **reading,
                "status": status
            })
        
        response = requests.post(self.url, json=data, headers=self.headers)
        return response.status_code == 201

# Usage Example
sender = SensorDataSender()

# Single reading
sender.send_reading('temperature', 'Temperature', 25.5, '°C')

# Multiple readings
readings = [
    {"parameter_id": "temperature", "parameter_name": "Temperature", "value": 25.5, "unit": "°C"},
    {"parameter_id": "humidity", "parameter_name": "Humidity", "value": 65.0, "unit": "%"},
    {"parameter_id": "rainfall", "parameter_name": "Rainfall", "value": 5.2, "unit": "mm"}
]
sender.send_batch(readings)
```

---

This sample data can be used to:
1. ✅ Test the dashboard during development
2. ✅ Verify real-time updates are working
3. ✅ Check status indicators display correctly
4. ✅ Demo the app to stakeholders
5. ✅ Integrate with actual sensor devices
