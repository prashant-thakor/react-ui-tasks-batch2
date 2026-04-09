import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Fade
} from "@mui/material";

function ModalBox() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log(form);
    alert("Saved ✅");
    handleClose();
  };

  return (
    <div style={{ padding: "20px" }}>
      
      {/* Open Button */}
      <Button variant="contained" onClick={handleOpen}>
        Open Modal
      </Button>

      {/* Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        TransitionComponent={Fade}
      >
        <DialogTitle>My Form</DialogTitle>

        <DialogContent>
          <TextField
            label="Name"
            name="name"
            fullWidth
            margin="normal"
            onChange={handleChange}
          />

          <TextField
            label="Email"
            name="email"
            fullWidth
            margin="normal"
            onChange={handleChange}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

    </div>
  );
}

export default ModalBox;