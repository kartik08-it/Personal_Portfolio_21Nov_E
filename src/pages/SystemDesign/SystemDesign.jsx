import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import DataObjectIcon from "@mui/icons-material/DataObject";
import InsightsIcon from "@mui/icons-material/Insights";

const steps = [
  ["01", "Understand the problem", "Clarify users, core journeys, constraints, and what success looks like."],
  ["02", "Set the boundaries", "Estimate traffic and data, then define the first version and its non goals."],
  ["03", "Model the domain", "Choose the main entities, APIs, ownership rules, and consistency needs."],
  ["04", "Draw the architecture", "Connect clients, services, storage, and asynchronous work around the key flows."],
  ["05", "Follow the hard paths", "Trace failure, retries, load spikes, security, and observability through the design."],
  ["06", "Explain the trade offs", "Compare viable options and record why the chosen design fits the constraints."],
];

const layers = [
  ["Clients", "Candidate app · Admin console"],
  ["Edge", "CDN · Load balancer · Rate limits"],
  ["Application", "Auth · Exam API · Session service"],
  ["Async work", "Queue · Workers · Notifications"],
  ["Data", "Relational DB · Cache · Object storage"],
];

const decisions = [
  ["Data ownership", "Keep exam, attempt, and user records clearly owned; enforce important invariants at the service boundary."],
  ["Long-running work", "Move report generation and notifications to background workers so user requests stay responsive."],
  ["Reliability", "Use idempotent writes, bounded retries, and explicit states so a retry does not create duplicate work."],
  ["Visibility", "Track request latency, queue age, and failure rates; include correlation IDs in logs for tracing a journey."],
];

const SystemDesign = () => (
  <Box sx={{ overflow: "hidden" }}>
    <Box sx={{ py: { xs: 8, md: 12 }, background: (t) => t.palette.mode === "light" ? "radial-gradient(ellipse at 82% 10%, rgba(18,157,135,.11), transparent 36%), radial-gradient(ellipse at 8% 72%, rgba(49,87,213,.08), transparent 35%)" : "radial-gradient(ellipse at 82% 10%, rgba(18,157,135,.13), transparent 36%), radial-gradient(ellipse at 8% 72%, rgba(49,87,213,.12), transparent 35%)" }}>
      <Container maxWidth="lg">
        <Chip icon={<AccountTreeIcon />} label="SYSTEM DESIGN" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700, letterSpacing: ".08em" }} />
        <Typography variant="h1" sx={{ maxWidth: 900, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2.6rem", sm: "3.8rem", md: "4.7rem" }, lineHeight: 1.05, fontWeight: 800 }}>
          Turning a product problem into a system that can grow.
        </Typography>
        <Typography sx={{ mt: 3, maxWidth: 760, color: "text.secondary", fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.85 }}>
          My system design process starts with the people and the workload. I make the requirements explicit, sketch the simplest architecture that meets them, then work through the trade offs and failure cases.
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ mt: 4 }}>
          <Button variant="contained" href="#approach" endIcon={<ArrowForwardIcon />}>See my approach</Button>
          <Button variant="outlined" href="/#projects">Explore projects</Button>
        </Stack>
      </Container>
    </Box>

    <Container id="approach" maxWidth="lg" sx={{ py: { xs: 7, md: 10 }, scrollMarginTop: 96 }}>
      <Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: ".12em" }}>A repeatable process</Typography>
      <Typography variant="h2" sx={{ mt: 1, fontWeight: 750, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2rem", md: "2.8rem" } }}>How I work through a design</Typography>
      <Typography sx={{ mt: 2, mb: 4, color: "text.secondary", maxWidth: 700, lineHeight: 1.8 }}>A good design is easy to explain. Each step narrows uncertainty before adding complexity.</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }, gap: 2 }}>
        {steps.map(([number, title, body]) => (
          <Paper key={number} variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "background.paper" }}>
            <Typography color="primary.main" sx={{ fontFamily: "monospace", fontWeight: 800 }}>{number}</Typography>
            <Typography variant="h6" sx={{ mt: 1.5, fontWeight: 750 }}>{title}</Typography>
            <Typography sx={{ mt: 1, color: "text.secondary", lineHeight: 1.75 }}>{body}</Typography>
          </Paper>
        ))}
      </Box>
    </Container>

    <Box sx={{ bgcolor: "action.hover", py: { xs: 7, md: 10 } }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: "column", md: "row" }} spacing={5} alignItems="flex-start">
          <Box flex={0.85}>
            <Chip icon={<DataObjectIcon />} label="EXAMPLE WALKTHROUGH" size="small" variant="outlined" color="primary" />
            <Typography variant="h2" sx={{ mt: 2, fontWeight: 750, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2rem", md: "2.7rem" } }}>An online exam platform</Typography>
            <Typography sx={{ mt: 2, color: "text.secondary", lineHeight: 1.85 }}>A high level starting point for a platform where candidates take scheduled exams and administrators review results. The design keeps the critical exam flow separate from slower background work.</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 2 }}>
              {["Reliable submissions", "Burst traffic", "Async reporting"].map((x) => <Chip key={x} label={x} size="small" sx={{ mt: 1 }} />)}
            </Stack>
          </Box>
          <Paper variant="outlined" sx={{ flex: 1.15, width: "100%", p: { xs: 2, md: 3 }, borderRadius: 3 }}>
            <Stack spacing={1.25}>
              {layers.map(([title, details], i) => (
                <Box key={title}>
                  <Paper elevation={0} sx={{ p: 2, borderRadius: 2, border: "1px solid", borderColor: "divider", bgcolor: "background.default" }}>
                    <Stack direction={{ xs: "column", sm: "row" }} spacing={1} justifyContent="space-between" alignItems={{ sm: "center" }}>
                      <Typography sx={{ fontWeight: 750 }}>{title}</Typography>
                      <Typography variant="body2" color="text.secondary">{details}</Typography>
                    </Stack>
                  </Paper>
                  {i < layers.length - 1 && <Typography aria-hidden="true" align="center" color="primary.main" sx={{ height: 20, lineHeight: "20px", fontWeight: 800 }}>↓</Typography>}
                </Box>
              ))}
            </Stack>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 2 }}>Conceptual architecture · components are selected to match requirements and scale.</Typography>
          </Paper>
        </Stack>
      </Container>
    </Box>

    <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "flex-end" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box><Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: ".12em" }}>Design details</Typography><Typography variant="h2" sx={{ mt: 1, fontWeight: 750, fontFamily: '"Manrope", sans-serif', fontSize: { xs: "2rem", md: "2.8rem" } }}>Decisions I make explicit</Typography></Box>
        <InsightsIcon color="primary" sx={{ fontSize: 38 }} />
      </Stack>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2.5 }}>
        {decisions.map(([title, body]) => <Box key={title}><Typography variant="h6" sx={{ fontWeight: 750 }}>{title}</Typography><Typography sx={{ mt: 1, color: "text.secondary", lineHeight: 1.8 }}>{body}</Typography><Divider sx={{ mt: 2.5 }} /></Box>)}
      </Box>
      <Paper variant="outlined" sx={{ mt: 6, p: { xs: 3, md: 4 }, borderRadius: 3, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
        <Box><Typography variant="h5" sx={{ fontWeight: 750 }}>Want to see how I build?</Typography><Typography sx={{ mt: 1, color: "text.secondary" }}>Explore the projects and product work in my portfolio.</Typography></Box>
        <Button variant="contained" href="/#projects" endIcon={<ArrowForwardIcon />}>View projects</Button>
      </Paper>
    </Container>
  </Box>
);

export default SystemDesign;
