import React from "react";
import { Header } from "~/components";

const Dashboard = () => {
  return (
    <main className="dashboard wrapper">
      <Header
        title={`Welcome "Guest"} 👋`}
        description="Track activity, trends and popular destinations in real time"
      />
    </main>
  );
};

export default Dashboard;
