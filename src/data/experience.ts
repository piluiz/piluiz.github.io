export const experience: { company: string; role: string; team?: string; dates: string; year: string; bullets: string[] }[] = [
  {
    company: "NVIDIA",
    role: "Architecture Modeling Intern",
    dates: "May 2026 – Aug 2026",
    year: "2026",
    bullets: [
      "Extended a C++ GPU performance model and used it to study architecture trade-offs across GPU configurations",
    ],
  },
  {
    company: "NVIDIA",
    role: "Tegra Systems Architecture Intern",
    team: "Tegra SoC Architecture",
    dates: "May 2025 – Aug 2025",
    year: "2025",
    bullets: [
      "Built a modular, LLM-driven Python framework for SoC design-space exploration that runs architecture simulations, analyzes the results, and iteratively proposes new configurations",
    ],
  },
  {
    company: "Applied Invention",
    role: "Software Engineer",
    team: "Robotics",
    dates: "Aug 2023 – Mar 2025",
    year: "2023–25",
    bullets: [
      "Designed a multithreaded C++ / ROS 2 control architecture for a 40 ft greenhouse gantry robot, including its interfaces to motor controllers and sensors over CAN",
      "Designed core parts of the greenhouse climate-control system, including data collection and storage, APIs, and automated actuator control",
    ],
  },
  {
    company: "Meta",
    role: "Software Engineer Intern",
    team: "Mobile Product Runtimes",
    dates: "May 2022 – Aug 2022",
    year: "2022",
    bullets: [
      "Profiled plugins in the Facebook Android app and optimized their code for a 12% speedup in app load time for over 50 million users",
      "Built a full-stack tool for my team to process A/B test data from SQL databases in Python and review the results in a React front end",
    ],
  },
  {
    company: "NVIDIA",
    role: "Computer Architecture Intern",
    team: "Streaming Multiprocessor Architecture",
    dates: "May 2021 – Aug 2021",
    year: "2021",
    bullets: [
      "Wrote directed workloads and microbenchmarks to characterize the power efficiency of the Streaming Multiprocessor (SM), targeting specific parts of the memory hierarchy and execution pipeline",
      "Built a pipeline for comparative power studies and analyzed per-unit energy data to identify inefficiencies",
    ],
  },
];
