import React from "react";
import { Header } from "~/components";

const Trips = () => {
  return (
    <main className="dashboard wrapper">
      <Header
        title={`Welcome "Guest" herwe} 👋`}
        description="Track activity, trends and popular destinations in real time"
      />
    </main>
  );
};

export default Trips;
