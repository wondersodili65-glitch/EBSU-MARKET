# EBSU Market

This repository contains a full-stack e-commerce web application for Ebonyi State University students.

## Structure

- `client/` : React frontend
- `server/` : Node.js/Express backend

## Setup Instructions

### Prerequisites
- Node.js and npm installed
- MongoDB or Firebase project for database

### Frontend
1. `cd client`
2. `npm install`
3. `npm start`

### Backend
1. `cd server`
2. `npm install`
3. Add `.env` file with MongoDB connection and JWT secret
4. `npm run dev` (requires nodemon)

## Features
- Buyer/seller registration and login
- Product listings with images, prices, categories
- Cart and order flow
- Real-time chat via Firebase or WebSocket
- Admin dashboard for monitoring

## Development
Continue customizing components, routes, and models to meet requirements.
