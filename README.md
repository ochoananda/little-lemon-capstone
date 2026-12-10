# Little Lemon Restaurant

Meta Front-End Developer Professional Certificate — Capstone Project

## Project Overview

Little Lemon is a responsive restaurant web application built with React. The application provides a Mediterranean restaurant experience and allows customers to reserve a table through an interactive, validated, two-step booking process.

## Features

- Responsive desktop and mobile layouts
- Restaurant homepage with menu specials and testimonials
- Two-step table reservation process
- Dynamic date-based reservation availability
- Indoor and outdoor seating preferences
- Customer contact information
- Optional special requests
- Reservation review and summary
- Personalized booking confirmation
- HTML5 and React form validation
- API error handling and retry functionality
- Accessible form controls and keyboard navigation

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- React Router
- React Hooks
- Jest
- React Testing Library
- Figma
- Git and GitHub

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/ochoananda/little-lemon-capstone.git
cd little-lemon-capstone
```

### Install dependencies

```bash
npm install
```

### Start the application

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Application Routes

| Route         | Description                       |
| ------------- | --------------------------------- |
| /             | Restaurant homepage               |
| /reservations | Two-step reservation form         |
| /confirmed    | Personalized booking confirmation |

## Reservation Workflow

1. Select a reservation date.
2. Choose an available time.
3. Enter the number of guests.
4. Select an occasion and seating preference.
5. Continue to the contact information step.
6. Enter customer details and optional special requests.
7. Review reservation information.
8. Submit the reservation.
9. View the personalized confirmation page.

## Form Validation

The application implements HTML5 and React-based validation.

Validation includes:

- Required reservation fields
- Prevention of past reservation dates
- Available reservation time verification
- Guest limits between 1 and 10
- Required customer name
- Email address validation
- Phone number validation
- Special request character limits
- Disabled submission buttons for invalid information
- Accessible inline error messages

## Automated Testing

The application contains 42 passing automated tests across four test suites.

| Test Suite                 | Tests |
| -------------------------- | ----: |
| App.test.js                |     1 |
| Main.test.js               |     2 |
| BookingForm.test.js        |    34 |
| BookingIntegration.test.js |     5 |
| Total                      |    42 |

Tests cover component rendering, API availability, HTML5 validation, React validation, reservation navigation, form submission, API failures, retry functionality and confirmation page access.

### Run tests

```bash
npm test -- --watchAll=false
```

## Accessibility

Accessibility features include:

- Semantic HTML elements
- Associated form labels and input IDs
- ARIA labels and error descriptions
- Accessible error messages
- Keyboard focus indicators
- Skip navigation link
- Reduced motion support
- Accessible seating selection controls
- Focus management between reservation steps

## Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npx serve -s build -l 3001
```

Open http://localhost:3001 in your browser.

## Project Structure

```text
little-lemon-capstone/
├── public/
│   ├── assets/
│   ├── api.js
│   └── index.html
├── src/
│   ├── App.js
│   ├── App.css
│   ├── Main.js
│   ├── Homepage.js
│   ├── Header.js
│   ├── Nav.js
│   ├── Footer.js
│   ├── BookingPage.js
│   ├── BookingForm.js
│   ├── ConfirmedBooking.js
│   ├── bookingUtils.js
│   ├── BookingForm.test.js
│   ├── BookingIntegration.test.js
│   ├── Main.test.js
│   └── App.test.js
├── package.json
└── README.md
```

## Known Limitations

This application uses the simulated booking API provided by Coursera. Reservations are not stored in a permanent database, and confirmation emails are not sent.

Reservation information is maintained temporarily in React state and is cleared when the page is refreshed.

Homepage image optimization is a potential future performance improvement.

Online ordering and account authentication are outside the current project scope.

## Author

Fernanda Ochoa

Meta Front-End Developer Professional Certificate

## Acknowledgments

Developed as part of the Meta Front-End Developer Capstone course on Coursera.
