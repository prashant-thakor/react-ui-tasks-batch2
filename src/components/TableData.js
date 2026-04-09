import React, { useState } from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper
} from "@mui/material";

const data = [
  { name: "Prashant", age: 22, email: "p@gmail.com", role: "Developer" },
  { name: "Amit", age: 25, email: "a@gmail.com", role: "Designer" },
  { name: "Rahul", age: 20, email: "r@gmail.com", role: "Tester" },
  { name: "Neha", age: 23, email: "n@gmail.com", role: "HR" },
  { name: "Kiran", age: 28, email: "k@gmail.com", role: "Manager" }
];

function TableData() {
  const [rows, setRows] = useState(data);
  const [order, setOrder] = useState("asc");

  // Sorting function
  const handleSort = (key) => {
    const sorted = [...rows].sort((a, b) => {
      if (order === "asc") {
        return a[key] > b[key] ? 1 : -1;
      } else {
        return a[key] < b[key] ? 1 : -1;
      }
    });

    setRows(sorted);
    setOrder(order === "asc" ? "desc" : "asc");
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell onClick={() => handleSort("name")} style={{ cursor: "pointer" }}>
              Name 🔽
            </TableCell>
            <TableCell onClick={() => handleSort("age")} style={{ cursor: "pointer" }}>
              Age 🔽
            </TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Role</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.age}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>{row.role}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TableData;