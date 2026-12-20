import { Box, Card, CardContent, Chip, Container, Stack, Typography } from "@mui/material";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import PersonSearchOutlinedIcon from "@mui/icons-material/PersonSearchOutlined";

const practices = [
  { icon: AutoAwesomeOutlinedIcon, title: "Learn the fundamentals", description: "Understand the ideas behind the tools before depending on a particular model or framework." },
  { icon: BuildOutlinedIcon, title: "Build a small prototype", description: "Start with one clear use case, specific inputs, and a definition of what a useful result looks like." },
  { icon: FactCheckOutlinedIcon, title: "Evaluate with real examples", description: "Try representative inputs, inspect mistakes, and improve your approach based on what you observe." },
  { icon: SecurityOutlinedIcon, title: "Check risks and limits", description: "Consider privacy, cost, reliability, and what happens when the model is wrong or unavailable." },
  { icon: PersonSearchOutlinedIcon, title: "Keep human judgment", description: "Use human review where a mistake could have a meaningful impact." },
];

const AiLearning = () => (
  <Box sx={{ minHeight: "75vh", py: { xs: 9, md: 13 }, background: (theme) => theme.palette.mode === "light" ? "radial-gradient(ellipse at 80% 8%, rgba(18,157,135,.12), transparent 35%), radial-gradient(ellipse at 5% 75%, rgba(49,87,213,.08), transparent 38%)" : "radial-gradient(ellipse at 80% 8%, rgba(18,157,135,.15), transparent 35%), radial-gradient(ellipse at 5% 75%, rgba(49,87,213,.12), transparent 38%)" }}>
    <Container maxWidth="lg">
      <Chip icon={<AutoAwesomeOutlinedIcon />} label="AI LEARNING" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700, letterSpacing: ".08em" }} />
      <Typography variant="h1" sx={{ maxWidth: 900, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2.6rem", sm: "3.8rem", md: "4.7rem" }, lineHeight: 1.05, fontWeight: 800 }}>
        Learn AI by building, testing, and evaluating.
      </Typography>
      <Typography sx={{ mt: 3, maxWidth: 760, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.85 }}>
        A practical understanding of AI comes from pairing fundamentals with small experiments. Define what a useful result looks like, inspect the output, and account for privacy, cost, and failure cases.
      </Typography>

      <Typography variant="h4" sx={{ mt: { xs: 6, md: 9 }, mb: 3, fontWeight: 750 }}>A practical learning loop</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }, gap: 2 }}>
        {practices.map(({ icon: Icon, title, description }, index) => (
          <Card key={title} variant="outlined" sx={{ height: "100%", borderRadius: 3, bgcolor: "background.paper" }}>
            <CardContent sx={{ p: 2.5 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box sx={{ display: "grid", placeItems: "center", width: 44, height: 44, borderRadius: 2, color: "primary.main", bgcolor: "action.hover" }}><Icon /></Box>
                <Typography variant="overline" color="text.secondary">STEP 0{index + 1}</Typography>
              </Stack>
              <Typography variant="h6" sx={{ mt: 2, fontWeight: 750 }}>{title}</Typography>
              <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>{description}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  </Box>
);

export default AiLearning;
