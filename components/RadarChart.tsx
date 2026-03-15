"use client";

import { AuditReport } from '@/data/types';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M'];

const options = {
  scales: {
    r: {
      angleLines: {
        display: true,
      },
      suggestedMin: 0,
      suggestedsMax: 4
    },
  },
};

interface RadarChartProps {
  values: AuditReport; 
}

export default function RadarChart(props: RadarChartProps) {
  const GC_data = {
    labels: labels,
    datasets: [
      {
        label: props.values.GC,
        data: [props.values.A, props.values.B, props.values.C, props.values.D, props.values.E, props.values.F, props.values.G, props.values.H, props.values.I, props.values.J, props.values.K, props.values.L, props.values.M],
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 2,
      }
    ]
  }

  return (
    <div style={{ width: '600px', margin: '0 auto' }}>
      <Radar data={GC_data} options={options} />
    </div>
  );
}