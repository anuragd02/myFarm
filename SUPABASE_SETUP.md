# Supabase Integration Setup Guide

## Overview
This guide walks you through setting up Supabase for real-time sensor data visualization in the myFarm application.

## What's Been Done

1. **Dependencies Added**: Supabase JS client library (`supabase@1.226.4`)
2. **Environment Variables**: Set in `.env.local`
3. **Supabase Client**: Created at `lib/supabase.ts`
4. **Real-time Hook**: Created `hooks/use-sensor-readings.ts` for fetching and subscribing to sensor data
5. **UI Integration**: Updated `ParameterCards` component to display real-time data from Supabase

## Setup Steps

### Step 1: Create Supabase Tables

Your Supabase project is already configured with the credentials provided. Now you need to create the database tables:

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project: **hgbpafgjtvcooeeneumb**
3. Navigate to **SQL Editor**
4. Create a new query and run the SQL script from `supabase-schema.sql`

This creates:
- `sensor_data` table with columns: id, parameter_id, parameter_name, value, unit, status, timestamp, created_at, updated_at
- Indexes for performance
- Enables real-time subscriptions
- Inserts sample data

### Step 2: Enable Real-time Subscriptions

1. In Supabase Dashboard, go to **Replication** (or **Publishing**)
2. Find `sensor_data` table
3. Enable the **INSERT**, **UPDATE**, and **DELETE** operations

### Step 3: Set Row-Level Security (Optional but Recommended)

For a public read (which you need for this app), you can disable RLS or add a public policy:

1. Go to **Authentication** → **Policies**
2. For `sensor_data` table:
   - Create a policy for **SELECT** with **FOR: public**
   - Create policies for **INSERT**, **UPDATE** if needed for your IoT devices

### Step 4: Start the Development Server

```bash
pnpm dev
```

The app will now:
- Connect to your Supabase project
- Fetch initial sensor readings
- Subscribe to real-time updates
- Display live data in the Dashboard

## Real-time Features

The integration provides:

1. **Real-time Temperature**: Displayed with min/max thresholds (20-28°C)
2. **Real-time Humidity**: Displayed with min/max thresholds (50-70%)
3. **Real-time Rainfall**: Displayed with min/max thresholds (0-100mm)
4. **Status Indicators**: Shows warning/critical status based on thresholds
5. **Automatic Updates**: Dashboard updates instantly when new sensor data arrives

## Supported Parameters

The app is configured to display:
- `temperature` - Air temperature
- `humidity` - Air humidity
- `rainfall` - Rainfall data
- `ph` - pH level
- `tds` - TDS level
- `water-level` - Water level
- `water-temp` - Water temperature
- `growlight` - Grow light toggle
- `water-pump` - Water pump toggle

## Inserting Sensor Data

You can insert sensor data via:

### Option 1: Supabase Dashboard
1. Go to **Database** → `sensor_data` table
2. Click **Insert Row**
3. Fill in: parameter_id, parameter_name, value, unit, status

### Option 2: API Call from IoT Device

```javascript
const { data, error } = await supabase
  .from('sensor_data')
  .insert([
    {
      parameter_id: 'temperature',
      parameter_name: 'Temperature',
      value: 25.5,
      unit: '°C',
      status: 'normal'
    }
  ])
```

### Option 3: Batch Insert Multiple Readings

```javascript
const { data, error } = await supabase
  .from('sensor_data')
  .insert([
    { parameter_id: 'temperature', parameter_name: 'Temperature', value: 25.5, unit: '°C', status: 'normal' },
    { parameter_id: 'humidity', parameter_name: 'Humidity', value: 65.0, unit: '%', status: 'normal' },
    { parameter_id: 'rainfall', parameter_name: 'Rainfall', value: 5.2, unit: 'mm', status: 'normal' }
  ])
```

## Troubleshooting

### No data showing on Dashboard
1. Check `.env.local` has correct credentials
2. Verify `sensor_data` table exists and has data
3. Open browser DevTools to check console for errors
4. Ensure real-time subscriptions are enabled in Supabase

### Real-time updates not working
1. Check that subscriptions are enabled for `sensor_data` table in Supabase
2. Verify Row-Level Security allows SELECT access
3. Check browser console for WebSocket errors

### Connection timeout
1. Verify internet connection
2. Check Supabase project status in dashboard
3. Ensure API key is correct in `.env.local`

## Architecture

```
Dashboard (UI)
    ↓
ParameterCards Component
    ↓
useSensorDatas Hook
    ↓
Supabase Client (lib/supabase.ts)
    ↓
Supabase Real-time Subscriptions
    ↓
sensor_data Table
```

## Next Steps

1. Set up your IoT sensors to send data to Supabase
2. Configure Row-Level Security policies for production
3. Add data validation and error handling as needed
4. Set up alerts for critical sensor readings
5. Add historical data visualization

## Files Modified/Created

- ✅ `.env.local` - Environment variables
- ✅ `lib/supabase.ts` - Supabase client setup
- ✅ `hooks/use-sensor-readings.ts` - Real-time data hook
- ✅ `components/parameter-cards.tsx` - Updated UI component
- ✅ `package.json` - Added supabase dependency
- ✅ `supabase-schema.sql` - Database schema
