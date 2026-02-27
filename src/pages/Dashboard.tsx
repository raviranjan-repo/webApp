import React from "react";
import "../styles/Dashboard.css";
import { colors } from "../constants/colors";

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your dashboard</p>
      </header>

      <div className="dashboard-content">
        <div className="card">
          <h2>Card 1</h2>
          <p>This is your first dashboard card with some information.</p>
        </div>
        <div className="card">
          <h2>Card 2</h2>
          <p>This is your second dashboard card with some information.</p>
        </div>
        <div className="card">
          <h2>Card 3</h2>
          <p>This is your third dashboard card with some information.</p>
        </div>
        <div className="card">
          <h2>Card 4</h2>
          <p>This is your fourth dashboard card with some information.</p>
        </div>
        <div className="card">
          <h2>🚀 Our Product</h2>
          <p>Check out our amazing new product with cutting-edge features.</p>
          <a href="/product" style={{ color: colors.primary, textDecoration: 'none', fontWeight: 'bold' }}>View Product →</a>
        </div>
      </div>

      <footer className="dashboard-footer">
        <p>&copy; 2026 My React App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
