import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';

interface BarData { name: string; value: number; [key: string]: unknown }
interface LineData { name: string; value: number }
interface PieData { name: string; value: number; color: string }

const CHART_COLORS = ['#f59e0b'];

const customTooltipStyle = {
  backgroundColor: '#18181b',
  border: '1px solid #27272a',
  borderRadius: 0,
  fontSize: 12,
  color: '#fafafa',
};

interface BarChartProps {
  data: BarData[];
  title: string;
  dataKey?: string;
  color?: string;
}

export function FoodBarChart({ data, title, dataKey = 'value', color = '#f59e0b' }: BarChartProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-5">
      <div className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold mb-4">{title}</div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#71717a', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#71717a', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={customTooltipStyle} cursor={{ fill: '#27272a' }} />
          <Bar dataKey={dataKey} fill="#f59e0b" radius={[0, 0, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

interface LineChartProps {
  data: LineData[];
  title: string;
  color?: string;
}

export function FoodLineChart({ data, title, color = '#f59e0b' }: LineChartProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-5">
      <div className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold mb-4">{title}</div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="name"
            tick={{ fill: '#71717a', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#71717a', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip contentStyle={customTooltipStyle} />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ fill: '#f59e0b', r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

interface PieChartProps {
  data: PieData[];
  title: string;
}

export function FoodPieChart({ data, title }: PieChartProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-5">
      <div className="text-[10px] tracking-widest text-zinc-500 uppercase font-bold mb-4">{title}</div>
      <div className="flex items-center gap-4">
        <ResponsiveContainer width={120} height={120}>
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={35} outerRadius={55}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color || '#f59e0b'} />
              ))}
            </Pie>
            <Tooltip contentStyle={customTooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-2">
          {data.map((entry, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-sm flex-shrink-0"
                style={{ background: entry.color || CHART_COLORS[i % CHART_COLORS.length] }}
              />
              <span className="text-zinc-400 text-xs flex-1">{entry.name}</span>
              <span className="text-white font-mono text-xs">{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
