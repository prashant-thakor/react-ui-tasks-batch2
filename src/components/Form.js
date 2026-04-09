import React, { useState } from "react";
import {
  TextField,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Select,
  MenuItem,
  InputLabel,
  FormControl
} from "@mui/material";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    gender: "",
    skills: [],
    country: ""
  });

  const [errors, setErrors] = useState({});

  // Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Checkbox
  const handleCheckbox = (e) => {
    const { value, checked } = e.target;

    let newSkills = [...formData.skills];

    if (checked) {
      newSkills.push(value);
    } else {
      newSkills = newSkills.filter((skill) => skill !== value);
    }

    setFormData({ ...formData, skills: newSkills });
  };

  // Validation
  const validate = () => {
    let temp = {};

    if (!formData.name) temp.name = "Name required";
    if (!formData.email) {
      temp.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      temp.email = "Invalid email";
    }
    if (!formData.gender) temp.gender = "Select gender";
    if (!formData.country) temp.country = "Select country";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log(formData);
      alert("Form Submitted ✅");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px", maxWidth: "400px" }}>
      
      <TextField
        label="Full Name"
        name="name"
        fullWidth
        margin="normal"
        value={formData.name}
        onChange={handleChange}
        error={!!errors.name}
        helperText={errors.name}
      />

      <TextField
        label="Email"
        name="email"
        fullWidth
        margin="normal"
        value={formData.email}
        onChange={handleChange}
        error={!!errors.email}
        helperText={errors.email}
      />

      {/* Gender */}
      <RadioGroup
        name="gender"
        value={formData.gender}
        onChange={handleChange}
      >
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="female" control={<Radio />} label="Female" />
      </RadioGroup>
      <p style={{ color: "red" }}>{errors.gender}</p>

      {/* Skills */}
      <FormGroup>
        <FormControlLabel
          control={<Checkbox value="React" onChange={handleCheckbox} />}
          label="React"
        />
        <FormControlLabel
          control={<Checkbox value="Node" onChange={handleCheckbox} />}
          label="Node"
        />
        <FormControlLabel
          control={<Checkbox value="Python" onChange={handleCheckbox} />}
          label="Python"
        />
      </FormGroup>

      {/* Country */}
      <FormControl fullWidth margin="normal">
        <InputLabel>Country</InputLabel>
        <Select
          name="country"
          value={formData.country}
          onChange={handleChange}
        >
          <MenuItem value="India">India</MenuItem>
          <MenuItem value="USA">USA</MenuItem>
          <MenuItem value="UK">UK</MenuItem>
        </Select>
      </FormControl>
      <p style={{ color: "red" }}>{errors.country}</p>

      <Button variant="contained" type="submit" sx={{ mt: 2 }}>
        Submit
      </Button>

    </form>
  );
}

export default Form;