# Daily Expense Tracker

A simple and intuitive React-based web application for tracking your daily expenses. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✅ **Add Expenses**: Record expenses with date, amount, and description
- ✅ **View All Expenses**: Display all expenses in a clean, organized list
- ✅ **Calculate Total**: Automatically calculate and display total expenses
- ✅ **Delete Expenses**: Remove individual expenses with a single click
- ✅ **Persistent Storage**: All data is saved locally in your browser
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices
- ✅ **Form Validation**: Ensures all required fields are filled correctly

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Install dependencies:
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

4. Run the development server:
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Adding an Expense

1. Fill in the expense form with:
   - **Date**: Select the date of the expense
   - **Amount**: Enter the expense amount (numbers only)
   - **Description**: Add a brief description of the expense

2. Click the "Add Expense" button to save

### Managing Expenses

- **View Expenses**: All expenses are displayed in chronological order (newest first)
- **Delete Expense**: Click the "Delete" button next to any expense to remove it
- **View Total**: The total amount is automatically calculated and displayed at the bottom

### Data Persistence

- All expenses are automatically saved to your browser's local storage
- Your data will persist between browser sessions
- Data is stored locally and never sent to external servers

## Technical Details

### Component Structure

\`\`\`
src/
├── app/
│   ├── page.tsx          # Main App component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
└── components/
    ├── expense-form.tsx  # Form for adding expenses
    ├── expense-list.tsx  # List container component
    ├── expense-item.tsx  # Individual expense item
    └── total.tsx         # Total amount display
\`\`\`

### Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React Hooks**: useState and useEffect for state management
- **Local Storage API**: Browser storage for data persistence

### Data Structure

Each expense is stored as an object with the following structure:

\`\`\`typescript
interface Expense {
  id: string;        // Unique identifier (timestamp)
  date: string;      // Date in YYYY-MM-DD format
  amount: number;    // Expense amount
  description: string; // Expense description
}
\`\`\`

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

This is a simple personal expense tracker. Feel free to fork and modify according to your needs.

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions, please check that:
1. All required fields are filled when adding an expense
2. JavaScript is enabled in your browser
3. Local storage is not disabled in your browser settings

---

**Note**: This application stores data locally in your browser. Your expense data is private and never transmitted to external servers.
