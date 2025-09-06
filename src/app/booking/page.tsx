"use client";

import React from "react";
import {
  TextField,
  Select,
  MenuItem,
  Button,
  FormControl,
  InputLabel,
} from "@mui/material";
import DateReserve from "@/components/DateReserve";

export default function Booking() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Venue Booking</h1>

      <form className="bg-slate-100 rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          variant="standard"
          name="Name-Lastname"
          label="Name-Lastname"
          fullWidth
          required
        />

        <TextField
          variant="standard"
          name="Contact-Number"
          label="Contact-Number"
          type="tel"
          fullWidth
          required
        />

        <div className="col-span-1">
          <DateReserve />
        </div>

        <FormControl variant="standard" className="col-span-1">
          <InputLabel id="venue-label">venue</InputLabel>
          <Select labelId="venue-label" id="venue" name="venue">
            <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
            <MenuItem value="Spark">Spark Space</MenuItem>
            <MenuItem value="GrandTable">The Grand Table</MenuItem>
          </Select>
        </FormControl>

        <div className="col-span-1 md:col-span-2 flex justify-end">
          <Button type="submit" name="Book Venue" variant="contained">
            Book Venue
          </Button>
        </div>
      </form>
    </main>
  );
}
