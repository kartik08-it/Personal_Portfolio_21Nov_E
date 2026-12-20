import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

const NotFound = () => (
  <Container maxWidth="md" sx={{ py: { xs: 9, md: 14 }, minHeight: "65vh", display: "flex", alignItems: "center" }}>
    <Paper variant="outlined" sx={{ width: "100%", p: { xs: 3, sm: 5, md: 7 }, borderRadius: 4, textAlign: "center", position: "relative", overflow: "hidden" }}>
      <Box aria-hidden="true" sx={{ color: "primary.main", opacity: 0.12, fontFamily: "monospace", fontWeight: 800, fontSize: { xs: "5rem", sm: "8rem" }, lineHeight: 1 }}>404</Box>
      <Typography variant="h1" sx={{ mt: 1, fontFamily: '"Manrope", sans-serif', fontWeight: 800, fontSize: { xs: "2rem", sm: "2.7rem" } }}>
        This page isn’t here.
      </Typography>
      <Typography sx={{ mt: 2, mx: "auto", maxWidth: 520, color: "text.secondary", lineHeight: 1.8 }}>
        The link may be outdated, or the address may have a typo. Head back to the portfolio and find your way from there.
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} justifyContent="center" sx={{ mt: 4 }}>
        <Button variant="contained" href="/" startIcon={<HomeOutlinedIcon />}>Back to portfolio</Button>
        <Button variant="outlined" onClick={() => window.history.back()} startIcon={<ArrowBackIcon />}>Go back</Button>
      </Stack>
    </Paper>
  </Container>
);

export default NotFound;
