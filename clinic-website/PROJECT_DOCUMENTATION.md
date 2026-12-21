# Dr Jog's Healthcare Website
## Project Documentation

**Project type:** Responsive healthcare clinic website with appointment request system  
**Project name:** Dr Jog's Healthcare  
**Technology:** React, Vite, Express, PostgreSQL, and Nodemailer

## 1. Project overview

Dr Jog's Healthcare is a website that introduces a clinic and its healthcare services, presents information about its doctors, and lets visitors request an appointment online. The interface is built as a React single-page application. A separate Express API validates appointment details, stores valid requests in PostgreSQL, and can email the clinic when SMTP settings are configured.

An appointment submitted through the site is a request with a **pending** status. The clinic team must contact the patient to confirm it; the website does not automatically confirm a booking.

## 2. Project objectives

- Provide visitors with clear clinic, doctor, and service information.
- Make appointment requests accessible through a dedicated form.
- Collect the information needed for the clinic to follow up.
- Validate requests in both the browser and the server.
- Store appointment requests for later clinic review.
- Present a confirmation screen after a request is saved.
- Support responsive layouts for smaller screens.

## 3. Main website features

### Home page
The home page combines the navigation bar, hero section, trust highlights, clinic introduction, doctor preview, service preview, contact preview, and footer. The hero includes buttons to open the booking form or the full services page.

### Services page
The services page displays healthcare service cards and provides links to start an appointment request.

### Appointment request form
The form collects the patient's name, optional accompanying person's name, phone number, address, preferred date, and preferred time. Required fields are marked. The phone input accepts ten digits, and the date picker prevents selecting a past date according to the clinic timezone (Asia/Kolkata by default). The submit button shows a loading state and displays an error if the server cannot accept the request.

### Thank-you page
After a successful submission, the website displays a confirmation message and, when available, the appointment reference and preferred date and time. Users can return home or start another request.

### Responsive styling
CSS is organized alongside the React components and pages. Shared and responsive styles are in `src/index.css`, `src/App.css`, and `src/responsive.css`; individual sections also have their own stylesheets.

## 4. Technical architecture

### Front end
- **React 19** builds reusable interface components.
- **React Router** provides routes for `/`, `/services`, `/book-appointment`, and `/thank-you`.
- **Vite** serves the application during development and produces the front-end production build.
- The booking form sends JSON to `POST /api/appointments` and handles success and error responses.

### Back end
- **Express 5** provides the JSON API on port 5000 by default.
- `server/validation.js` trims and validates submitted values, including name and address limits, ten-digit phone format, real and non-past dates, and 24-hour time format.
- `server/db.js` creates a PostgreSQL connection pool using `DATABASE_URL`.
- `server/schema.sql` defines the appointments table, allowed statuses, creation timestamp, and a recent-appointments index.
- `server/migrate.js` applies the SQL schema.
- `server/email.js` sends an appointment notification with Nodemailer when SMTP and doctor email settings are present. Email failure is logged but does not undo a successfully saved request.
- `GET /api/health` checks database connectivity.

### Request flow
1. A visitor submits the appointment form.
2. The browser sends the form values to the appointment API.
3. The API validates the values and returns a clear error for invalid input.
4. Valid requests are inserted into PostgreSQL with the default `pending` status.
5. If configured, the server sends an email notification to the clinic.
6. The browser navigates to the thank-you page and shows the returned reference.

## 5. Project structure

```text
clinic-website/
├── public/                 Static images and other public assets
├── server/
│   ├── db.js               PostgreSQL connection pool
│   ├── email.js            Appointment email notification
│   ├── index.js            Express API and request handling
│   ├── migrate.js          Database schema runner
│   ├── schema.sql          Appointment table definition
│   └── validation.js       Server-side request validation
├── src/
│   ├── components/         Reusable home page sections
│   ├── pages/              Services, booking, and thank-you pages
│   ├── App.jsx             Application routes and home page composition
│   └── main.jsx            React application entry point
├── .env.example            Environment variable template
├── package.json            Dependencies and project scripts
└── vite.config.js          Vite configuration
```

## 6. Installation and running

Requirements: Node.js, npm, and a PostgreSQL database.

1. Open a terminal in the `clinic-website` folder and install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set `DATABASE_URL` to the PostgreSQL connection string. SMTP values and the clinic recipient email are needed for appointment email notifications. Keep real credentials private.

3. Apply the database schema:

   ```bash
   npm run db:migrate
   ```

4. Start the API in one terminal:

   ```bash
   npm run server
   ```

5. Start the Vite development server in another terminal:

   ```bash
   npm run dev
   ```

The project also defines `npm run build` to create a production front-end build, `npm run preview` to preview that build, and `npm run lint` to run Oxlint.

## 7. Configuration

The server reads configuration from `.env` when present. The database connection is required. Email delivery is optional and requires SMTP host, user, password, and doctor recipient email settings. The clinic timezone can be changed with `CLINIC_TIMEZONE`; its default is `Asia/Kolkata`. The server port can be changed with `PORT`; its default is `5000`.

## 8. Conclusion

This project brings together a clinic information website and an appointment request workflow. It uses reusable React components for the visitor experience and a small Express and PostgreSQL backend for validating and recording requests. Its structure keeps the website pages, visual styles, API routes, database schema, and email notification logic in separate files, making the project easier to maintain and extend.
