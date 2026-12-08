import React, { useState } from 'react';
import { 
  TrendingUp, 
  Database, 
  FileSpreadsheet, 
  BarChart2, 
  LineChart as LineIcon,
  Code2, 
  DollarSign,
  Table
} from 'lucide-react';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';

interface MetricData {
  month: string;
  revenue: number;
  users: number;
  growth: number;
  target: number;
}

export const DataAnalysisShowcase: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'30d' | 'quarter' | 'annual'>('annual');
  const [chartType, setChartType] = useState<'bar' | 'line'>('bar');
  const [showSqlModal, setShowSqlModal] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [activeDataIndex, setActiveDataIndex] = useState<number | null>(null);

  const dataset: MetricData[] = [
    { month: 'Jan', revenue: 280, users: 11200, growth: 8.2, target: 260 },
    { month: 'Feb', revenue: 310, users: 12100, growth: 10.7, target: 290 },
    { month: 'Mar', revenue: 350, users: 13400, growth: 12.9, target: 320 },
    { month: 'Apr', revenue: 390, users: 14200, growth: 11.4, target: 360 },
    { month: 'May', revenue: 420, users: 15300, growth: 14.2, target: 390 },
    { month: 'Jun', revenue: 460, users: 16100, growth: 15.8, target: 430 },
    { month: 'Jul', revenue: 430, users: 15800, growth: 9.6, target: 450 },
    { month: 'Aug', revenue: 490, users: 16900, growth: 16.5, target: 470 },
    { month: 'Sep', revenue: 520, users: 17400, growth: 18.1, target: 490 },
    { month: 'Oct', revenue: 560, users: 18100, growth: 19.4, target: 520 },
    { month: 'Nov', revenue: 590, users: 18400, growth: 21.0, target: 550 },
    { month: 'Dec', revenue: 640, users: 18650, growth: 22.8, target: 590 },
  ];

  const getFilteredData = () => {
    if (timeframe === '30d') return dataset.slice(-2);
    if (timeframe === 'quarter') return dataset.slice(-4);
    return dataset;
  };

  const currentData = getFilteredData();
  const maxRevenue = Math.max(...dataset.map(d => d.revenue));

  const kpis = {
    '30d': { rev: '$640,000', revGrowth: '+18.2%', users: '18,650', userGrowth: '+4.8%', latency: '24ms', accuracy: '99.9%' },
    'quarter': { rev: '$2.31M', revGrowth: '+16.5%', users: '18,650', userGrowth: '+8.9%', latency: '32ms', accuracy: '99.8%' },
    'annual': { rev: '$5.44M', revGrowth: '+14.8%', users: '18,650', userGrowth: '+12.4%', latency: '38ms', accuracy: '99.8%' },
  }[timeframe];

  // SVG Line Chart coordinates calculation
  const svgWidth = 650;
  const svgHeight = 220;
  const paddingX = 45;
  const paddingY = 30;

  const getLineCoordinates = () => {
    const usableWidth = svgWidth - paddingX * 2;
    const usableHeight = svgHeight - paddingY * 2;
    const count = currentData.length;

    return currentData.map((d, i) => {
      const x = paddingX + (i / (count - 1 || 1)) * usableWidth;
      const y = svgHeight - paddingY - (d.revenue / maxRevenue) * usableHeight;
      return { x, y, ...d };
    });
  };

  const linePoints = getLineCoordinates();
  const pathD = linePoints.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  return (
    <section id="analytics" className="py-24 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300">
      {/* 3D Animated Section Background */}
      <SectionBackground variant="data" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase">
              Interactive Data Lab
            </h2>
            <p className="mt-2 text-base text-[#000000]/70 dark:text-[#EFEDE6]/70 max-w-xl font-medium">
              Transforming raw records into structured dashboards, relational SQL summaries, and actionable business intelligence.
            </p>
          </div>

          {/* Interactive Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Timeframe switch */}
            <div className="flex bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#2A2A2A] p-1 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000]">
              {(['30d', 'quarter', 'annual'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTimeframe(t);
                    setActiveDataIndex(null);
                  }}
                  className={`px-3 py-1 text-xs font-mono font-bold uppercase transition-colors cursor-pointer ${
                    timeframe === t
                      ? 'bg-[#CD0000] text-[#EFEDE6]'
                      : 'text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000]'
                  }`}
                >
                  {t === '30d' ? '30 Days' : t === 'quarter' ? 'Quarter' : 'Annual'}
                </button>
              ))}
            </div>

            {/* Table Toggle */}
            <button
              onClick={() => setShowTable(!showTable)}
              className={`px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 border border-[#000000] dark:border-[#2A2A2A] cursor-pointer ${
                showTable ? 'bg-[#CD0000] text-[#EFEDE6]' : 'bg-[#FFFFFF] dark:bg-[#141414] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#EFEDE6] dark:hover:bg-[#1F1F1F]'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>{showTable ? 'Hide Table' : 'Raw Table'}</span>
            </button>

            {/* SQL Inspect Button */}
            <button
              onClick={() => setShowSqlModal(true)}
              className="px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider text-[#EFEDE6] bg-[#000000] dark:bg-[#181818] hover:bg-[#CD0000] dark:hover:bg-[#CD0000] transition-colors flex items-center gap-1.5 border border-[#000000] dark:border-[#333333] cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Inspect SQL</span>
            </button>
          </div>
        </div>

        {/* 4 Executive KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* KPI 1 */}
          <Card3D accent="cherry" lift={6} maxTilt={4} className="p-5">
            <div className="flex items-center justify-between text-xs font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase mb-2">
              <span>Gross Analyzed Rev</span>
              <DollarSign className="w-4 h-4 text-[#CD0000]" />
            </div>
            <p className="text-3xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight font-mono group-hover:text-[#CD0000] transition-colors duration-250">
              {kpis.rev}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs font-mono">
              <span className="text-[#CD0000] font-bold">{kpis.revGrowth}</span>
              <span className="text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase">vs prior period</span>
            </div>
          </Card3D>

          {/* KPI 2 */}
          <Card3D accent="cherry" lift={6} maxTilt={4} className="p-5">
            <div className="flex items-center justify-between text-xs font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase mb-2">
              <span>Cleaned Records</span>
              <Database className="w-4 h-4 text-[#000000] dark:text-[#EFEDE6]" />
            </div>
            <p className="text-3xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight font-mono group-hover:text-[#CD0000] transition-colors duration-250">
              {kpis.users}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs font-mono">
              <span className="text-[#CD0000] font-bold">{kpis.userGrowth}</span>
              <span className="text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase">normalized</span>
            </div>
          </Card3D>

          {/* KPI 3 */}
          <Card3D accent="cherry" lift={6} maxTilt={4} className="p-5">
            <div className="flex items-center justify-between text-xs font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase mb-2">
              <span>Query Latency</span>
              <FileSpreadsheet className="w-4 h-4 text-[#000000] dark:text-[#EFEDE6]" />
            </div>
            <p className="text-3xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight font-mono group-hover:text-[#CD0000] transition-colors duration-250">
              {kpis.latency}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs font-mono">
              <span className="text-[#000000] dark:text-[#EFEDE6] font-bold">SQL Index Optimized</span>
            </div>
          </Card3D>

          {/* KPI 4 */}
          <Card3D accent="cherry" lift={6} maxTilt={4} className="p-5">
            <div className="flex items-center justify-between text-xs font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase mb-2">
              <span>Data Accuracy</span>
              <TrendingUp className="w-4 h-4 text-[#CD0000]" />
            </div>
            <p className="text-3xl font-black text-[#CD0000] tracking-tight font-mono">
              {kpis.accuracy}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs font-mono">
              <span className="text-[#000000] dark:text-[#EFEDE6] font-bold">Automated Validation</span>
            </div>
          </Card3D>

        </div>

        {/* Main Chart Canvas & Inspection Board */}
        {/* Main Chart Canvas & Inspection Board */}
        <div className="bg-[#FFFFFF] dark:bg-[#0E0E0E] rounded-xl border-[1.5px] border-[#000000] dark:border-[#262626] p-6 sm:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.06),4px_6px_0px_0px_#000000] dark:shadow-[0_8px_24px_rgba(0,0,0,0.5),4px_6px_0px_0px_#CD0000] relative overflow-hidden">
          
          {/* Top Bar inside Chart */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b-2 border-[#000000] dark:border-[#262626] gap-4">
            <div>
              <h3 className="text-xl font-black text-[#000000] dark:text-[#EFEDE6] uppercase tracking-tight">
                Monthly Performance Trajectory ($K Revenue)
              </h3>
              <p className="text-xs font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase mt-0.5">
                Cohort aggregation derived from relational database models
              </p>
            </div>

            {/* Chart Type Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setChartType('bar')}
                className={`p-2 border border-[#000000] dark:border-[#333333] transition-colors cursor-pointer rounded ${
                  chartType === 'bar' ? 'bg-[#CD0000] text-[#EFEDE6]' : 'bg-[#EFEDE6] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#EFEDE6]'
                }`}
                title="Bar Chart"
              >
                <BarChart2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setChartType('line')}
                className={`p-2 border border-[#000000] dark:border-[#333333] transition-colors cursor-pointer rounded ${
                  chartType === 'line' ? 'bg-[#CD0000] text-[#EFEDE6]' : 'bg-[#EFEDE6] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#EFEDE6]'
                }`}
                title="Line Trend"
              >
                <LineIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SVG Chart Visualization */}
          <div className="w-full overflow-x-auto">
            <div className="min-w-[620px]">
              {chartType === 'bar' ? (
                /* Bar Chart */
                <div className="h-64 flex items-end gap-3 sm:gap-5 pt-8 pb-4 border-b border-[#000000]/20 dark:border-[#2A2A2A] px-4">
                  {currentData.map((item, idx) => {
                    const heightPercent = (item.revenue / maxRevenue) * 100;
                    const isHovered = activeDataIndex === idx;
                    const isPeak = item.revenue === maxRevenue;

                    return (
                      <div
                        key={item.month}
                        onMouseEnter={() => setActiveDataIndex(idx)}
                        onMouseLeave={() => setActiveDataIndex(null)}
                        className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
                      >
                        {/* Tooltip */}
                        {isHovered && (
                          <div className="absolute -top-12 z-20 px-2.5 py-1 bg-[#000000] dark:bg-[#1C1C1C] border border-transparent dark:border-[#333333] text-[#EFEDE6] text-[10px] font-mono font-bold whitespace-nowrap shadow-md rounded">
                            ${item.revenue}K · +{item.growth}%
                          </div>
                        )}

                        {/* Bar */}
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className={`w-full transition-all duration-300 border border-[#000000] dark:border-[#333333] rounded-t-sm ${
                            isPeak || isHovered
                              ? 'bg-[#CD0000]'
                              : 'bg-[#000000] dark:bg-[#2A2A2A]'
                          }`}
                        />

                        {/* Label */}
                        <span className={`text-[11px] font-mono font-bold mt-2 uppercase ${
                          isHovered ? 'text-[#CD0000]' : 'text-[#000000] dark:text-[#EFEDE6]'
                        }`}>
                          {item.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                /* Line Chart */
                <div className="h-64 relative flex items-center justify-center">
                  {activeDataIndex !== null && currentData[activeDataIndex] && (
                    <div className="absolute top-2 left-6 z-20 px-3 py-1 bg-[#000000] dark:bg-[#1C1C1C] border border-transparent dark:border-[#333333] text-[#EFEDE6] text-xs font-mono font-bold shadow-md rounded">
                      {currentData[activeDataIndex].month}: ${currentData[activeDataIndex].revenue}K Revenue · +{currentData[activeDataIndex].growth}% MoM Growth
                    </div>
                  )}

                  <svg
                    viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                    className="w-full h-full overflow-visible"
                  >
                    {/* Gridlines */}
                    {[0.25, 0.5, 0.75, 1].map((pct) => (
                      <line
                        key={pct}
                        x1={paddingX}
                        y1={svgHeight - paddingY - pct * (svgHeight - paddingY * 2)}
                        x2={svgWidth - paddingX}
                        y2={svgHeight - paddingY - pct * (svgHeight - paddingY * 2)}
                        stroke="currentColor"
                        className="text-[#000000]/15 dark:text-[#EFEDE6]/15"
                        strokeDasharray="4 4"
                      />
                    ))}

                    {/* Path line in Cherry Red */}
                    <path
                      d={pathD}
                      fill="none"
                      stroke="#CD0000"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Nodes in Black & Cherry Red */}
                    {linePoints.map((pt, i) => (
                      <g key={i}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={activeDataIndex === i ? 6 : 4}
                          fill={activeDataIndex === i ? "#CD0000" : "#CD0000"}
                          stroke="#EFEDE6"
                          strokeWidth="2"
                          className="cursor-pointer transition-all"
                          onMouseEnter={() => setActiveDataIndex(i)}
                          onMouseLeave={() => setActiveDataIndex(null)}
                        />
                        <text
                          x={pt.x}
                          y={svgHeight - 10}
                          textAnchor="middle"
                          fill={activeDataIndex === i ? "#CD0000" : "currentColor"}
                          className="text-[#000000] dark:text-[#EFEDE6]"
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {pt.month}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* Raw Dataset Table (Toggleable) */}
          {showTable && (
            <div className="mt-6 pt-6 border-t-2 border-[#000000] dark:border-[#262626] overflow-x-auto">
              <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] mb-3">
                Dataset Table // Transaction Metrics by Month
              </h4>
              <table className="w-full text-left font-mono text-xs border border-[#000000] dark:border-[#333333]">
                <thead>
                  <tr className="bg-[#000000] dark:bg-[#1A1A1A] text-[#EFEDE6]">
                    <th className="p-2.5 border-r border-[#EFEDE6]/20">Month</th>
                    <th className="p-2.5 border-r border-[#EFEDE6]/20">Revenue ($K)</th>
                    <th className="p-2.5 border-r border-[#EFEDE6]/20">Active Users</th>
                    <th className="p-2.5 border-r border-[#EFEDE6]/20">Growth Rate</th>
                    <th className="p-2.5">Target ($K)</th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.map((row, idx) => (
                    <tr 
                      key={row.month} 
                      className={`border-b border-[#000000]/15 dark:border-[#262626] ${idx % 2 === 0 ? 'bg-[#FFFFFF] dark:bg-[#0E0E0E]' : 'bg-[#EFEDE6]/50 dark:bg-[#161616]'} hover:bg-[#CD0000]/10 dark:hover:bg-[#CD0000]/20 transition-colors text-[#000000] dark:text-[#EFEDE6]`}
                    >
                      <td className="p-2.5 font-bold border-r border-[#000000]/15 dark:border-[#262626]">{row.month}</td>
                      <td className="p-2.5 border-r border-[#000000]/15 dark:border-[#262626] font-black text-[#CD0000]">${row.revenue}K</td>
                      <td className="p-2.5 border-r border-[#000000]/15 dark:border-[#262626]">{row.users.toLocaleString()}</td>
                      <td className="p-2.5 border-r border-[#000000]/15 dark:border-[#262626] font-bold">+{row.growth}%</td>
                      <td className="p-2.5">${row.target}K</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Bottom Table Strip */}
          <div className="mt-8 pt-6 border-t-2 border-[#000000] dark:border-[#262626] grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/15 dark:border-[#262626] rounded-md">
              <span className="text-[10px] font-mono font-bold uppercase text-[#000000]/60 dark:text-[#EFEDE6]/60 block mb-1">
                Data Modeling Tools
              </span>
              <p className="text-xs font-mono font-black text-[#000000] dark:text-[#EFEDE6]">
                Power BI · Microsoft Excel · Python (pandas)
              </p>
            </div>
            
            <div className="p-4 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/15 dark:border-[#262626] rounded-md">
              <span className="text-[10px] font-mono font-bold uppercase text-[#000000]/60 dark:text-[#EFEDE6]/60 block mb-1">
                Database Engine
              </span>
              <p className="text-xs font-mono font-black text-[#000000] dark:text-[#EFEDE6]">
                PostgreSQL · Relational Joins · Window Functions
              </p>
            </div>

            <div className="p-4 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/15 dark:border-[#262626] rounded-md">
              <span className="text-[10px] font-mono font-bold uppercase text-[#000000]/60 dark:text-[#EFEDE6]/60 block mb-1">
                Verification Standard
              </span>
              <p className="text-xs font-mono font-black text-[#CD0000]">
                Deduplicated · Normalized · Cleaned Schema
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* SQL Query Inspector Modal */}
      {showSqlModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000000]/70 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowSqlModal(false)}
        >
          <div 
            className="relative w-full max-w-2xl bg-[#000000] text-[#EFEDE6] border-2 border-[#CD0000] p-6 shadow-[10px_10px_0px_0px_#CD0000]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#EFEDE6]/20 mb-4">
              <span className="text-xs font-mono font-black uppercase text-[#CD0000]">
                SQL Query Engine // PostgreSQL
              </span>
              <button
                onClick={() => setShowSqlModal(false)}
                className="text-xs font-mono px-2 py-0.5 bg-[#CD0000] text-[#EFEDE6] cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            <pre className="p-4 bg-[#111111] border border-[#EFEDE6]/10 font-mono text-xs leading-relaxed text-[#EFEDE6] overflow-x-auto">
{`-- Automated Executive Monthly Aggregation
SELECT 
    TO_CHAR(order_date, 'Mon') AS month,
    ROUND(SUM(gross_amount) / 1000, 1) AS revenue_k,
    COUNT(DISTINCT customer_id) AS active_users,
    ROUND(
        (SUM(gross_amount) - LAG(SUM(gross_amount)) OVER (ORDER BY MIN(order_date))) 
        / NULLIF(LAG(SUM(gross_amount)) OVER (ORDER BY MIN(order_date)), 0) * 100, 1
    ) AS growth_percentage
FROM analytics_warehouse.transactions
WHERE order_date >= CURRENT_DATE - INTERVAL '1 year'
GROUP BY TO_CHAR(order_date, 'Mon'), DATE_TRUNC('month', order_date)
ORDER BY DATE_TRUNC('month', order_date) ASC;`}
            </pre>

            <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-[#EFEDE6]/70">
              <span>Execution Time: 34.2ms</span>
              <span className="text-[#CD0000]">Index Scan: SUCCESS</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
