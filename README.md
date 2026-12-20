
# Loan EMI Calculator

A responsive Loan EMI Calculator built using React and Vite to calculate monthly EMIs, total interest payable, and total loan repayment.

## Features

- Calculate monthly loan EMI.
- Calculate total interest payable.
- Calculate total payment (principal + interest).
- Input validation for loan amount, interest rate, and tenure.
- Handles zero-interest loans.
- INR currency formatting.
- Responsive user interface.
- Reset functionality.

## Technologies Used

- React
- JavaScript
- Vite
- CSS

## EMI Formula

EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:
- P = Principal loan amount
- R = Monthly interest rate (annual rate / 12 / 100)
- N = Loan tenure in months

For zero-interest loans:

EMI = P / N

## Installation and Setup

1. Clone the repository:

   git clone https://github.com/DishaJain24/loan-emi-calculator.git

2. Navigate to the project directory:

   cd loan-emi-calculator

3. Install dependencies:

   npm install

4. Start the development server:

   npm run dev

5. Open the local URL displayed in the terminal.

## Production Build

To create a production build:

npm run build

## Author

Disha Jain
