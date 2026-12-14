# RecallCheck

A React Native (Expo) app that looks up vehicle safety recalls and crash-test ratings by year, make and model. All data comes live from the NHTSA API using Axios. Nothing is stored locally.

## Project Overview

- Search for a vehicle by model year, make and model (makes and models load from the API)
- Browse every recall for that vehicle in a list
- Tap a recall to see the summary, consequence and remedy
- View NHTSA 5-star safety ratings, a vehicle picture (when NHTSA has one) and recall/complaint counts
- About tab with how to use the app and the data source

## Setup

1. Install [Node.js](https://nodejs.org) and the Expo Go app on your phone
2. Clone the repo:
   ```
   git clone https://github.com/DustinLambert05/RecallCheck.git
   cd RecallCheck
   ```
3. Install packages:
   ```
   npm install
   ```
4. Start the app:
   ```
   npx expo start
   ```
5. Scan the QR code with Expo Go

## API Used

NHTSA (National Highway Traffic Safety Administration) API at `https://api.nhtsa.gov`. Free, no API key needed.

- `/products/vehicle/makes` and `/products/vehicle/models` for the search pickers
- `/recalls/recallsByVehicle` for recalls
- `/SafetyRatings` for crash test star ratings

## Project Structure

```
App.js                     bottom tabs + stack navigation
src/api/nhtsa.js           axios instance and API paths
src/hooks/useApiData.js    custom hook (useReducer + useEffect) for API calls
src/components/            Header, VehiclePicker, RecallCard, StarRating, LoadingSpinner, ErrorMessage
src/screens/               Search, RecallList, RecallDetail, SafetyRatings, About
```

## Team Contributions

| Member | Contribution |
| --- | --- |
| Dustin Lambert | All design, development and documentation (100%) |

## Screenshots / Screen Flow

Wireframes are in the `wireframes/` folder.

![Screen flow](wireframes/0_screen_flow.png)
