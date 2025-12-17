import React from "react";
import "./Dashboard.css";
import Info from "../Info/Info";
import Chart from "../Chart/Chart";
import Users from "../Users/Users"

export default function dasboard() {
  return (
    <>
      <Info />
      <Chart />
      <Users/>
    </>
  );
}
