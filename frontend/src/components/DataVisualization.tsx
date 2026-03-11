import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, Cell,
} from "recharts";

const streetFoods = [
  { name: "Pani Puri", count: 2847 },
  { name: "Vada Pav", count: 2341 },
  { name: "Chaat", count: 1956 },
  { name: "Dosa", count: 1723 },
  { name: "Biryani", count: 1589 },
  { name: "Momos", count: 1234 },
  { name: "Kathi Roll", count: 1102 },
  { name: "Samosa", count: 987 },
];

const nutritionDist = [
  { name: "< 200", protein: 12, carbs: 30, fat: 8 },
  { name: "200-400", protein: 18, carbs: 52, fat: 16 },
  { name: "400-600", protein: 22, carbs: 65, fat: 28 },
  { name: "600-800", protein: 30, carbs: 78, fat: 35 },
  { name: "> 800", protein: 35, carbs: 90, fat: 45 },
];

const adulterationTrends = [
  { month: "Jan", rate: 32 },
  { month: "Feb", rate: 28 },
  { month: "Mar", rate: 35 },
  { month: "Apr", rate: 30 },
  { month: "May", rate: 25 },
  { month: "Jun", rate: 22 },
  { month: "Jul", rate: 27 },
  { month: "Aug", rate: 20 },
  { month: "Sep", rate: 18 },
  { month: "Oct", rate: 15 },
  { month: "Nov", rate: 19 },
  { month: "Dec", rate: 16 },
];

const vendorRankings = [
  { name: "Amma Idli Stall", city: "Bangalore", score: 94 },
  { name: "Lucknow Kebab Wala", city: "Lucknow", score: 91 },
  { name: "Amritsari Kulcha", city: "Amritsar", score: 88 },
  { name: "Gujarati Thali Wala", city: "Ahmedabad", score: 85 },
  { name: "Pune Misal Hub", city: "Pune", score: 82 },
];

const chartTooltipStyle = {
  border: "2px solid #1A1A1A",
  borderRadius: 0,
  fontFamily: "Inter",
  fontSize: 12,
};

const DataVisualization = () => {
  return (
    <section className="forensic-section bg-background">
      <div className="forensic-container">
        <h2 className="section-title">DATA VISUALIZATION</h2>
        <div className="section-rule" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Most Common Street Foods */}
          <div className="forensic-module p-5">
            <div className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground mb-4">
              MOST COMMON STREET FOODS
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={streetFoods} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 11, fontFamily: "Inter" }} />
                <YAxis type="category" dataKey="name" width={80} tick={{ fontSize: 11, fontFamily: "Inter" }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="count" fill="hsl(211, 100%, 50%)" radius={0} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Nutrition Distribution */}
          <div className="forensic-module p-5">
            <div className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground mb-4">
              NUTRITION DISTRIBUTION (KCAL RANGE)
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={nutritionDist}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fontFamily: "Inter" }} />
                <YAxis tick={{ fontSize: 11, fontFamily: "Inter" }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="protein" fill="hsl(211, 100%, 50%)" radius={0} />
                <Bar dataKey="carbs" fill="hsl(220, 10%, 10%)" radius={0} />
                <Bar dataKey="fat" fill="hsl(4, 84%, 49%)" radius={0} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Adulteration Trends */}
          <div className="forensic-module p-5">
            <div className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground mb-4">
              FOOD ADULTERATION TRENDS (%)
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={adulterationTrends}>
                <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "Inter" }} />
                <YAxis tick={{ fontSize: 11, fontFamily: "Inter" }} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Line type="monotone" dataKey="rate" stroke="hsl(4, 84%, 49%)" strokeWidth={2} dot={{ r: 3, fill: "hsl(4, 84%, 49%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Vendor Rankings */}
          <div className="forensic-module p-5">
            <div className="font-display font-bold uppercase text-xs tracking-widest text-muted-foreground mb-4">
              HEALTHY VENDOR RANKINGS
            </div>
            <div className="space-y-3">
              {vendorRankings.map((v, i) => (
                <div key={v.name}>
                  <div className="flex justify-between items-center mb-1">
                    <div>
                      <span className="font-display font-bold text-sm">{i + 1}. {v.name}</span>
                      <span className="font-body text-xs text-muted-foreground ml-2">{v.city}</span>
                    </div>
                    <span className="font-display font-bold text-sm">{v.score}</span>
                  </div>
                  <div className="w-full h-3 bg-background border-2 border-foreground">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${v.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataVisualization;
