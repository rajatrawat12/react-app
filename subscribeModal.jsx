import { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useSubscribeToBasketMutation } from "../services/basketService";

export default function SubscribeModal({ open, setOpen, basketId }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ period: "monthly", units: 1 });
  const [subscribeToBasket, { isLoading }] = useSubscribeToBasketMutation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
  try {
    const response = await subscribeToBasket({ basketId, formData }).unwrap();
    console.log("API response:", response);

    // Only close modal and navigate if response exists
    if (response && response.status === "success") {
      setOpen(false);
      navigate("/dashboard");
    }
  } catch (error) {
    console.error("Subscription failed", error);
    // alert("Subscription failed. Try again!");
  }
};

  return (
    <Dialog open={open} onClose={() => setOpen(false)}>
      <DialogTitle>Subscribe to Basket</DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
        <TextField
          select
          label="Period"
          name="period"
          value={formData.period}
          onChange={handleChange}
        >
          <MenuItem value="weekly">Weekly</MenuItem>
          <MenuItem value="monthly">Monthly</MenuItem>
          <MenuItem value="yearly">Yearly</MenuItem>
        </TextField>

        <TextField
          type="number"
          label="Units"
          name="units"
          value={formData.units}
          onChange={handleChange}
          inputProps={{ min: 1 }}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)} color="inherit">
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" disabled={isLoading}>
          {isLoading ? "Submitting..." : "Submit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
