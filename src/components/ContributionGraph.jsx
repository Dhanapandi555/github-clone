import React from "react";
import ReactECharts from "echarts-for-react";
import * as echarts from "echarts";
const ContributionGraph = () => {
  // Mock data for the heatmap
  // Generates data for approximately one year
  const getVirtualData = (year) => {
    const date = +echarts.time.parse(year + "-01-01");
    const end = +echarts.time.parse(+year + 1 + "-01-01");
    const dayTime = 3600 * 24 * 1000;
    const data = [];
    for (let time = date; time < end; time += dayTime) {
      data.push([
        echarts.time.format(time, "{yyyy}-{MM}-{dd}", false),
        Math.floor(Math.random() * 10),
      ]);
    }
    return data;
  };

  const option = {
    tooltip: {
      position: "top",
      formatter: function (p) {
        const format = echarts.time.format(
          p.data[0],
          "{dd} {MMM} {yyyy}",
          false,
        );
        return p.data[1] + " contributions on " + format;
      },
    },
    visualMap: {
      min: 0,
      max: 10,
      type: "piecewise",
      orient: "horizontal",
      left: "right",
      bottom: -15,
      show: true,
      splitNumber: 4,
      inRange: {
        color: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
      },
      text: ["More", "Less"],
      itemWidth: 10,
      itemHeight: 10,
      textStyle: {
        fontSize: 10,
        color: "#656d76",
      },
    },
    calendar: {
      top: 20,
      left: 30,
      right: 5,
      cellSize: ["auto", 11],
      range: "2025",
      itemStyle: {
        borderWidth: 2,
        borderColor: "#fff",
        borderRadius: 2,
      },
      splitLine: {
        show: false,
      },
      dayLabel: {
        firstDay: 1,
        nameMap: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
        fontSize: 10,
        color: "#656d76",
      },
      monthLabel: {
        nameMap: "en",
        fontSize: 10,
        color: "#656d76",
      },
      yearLabel: { show: false },
    },
    series: {
      type: "heatmap",
      coordinateSystem: "calendar",
      data: getVirtualData("2025"),
    },
  };

  return (
    <div className="border border-[var(--color-border-default)] rounded-md p-2 md:p-4 relative bg-[var(--color-canvas-default)]">
      <div className="overflow-x-auto">
        <ReactECharts
          option={option}
          style={{ height: "160px", width: "100%" }}
          opts={{ renderer: "svg" }}
        />
      </div>
      <div className="flex justify-start mt-2">
        <a
          href="#"
          className="text-[11px] text-[var(--color-fg-muted)] hover:text-[var(--color-accent-fg)] hover:no-underline"
        >
          Learn how we count contributions
        </a>
      </div>
    </div>
  );
};

export default ContributionGraph;
