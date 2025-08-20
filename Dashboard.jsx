import {
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
} from "@mui/material";
import { useGetInvestmentsQuery } from "../services/investmentService";
import { useGetBasketsQuery } from "../services/basketService";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

function Dashboard() {
  const navigate = useNavigate();

  const { data: investments, error, isLoading } = useGetInvestmentsQuery();
  const { data: baskets, error: basketError, isLoading: basketLoading } =
    useGetBasketsQuery();

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28DFF"];

  // Helper to get best and worst performer across all baskets
  let bestPerformer = null;
  let worstPerformer = null;
  if (baskets?.data) {
    const allHoldings = baskets.data.flatMap((b) => b.holdings);
    if (allHoldings.length > 0) {
      bestPerformer = allHoldings.reduce((prev, curr) =>
        curr.changePct > prev.changePct ? curr : prev
      );
      worstPerformer = allHoldings.reduce((prev, curr) =>
        curr.changePct < prev.changePct ? curr : prev
      );
    }
  }

  return (
    <Box p={4}>
      {investments?.length > 0 ? (
        <>
          <Typography variant="h5" gutterBottom>
            Investments
          </Typography>
          {isLoading && <Typography>Loading investments...</Typography>}
          {error && <Typography color="error">Failed to load investments</Typography>}
          <pre style={{ background: "#f5f5f5", padding: "10px" }}>
            {JSON.stringify(investments, null, 2)}
          </pre>
        </>
      ) : (
        <>
          <Typography variant="h5" gutterBottom mb={4}>
            Available Baskets
          </Typography>

          {basketLoading && <Typography>Loading baskets...</Typography>}
          {basketError && <Typography color="error">Failed to load baskets</Typography>}

          {/* Summary Cards */}
          <Grid container spacing={4} mb={6}>
            <Grid item xs={12} sm={6} md={3}>
              <Card variant="outlined" sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="subtitle1" mb={1}>
                  Total Baskets
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  {baskets?.data?.length || 0}
                </Typography>
              </Card>
            </Grid>

            {bestPerformer && (
              <Grid item xs={12} sm={6} md={3}>
                <Card variant="outlined" sx={{ p: 3, textAlign: "center" }}>
                  <Typography variant="subtitle1" color="success.main" mb={1}>
                    Best Performer
                  </Typography>
                  <Typography variant="body1">
                    {bestPerformer.name} ({bestPerformer.symbol})
                  </Typography>
                  <Typography color="green" fontWeight="bold">
                    +{bestPerformer.changePct}%
                  </Typography>
                </Card>
              </Grid>
            )}

            {worstPerformer && (
              <Grid item xs={12} sm={6} md={3}>
                <Card variant="outlined" sx={{ p: 3, textAlign: "center" }}>
                  <Typography variant="subtitle1" color="error.main" mb={1}>
                    Worst Performer
                  </Typography>
                  <Typography variant="body1">
                    {worstPerformer.name} ({worstPerformer.symbol})
                  </Typography>
                  <Typography color="red" fontWeight="bold">
                    {worstPerformer.changePct}%
                  </Typography>
                </Card>
              </Grid>
            )}
          </Grid>

          {/* Basket Cards */}
          <Grid container spacing={4}>
            {baskets?.data?.map((basket) => {
              const totalHoldingsValue = basket.holdings.reduce(
                (sum, h) => sum + h.price * h.weight,
                0
              );

              const chartData = basket.holdings.map((h) => ({
                name: h.symbol,
                value: h.weight,
              }));

              return (
                <Grid item xs={12} sm={6} md={4} key={basket.id}>
                  <Card
                    variant="outlined"
                    sx={{
                      cursor: "pointer",
                      transition: "transform 0.2s",
                      "&:hover": { transform: "scale(1.03)" },
                    }}
                    onClick={() => navigate(`/basket/${basket.id}`)}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h6" fontWeight="bold" mb={1}>
                        {basket.name}
                      </Typography>
                      <Chip
                        label={basket.risk}
                        color={
                          basket.risk === "High"
                            ? "error"
                            : basket.risk === "Medium"
                            ? "warning"
                            : "success"
                        }
                        size="small"
                        sx={{ mb: 1 }}
                      />
                      <Typography variant="body2" mb={0.5}>
                        Current Value: <strong>${basket.currentValue}</strong>
                      </Typography>
                      <Typography
                        variant="body2"
                        color={basket.oneDayChangePct >= 0 ? "green" : "red"}
                        mb={1}
                      >
                        1D Change: {basket.oneDayChangePct}%
                      </Typography>
                      <Typography variant="body2" mb={2}>
                        Aggregated Holdings: ${totalHoldingsValue.toFixed(2)}
                      </Typography>

                      <Divider sx={{ mb: 2 }} />

                      {/* Mini Pie Chart */}
                      <PieChart width={220} height={160}>
                        <Pie
                          data={chartData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={60}
                          label={(entry) => entry.name}
                        >
                          {chartData.map((_, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </>
      )}
    </Box>
  );
}

export default Dashboard;
