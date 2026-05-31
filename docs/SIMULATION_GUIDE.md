# 📊 Virtual Simulation Guide

This guide explains how to simulate a real personal finance tracker with sample data.

## Step 1: Create Sample User

1. Open the app at `http://localhost:5173`
2. Click "Sign up" to register
3. Use these details:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123

## Step 2: Add Income Entries

Navigate to "Add Transaction" and add these income entries:

| Date | Category | Amount | Description |
|------|----------|--------|-------------|
| 2024-01-01 | Salary | 50000 | Monthly salary |
| 2024-01-15 | Freelance | 15000 | Web design project |
| 2024-01-20 | Investment | 5000 | Stock dividends |

## Step 3: Add Expense Entries

Add these expense entries:

| Date | Category | Amount | Description |
|------|----------|--------|-------------|
| 2024-01-02 | Rent | 12000 | Monthly rent |
| 2024-01-03 | Food | 2500 | Grocery shopping |
| 2024-01-05 | Bills | 1500 | Electricity bill |
| 2024-01-07 | Travel | 800 | Metro pass |
| 2024-01-10 | Shopping | 3000 | New clothes |
| 2024-01-12 | Food | 1800 | Restaurant dinner |
| 2024-01-15 | Education | 2000 | Online course |
| 2024-01-18 | Healthcare | 1200 | Doctor visit |
| 2024-01-20 | Entertainment | 1500 | Movie & games |
| 2024-01-22 | Food | 2200 | Weekly groceries |
| 2024-01-25 | Bills | 800 | Internet bill |

## Step 4: Set Monthly Budgets

Navigate to "Budget" and set these limits:

| Category | Monthly Limit |
|----------|---------------|
| Food | 5000 |
| Rent | 12000 |
| Travel | 2000 |
| Shopping | 4000 |
| Bills | 3000 |
| Education | 3000 |
| Healthcare | 2000 |
| Entertainment | 2000 |

## Step 5: View Dashboard Analytics

After adding all data, navigate to Dashboard to see:

### Summary Cards
- **Total Balance**: ₹69,500 (Income) - ₹29,300 (Expenses) = ₹40,200
- **Total Income**: ₹70,000
- **Total Expenses**: ₹29,300
- **This Month**: ₹40,200

### Category-wise Spending (Pie Chart)
- Food: ₹6,500 (22.2%)
- Rent: ₹12,000 (41.0%)
- Shopping: ₹3,000 (10.2%)
- Bills: ₹2,300 (7.8%)
- Entertainment: ₹1,500 (5.1%)
- Education: ₹2,000 (6.8%)
- Healthcare: ₹1,200 (4.1%)
- Travel: ₹800 (2.7%)

### Monthly Spending Trend (Bar Chart)
Shows income vs expenses for each month

### Budget Alerts
- ⚠️ Food: ₹6,500 / ₹5,000 (130% - OVER BUDGET!)

## Screenshots to Capture

1. **Registration Page** - Sign up form
2. **Login Page** - Sign in form
3. **Dashboard** - Summary cards and charts
4. **Add Transaction** - Form with categories
5. **Transaction List** - Table with all entries
6. **Category Chart** - Pie chart visualization
7. **Monthly Chart** - Bar chart visualization
8. **Budget Page** - Budget progress bars
9. **Budget Alert** - Warning notification
10. **MongoDB Compass** - Database collections
11. **API Testing** - Postman/API response
12. **GitHub Repository** - Code and README

## Expected Outputs

| Page | What to Show |
|------|--------------|
| Dashboard | Balance, income, expenses, charts |
| Transactions | List of all income/expenses |
| Budget | Progress bars with percentages |
| Charts | Visual data representation |
| MongoDB | Collections with sample data |

## Common Issues & Solutions

### Issue: Charts not showing
**Solution**: Make sure you have expense data added

### Issue: Budget alerts not appearing
**Solution**: Set budget limits lower than actual spending

### Issue: Balance showing zero
**Solution**: Add both income and expense transactions