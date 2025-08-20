import { useParams } from "react-router-dom";
import { useGetBasketByIdQuery } from "../services/basketService";
import SubscribeModal from "../Components/subscribeModal";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
  Chip,
} from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ArrowUpward, ArrowDownward } from "@mui/icons-material";
import { useState } from "react";

export default function BasketDetails() {
  const { basketId } = useParams();
  const { data, isLoading, error } = useGetBasketByIdQuery(basketId);
  const [subscribe,setSubscribe] = useState(false)
  console.log(subscribe)

  if (isLoading) return <p>Loading basket details...</p>;
  if (error) return <p>Error fetching basket</p>;
  if (!data?.data?.length) return <p>No basket found</p>;

  const basket = data.data[0];
  const totalHoldingsValue = basket.holdings.reduce(
    (sum, h) => sum + h.price * h.weight,
    0
  );

  const bestPerformer = [...basket.holdings].sort(
    (a, b) => b.changePct - a.changePct
  )[0];
  const worstPerformer = [...basket.holdings].sort(
    (a, b) => a.changePct - b.changePct
  )[0];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];


  const handleClick = ()=>{
     setSubscribe((prev)=> !prev)
  }

  return (
    <Box p={4}>
      {/* Basket Header */}
      <Typography
        variant="h5"
        sx={{
          color: "primary.main", // or "text.secondary" / custom hex like "#1976d2"
          mt: 2,
          mb: 1,
        }}
      >
        {basket.name}
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        {basket.description}
      </Typography>

      {/* Overview */}
      <Card variant="outlined" sx={{ mb: 4, p: 2 }}>
        <Grid
          container
          spacing={3}
          justifyContent="space-between"
          alignItems="center"
        >
          <Grid item xs={12} sm={3}>
            <Typography variant="h6">Risk</Typography>
            <Chip
              label={basket.risk}
              color={basket.risk === "High" ? "error" : "warning"}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <Typography variant="h6">Current Value</Typography>
            <Typography variant="body1">${basket.currentValue}</Typography>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Typography variant="h6">1D Change</Typography>
            <Typography
              variant="body1"
              sx={{
                display: "flex",
                alignItems: "center",
                color: basket.oneDayChangePct >= 0 ? "green" : "red",
              }}
            >
              {basket.oneDayChangePct >= 0 ? (
                <ArrowUpward fontSize="small" />
              ) : (
                <ArrowDownward fontSize="small" />
              )}
              {basket.oneDayChangePct}%
            </Typography>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Typography variant="h6">Total Holdings Value</Typography>
            <Typography variant="body1">
              ${totalHoldingsValue.toFixed(2)}
            </Typography>
          </Grid>
        </Grid>
      </Card>

      {/* Best/Worst Performer */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={4} // spacing below
        flexWrap="wrap" // optional for small screens
      >
        {/* Grid with Best/Worst Performer */}
        <Grid container spacing={2} sx={{ flex: 1 }}>
          <Grid item xs={12} md={6}>
            <Card variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" color="success.main">
                Best Performer
              </Typography>
              <Typography>
                {bestPerformer.name} ({bestPerformer.symbol})
              </Typography>
              <Typography>
                Change:{" "}
                <span style={{ color: "green" }}>
                  +{bestPerformer.changePct}%
                </span>
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card variant="outlined" sx={{ p: 2 }}>
              <Typography variant="h6" color="error.main">
                Worst Performer
              </Typography>
              <Typography>
                {worstPerformer.name} ({worstPerformer.symbol})
              </Typography>
              <Typography>
                Change:{" "}
                <span style={{ color: "red" }}>
                  {worstPerformer.changePct}%
                </span>
              </Typography>
            </Card>
          </Grid>
        </Grid>

        {/* Subscribe Button */}
        <Box ml={4} mt={{ xs: 2, md: 0 }}>
          <button
           onClick={handleClick}
            style={{
              background: "blue",
              color: "white",
              padding: "0.5em 1em",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Subscribe
          </button>
        </Box>
         <SubscribeModal
        open={subscribe}    
        setOpen={setSubscribe} 
        basketId={basketId}
      />
      </Box>
      <Divider sx={{ my: 3 }} />

      {/* Holdings List */}
      <Typography variant="h5" gutterBottom>
        Holdings
      </Typography>
      <Grid container spacing={2}>
        {basket.holdings.map((holding) => (
          <Grid item xs={12} md={6} key={holding.symbol}>
            <Card
              variant="outlined"
              sx={{ transition: "0.3s", "&:hover": { boxShadow: 4 } }}
            >
              <CardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  flexWrap="wrap" // optional: wraps on smaller screens
                  gap={2} // spacing between items
                >
                  <Typography variant="body2" flex="1">
                    {holding.name} ({holding.symbol})
                  </Typography>
                  <Typography variant="body2" flex="1">
                    Weight: {(holding.weight * 100).toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" flex="1">
                    Price: ${holding.price}
                  </Typography>
                  <Box
                    display="flex"
                    alignItems="center"
                    flex="1"
                    sx={{ color: holding.changePct >= 0 ? "green" : "red" }}
                  >
                    {holding.changePct >= 0 ? (
                      <ArrowUpward fontSize="small" />
                    ) : (
                      <ArrowDownward fontSize="small" />
                    )}
                    <Typography variant="body2" ml={0.5}>
                      {holding.changePct}%
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ my: 4 }} />

      {/* Chart Section */}
      <Card variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Holdings Distribution
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={basket.holdings}
              dataKey="weight"
              nameKey="symbol"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={(entry) =>
                `${entry.symbol} ${(entry.weight * 100).toFixed(1)}%`
              }
            >
              {basket.holdings.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    </Box>
  );
}
