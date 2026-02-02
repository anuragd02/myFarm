# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         myFarm Dashboard                         │
│                         (Next.js 15.2)                           │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ├─ /dashboard
                     │  └─ ParameterCards Component
                     │     └─ Shows: Temperature, Humidity, Rainfall
                     │
                     ├─ /settings
                     ├─ /history
                     ├─ /growth
                     ├─ /diagnose
                     └─ /parameter/[id]

┌─────────────────────────────────────────────────────────────────┐
│              Real-time Data Hook                                 │
│         (hooks/use-sensor-readings.ts)                          │
│                                                                  │
│  • Fetches initial sensor data                                  │
│  • Subscribes to real-time updates                              │
│  • Manages loading and error states                             │
│  • Returns readings by parameter_id                             │
└────────────────────┬────────────────────────────────────────────┘
                     │
         ┌───────────┴───────────┐
         │                       │
         ▼                       ▼
   (Initial Fetch)         (Real-time Sub)
   .select() → GET         .on() → WebSocket
                           
┌─────────────────────────────────────────────────────────────────┐
│          Supabase Client                                         │
│       (lib/supabase.ts)                                          │
│                                                                  │
│  • Project URL                                                   │
│  • API Key (Publishable)                                        │
│  • TypeScript Types                                              │
│  • Error Handling                                                │
└────────────────────┬────────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────────┐
│              Supabase Backend                                    │
│   hgbpafgjtvcooeeneumb.supabase.co                              │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │         sensor_data Table                           │   │
│  │                                                         │   │
│  │  Columns:                                              │   │
│  │  • id (UUID)                                           │   │
│  │  • parameter_id (string)                               │   │
│  │  • parameter_name (string)                             │   │
│  │  • value (number)                                      │   │
│  │  • unit (string)                                       │   │
│  │  • status (normal|warning|critical)                    │   │
│  │  • timestamp (timestamptz)                             │   │
│  │  • created_at (timestamptz)                            │   │
│  │  • updated_at (timestamptz)                            │   │
│  │                                                         │   │
│  │  Indexes:                                              │   │
│  │  • parameter_id                                        │   │
│  │  • created_at DESC                                     │   │
│  │  • (parameter_id, created_at DESC)                     │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ✓ Real-time subscriptions enabled                             │
│  ✓ Row-level security configured                               │
└────────────────────┬────────────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
    Sensors       Mobile        APIs
    (IoT)         Apps
```

## Data Flow Diagram

```
┌──────────────────┐
│  IoT Sensors     │
│  • Temperature   │
│  • Humidity      │
│  • Rainfall      │
└────────┬─────────┘
         │
         │ HTTP POST
         │
         ▼
┌──────────────────────────────────┐
│  Supabase REST API               │
│  /rest/v1/sensor_data        │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  sensor_data Table           │
│  (PostgreSQL)                    │
└────────┬─────────────────────────┘
         │
         ├─ Trigger: Real-time Events
         │
         ▼
┌──────────────────────────────────┐
│  Supabase Real-time (WebSocket)  │
│  Broadcast Channel               │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  Browser WebSocket Connection    │
│  (use-sensor-readings hook)      │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  React State Update              │
│  (readings, setReadings)         │
└────────┬─────────────────────────┘
         │
         ▼
┌──────────────────────────────────┐
│  ParameterCards Component Render │
│  ✓ Shows live Temperature        │
│  ✓ Shows live Humidity           │
│  ✓ Shows live Rainfall           │
└──────────────────────────────────┘
```

## Component Dependency Tree

```
app/dashboard/page.tsx
│
└─ DashboardHeader
│
├─ ParameterCards
│  │
│  ├─ useRouter (next/navigation)
│  ├─ useSensorDatas (custom hook)
│  │  │
│  │  ├─ useEffect
│  │  ├─ useState
│  │  └─ supabase client
│  │     ├─ .from('sensor_data')
│  │     ├─ .select()
│  │     └─ .on() → subscribe
│  │
│  └─ UI Components
│     ├─ motion.div (framer-motion)
│     ├─ Card
│     ├─ CardContent
│     ├─ Switch
│     ├─ Icons (lucide-react)
│     │  ├─ Thermometer
│     │  ├─ Droplet
│     │  ├─ CloudRain
│     │  └─ More...
│     └─ Animations (motion)
│
└─ BottomNavigation
```

## Technology Stack

```
Frontend:
├─ React 19
├─ Next.js 15.2
├─ TypeScript 5.9
├─ Tailwind CSS
├─ Framer Motion (Animations)
├─ Radix UI (Components)
└─ Lucide React (Icons)

Real-time:
├─ Supabase JS Client 2.93
├─ PostgreSQL (Backend)
└─ WebSocket (Real-time)

Development:
├─ PNPM (Package Manager)
├─ ESLint
└─ Tailwind CSS
```

## Feature Matrix

| Feature | Status | Implementation |
|---------|--------|-----------------|
| Temperature Real-time | ✅ | Supabase subscription |
| Humidity Real-time | ✅ | Supabase subscription |
| Rainfall Real-time | ✅ | Supabase subscription |
| Status Indicator | ✅ | Normal/Warning/Critical |
| Loading State | ✅ | Skeleton cards |
| Error Handling | ✅ | Error message display |
| Responsive Design | ✅ | Mobile-first CSS |
| Dark Mode Support | ✅ | Next-themes |
| Type Safety | ✅ | Full TypeScript |
| Dashboard View | ✅ | Live parameter cards |

## File Structure

```
c:\Users\admin\Projects\myFarm\
│
├─ .env.local                          ← Supabase credentials
│
├─ lib/
│  └─ supabase.ts                      ← Supabase client
│
├─ hooks/
│  └─ use-sensor-readings.ts           ← Real-time hook
│
├─ components/
│  ├─ parameter-cards.tsx              ← Updated for Supabase
│  ├─ dashboard-header.tsx
│  ├─ bottom-navigation.tsx
│  └─ ui/                              ← Radix UI components
│
├─ app/
│  ├─ dashboard/
│  │  └─ page.tsx
│  ├─ layout.tsx
│  └─ page.tsx
│
├─ package.json                        ← Dependencies
├─ pnpm-lock.yaml                      ← Lock file
│
├─ supabase-schema.sql                 ← Database schema
├─ SUPABASE_SETUP.md                   ← Setup guide
├─ INTEGRATION_COMPLETE.md             ← Full documentation
└─ QUICK_START.md                      ← Quick start guide
```

## Environment Variables

```
.env.local (Automatic at runtime)
│
├─ NEXT_PUBLIC_SUPABASE_URL
│  └─ https://hgbpafgjtvcooeeneumb.supabase.co
│
└─ NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY
   └─ sb_publishable_JqMXKpqUDeNDyrZZowRW3A_yF54Q4Qh
```

## Real-time Subscription Flow

```
1. Component Mount
   ↓
2. useEffect Triggers
   ↓
3. Initial Fetch
   └─ .select() on sensor_data
      └─ Returns latest readings
   ↓
4. Subscribe to Changes
   └─ .on('*') listener activated
      ├─ INSERT events
      ├─ UPDATE events
      └─ DELETE events
   ↓
5. WebSocket Connection Active
   ├─ Listening for changes
   ├─ Updates state on change
   └─ Component re-renders
   ↓
6. Component Cleanup
   └─ Unsubscribe from changes
      └─ Close WebSocket
```
