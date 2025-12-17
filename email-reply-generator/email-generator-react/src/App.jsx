import { useState } from "react";
import "./App.css";
import axios from "axios";

import {
  Container,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Typography,
  Button,
  CircularProgress
} from "@mui/material";

function App() {
  const [emailContent, setEmailContent] = useState("");
  const [tone, setTone] = useState("");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:8080/api/email/generate",
        {
          emailContent,
          tone
        }
      );

      setGeneratedEmail(response.data);
    } catch (error) {
      setError("Failed to generate email. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

 return (
  <Container 
    maxWidth="md" 
    sx={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Box
      sx={{
        width: "100%",
        maxWidth: "850px",
        p: 4,
        borderRadius: 3,
        boxShadow: 3,
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>
        Email Reply Generator
      </Typography>

      <TextField
        id="emailContent"
        fullWidth
        multiline
        rows={6}
        label="Original Email Content"
        variant="outlined"
        value={emailContent}
        onChange={(e) => setEmailContent(e.target.value)}
        sx={{ mb: 2 }}
      />

      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel id="tone-label">Tone (Optional)</InputLabel>
        <Select
          id="tone"
          labelId="tone-label"
          label="Tone (Optional)"
          value={tone}
          onChange={(e) => setTone(e.target.value)}
        >
          <MenuItem value="">None</MenuItem>
          <MenuItem value="professional">Professional</MenuItem>
          <MenuItem value="casual">Casual</MenuItem>
          <MenuItem value="friendly">Friendly</MenuItem>
        </Select>
      </FormControl>

      <Button
        fullWidth
        variant="contained"
        disabled={loading || !emailContent}
        onClick={handleSubmit}
      >
        {loading ? <CircularProgress size={24} /> : "Generate Reply"}
      </Button>

      {error && (
        <Typography sx={{ mt: 2 }} color="error">
          {error}
        </Typography>
      )}

      {generatedEmail && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Generated Reply:
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={6}
            variant="outlined"
            value={generatedEmail}
            inputProps={{ readOnly: true }}
          />

          <Button
            sx={{ mt: 2 }}
            variant="outlined"
            onClick={() => navigator.clipboard.writeText(generatedEmail)}
          >
            Copy
          </Button>
        </Box>
      )}
    </Box>
  </Container>
);
}

export default App;
