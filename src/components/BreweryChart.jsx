import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Rectangle,
} from "recharts";
import React from "react";
import { useState } from "react";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{`State: ${label}`}</p>
        <p className="intro">{`Value: ${payload[0].value}`}</p>
      </div>
    );
  }

  return null;
};
const BreweryChart = ({ data }) => {
  const [type, setType] = useState("line");

  return (
    <div>
      <div className="flex flex-row justify-center items-center text-center space-x-2">
        <p>Type of Chart: </p>
        <select
          name="Types"
          className="rounded-md p-2"
          onChange={(e) => setType(e.target.value)}
        >
          <option value="line">Line</option>
          <option value="bar">Bar</option>
        </select>
      </div>
      {console.log(data)}
      {data ? (
        <div>
          <ResponsiveContainer width="100%" height={500}>
            {type === "line" ? (
              <LineChart
                data={data}
                width={500}
                height={200}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <XAxis dataKey="state" />

                <YAxis />
                <Tooltip content={<CustomTooltip />} />

                <Line type="monotone" dataKey="value" activeDot={{ r: 8 }} />
              </LineChart>
            ) : (
              <BarChart
                width={500}
                height={500}
                data={data}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <XAxis dataKey="state" /> <YAxis />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="value"
                  fill="green"
                  activeBar={<Rectangle fill="white" stroke="gray" />}
                />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      ) : null}
    </div>
  );
};

export default BreweryChart;
