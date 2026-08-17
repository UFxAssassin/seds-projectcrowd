import type { DemoImpactStats, Project, ProjectCategory } from "./types";

/** Demo placeholder metrics — not connected to live data */
export const demoImpactStats: DemoImpactStats = {
  isDemo: true,
  projects: 12,
  students: 64,
  fundingRaised: 840000,
  supporters: 127,
};

export const projectCategories: ProjectCategory[] = [
  "Aerospace",
  "Propulsion",
  "Robotics",
  "Avionics",
  "Space Systems",
  "Research",
  "Education",
  "Other",
];

export const projects: Project[] = [
  {
    slug: "janus",
    name: "JANUS",
    category: "Aerospace",
    shortDescription:
      "Dual-stage experimental rocketry platform for suborbital research payloads and recovery systems validation.",
    description:
      "JANUS is an experimental rocketry initiative focused on developing recoverable launch vehicles for university-scale research payloads. The team is iterating on propulsion, guidance, and recovery subsystems under structured test campaigns.",
    fundingGoal: 350000,
    amountRaised: 218000,
    supporterCount: 34,
    status: "Prototype",
    featured: true,
    missionObjective:
      "Demonstrate a recoverable two-stage sounding rocket capable of carrying a 2 kg research payload to 3 km apogee with telemetry downlink.",
    whatWeAreBuilding:
      "A modular airframe with integrated avionics bay, solid propulsion stack, parachute recovery, and ground support equipment for pre-flight checks.",
    whyItMatters:
      "Hands-on rocketry experience accelerates systems engineering skills and creates a testbed for future SEDS launch programs.",
    fundingBreakdown: [
      { label: "Propulsion & motors", amount: 95000 },
      { label: "Avionics & sensors", amount: 72000 },
      { label: "Airframe & materials", amount: 68000 },
      { label: "Ground systems", amount: 45000 },
      { label: "Testing & logistics", amount: 70000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Mission requirements and safety framework defined.",
      },
      {
        name: "Design",
        status: "completed",
        description: "CAD models and structural analysis completed.",
      },
      {
        name: "Simulation",
        status: "completed",
        description: "6-DOF trajectory and recovery simulations validated.",
      },
      {
        name: "Prototype",
        status: "in-progress",
        description: "First integrated vehicle assembly underway.",
      },
      {
        name: "Testing",
        status: "upcoming",
        description: "Static fire and subscale flight tests scheduled.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "Full-scale demonstration flight campaign.",
      },
    ],
    team: [
      { name: "A. Sharma", role: "Project Lead" },
      { name: "R. Patel", role: "Propulsion Engineer" },
      { name: "K. Reddy", role: "Avionics Lead" },
      { name: "S. Nair", role: "Structures" },
    ],
    mentor: "Dr. [Mentor Name] — Aerospace Engineering (placeholder)",
    updates: [
      {
        date: "2026-07-12",
        title: "Avionics bench testing complete",
        content:
          "Telemetry stack verified on the bench with simulated flight profiles. Demo data only.",
      },
      {
        date: "2026-06-03",
        title: "Airframe tooling finalized",
        content:
          "Composite layup fixtures prepared for the next prototype iteration.",
      },
    ],
  },
  {
    slug: "artemis",
    name: "ARTEMIS",
    category: "Space Systems",
    shortDescription:
      "CubeSat bus development for Earth observation experiments and onboard systems integration.",
    description:
      "ARTEMIS develops a university-scale CubeSat platform for payload integration, power management, and communication subsystem testing in a mission-representative architecture.",
    fundingGoal: 500000,
    amountRaised: 312000,
    supporterCount: 41,
    status: "Design",
    featured: true,
    missionObjective:
      "Deliver a 1U CubeSat engineering model with validated EPS, ADCS interface, and UHF downlink for campus ground station tests.",
    whatWeAreBuilding:
      "Stacked PCB architecture, solar deployment mechanism mockup, thermal model correlation fixtures, and flat-sat integration rig.",
    whyItMatters:
      "Space systems experience bridges mechanical, electrical, and software disciplines essential for aerospace careers.",
    fundingBreakdown: [
      { label: "EPS & power", amount: 110000 },
      { label: "Communication", amount: 85000 },
      { label: "Structure & deployables", amount: 72000 },
      { label: "ADCS components", amount: 98000 },
      { label: "Integration & testing", amount: 135000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Mission concept and CONOPS drafted.",
      },
      {
        name: "Design",
        status: "in-progress",
        description: "Subsystem interfaces and PCB layouts in review.",
      },
      {
        name: "Simulation",
        status: "upcoming",
        description: "Orbital thermal and power budget simulations.",
      },
      {
        name: "Prototype",
        status: "upcoming",
        description: "Engineering model assembly.",
      },
      {
        name: "Testing",
        status: "upcoming",
        description: "Vibration and thermal vacuum campaign planning.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "End-to-end ground segment demonstration.",
      },
    ],
    team: [
      { name: "V. Iyer", role: "Mission Systems Lead" },
      { name: "P. Gupta", role: "EPS Engineer" },
      { name: "M. Khan", role: "Comms Subsystem" },
      { name: "L. Das", role: "Mechanical Integration" },
    ],
    mentor: "Dr. [Mentor Name] — Space Technology (placeholder)",
    updates: [
      {
        date: "2026-07-28",
        title: "Flat-sat integration milestone",
        content:
          "Power and OBC boards mated on the integration table. Placeholder update.",
      },
    ],
  },
  {
    slug: "hyperion",
    name: "HYPERION",
    category: "Propulsion",
    shortDescription:
      "Electric propulsion testbed for plasma diagnostics and power processing unit characterization.",
    description:
      "HYPERION builds a laboratory-scale electric propulsion test facility to characterize thruster performance, plume behavior, and power electronics under controlled conditions.",
    fundingGoal: 420000,
    amountRaised: 189000,
    supporterCount: 22,
    status: "Simulation",
    featured: true,
    missionObjective:
      "Establish a vacuum-capable test setup with instrumentation for thrust stand measurements and plume imaging.",
    whatWeAreBuilding:
      "Vacuum chamber interface, thrust measurement rig, high-voltage power processing mockups, and diagnostic sensor suite.",
    whyItMatters:
      "Propulsion research infrastructure enables repeatable experiments and publishable student research outputs.",
    fundingBreakdown: [
      { label: "Vacuum & fixtures", amount: 140000 },
      { label: "Power electronics", amount: 95000 },
      { label: "Diagnostics", amount: 78000 },
      { label: "Safety systems", amount: 52000 },
      { label: "Consumables & ops", amount: 55000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Test requirements and safety review completed.",
      },
      {
        name: "Design",
        status: "completed",
        description: "Chamber interface and electrical schematics approved.",
      },
      {
        name: "Simulation",
        status: "in-progress",
        description: "Plume and thermal models under validation.",
      },
      {
        name: "Prototype",
        status: "upcoming",
        description: "Hardware-in-the-loop assembly.",
      },
      {
        name: "Testing",
        status: "upcoming",
        description: "Calibration and baseline performance runs.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "Open-lab demonstration for collaborators.",
      },
    ],
    team: [
      { name: "N. Bose", role: "Propulsion Lead" },
      { name: "H. Mehta", role: "Power Systems" },
      { name: "T. Roy", role: "Vacuum Systems" },
    ],
    mentor: "Dr. [Mentor Name] — Plasma Propulsion (placeholder)",
    updates: [
      {
        date: "2026-06-19",
        title: "Simulation pipeline updated",
        content:
          "New mesh refinement for near-field plume analysis. Demo content.",
      },
    ],
  },
  {
    slug: "athena",
    name: "ATHENA",
    category: "Research",
    shortDescription:
      "Open research platform for microgravity experiment design and STEM outreach modules.",
    description:
      "ATHENA connects research-oriented student teams with structured experiment design workflows, documentation standards, and outreach materials for campus STEM programs.",
    fundingGoal: 180000,
    amountRaised: 142000,
    supporterCount: 18,
    status: "Active",
    featured: true,
    missionObjective:
      "Publish reproducible experiment protocols and deliver hands-on workshops for secondary school outreach.",
    whatWeAreBuilding:
      "Experiment kits, documentation portal content, drop-tower analog setups, and curriculum-aligned lab guides.",
    whyItMatters:
      "Research literacy and outreach amplify the impact of technical projects beyond the lab.",
    fundingBreakdown: [
      { label: "Experiment hardware", amount: 48000 },
      { label: "Documentation & media", amount: 32000 },
      { label: "Workshop materials", amount: 38000 },
      { label: "Travel & events", amount: 28000 },
      { label: "Contingency", amount: 34000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Research themes and outreach plan defined.",
      },
      {
        name: "Design",
        status: "completed",
        description: "Experiment protocols drafted and peer-reviewed.",
      },
      {
        name: "Simulation",
        status: "completed",
        description: "Analytical models for drop experiments validated.",
      },
      {
        name: "Prototype",
        status: "completed",
        description: "Pilot kits assembled for internal testing.",
      },
      {
        name: "Testing",
        status: "in-progress",
        description: "Workshop pilots with campus partners.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "Public showcase and open documentation release.",
      },
    ],
    team: [
      { name: "E. Thomas", role: "Research Lead" },
      { name: "J. Fernandes", role: "Education Coordinator" },
      { name: "D. Singh", role: "Lab Operations" },
    ],
    mentor: "Dr. [Mentor Name] — Science Education (placeholder)",
    updates: [
      {
        date: "2026-08-01",
        title: "Pilot workshop completed",
        content:
          "First outreach session delivered on campus. Attendance and feedback are placeholder metrics.",
      },
    ],
  },
  {
    slug: "archangel",
    name: "ARCHANGEL",
    category: "Robotics",
    shortDescription:
      "Autonomous aerial platform for inspection missions with sensor fusion and mission planning stack.",
    description:
      "ARCHANGEL develops an autonomous aerospace systems testbed combining guidance algorithms, perception pipelines, and mission planning for structured inspection scenarios.",
    fundingGoal: 380000,
    amountRaised: 156000,
    supporterCount: 12,
    status: "Testing",
    featured: true,
    missionObjective:
      "Fly repeatable autonomous inspection missions in a controlled range with logged telemetry and post-flight analysis.",
    whatWeAreBuilding:
      "Custom airframe, autopilot integration, LiDAR/camera fusion stack, and ground control mission planner.",
    whyItMatters:
      "Autonomous systems expertise is critical for modern aerospace, defense, and robotics applications.",
    fundingBreakdown: [
      { label: "Airframe & actuators", amount: 88000 },
      { label: "Sensors & compute", amount: 102000 },
      { label: "Software tooling", amount: 45000 },
      { label: "Range & safety", amount: 62000 },
      { label: "Field testing", amount: 83000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Use cases and safety case established.",
      },
      {
        name: "Design",
        status: "completed",
        description: "Airframe and avionics architecture frozen.",
      },
      {
        name: "Simulation",
        status: "completed",
        description: "Hardware-in-the-loop sims for mission profiles.",
      },
      {
        name: "Prototype",
        status: "completed",
        description: "Alpha vehicle assembled and bench tested.",
      },
      {
        name: "Testing",
        status: "in-progress",
        description: "Incremental flight test campaign underway.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "Autonomous mission demo for stakeholders.",
      },
    ],
    team: [
      { name: "C. Alvarez", role: "Autonomy Lead" },
      { name: "B. Chen", role: "Perception Engineer" },
      { name: "F. Okonkwo", role: "Flight Test" },
      { name: "G. Park", role: "GNC" },
    ],
    mentor: "Dr. [Mentor Name] — Autonomous Systems (placeholder)",
    updates: [
      {
        date: "2026-07-05",
        title: "Hover stability tests",
        content:
          "Closed-loop hover segments logged in the test range. Demo telemetry only.",
      },
    ],
  },
  {
    slug: "orion-link",
    name: "ORION LINK",
    category: "Avionics",
    shortDescription:
      "Software-defined radio ground station module for satellite pass tracking and link budget validation.",
    description:
      "ORION LINK builds a portable SDR ground station for receiving beacon signals and validating link budgets during CubeSat development and field tests.",
    fundingGoal: 220000,
    amountRaised: 88000,
    supporterCount: 9,
    status: "Design",
    featured: false,
    missionObjective:
      "Track amateur-band beacon signals with automated pass prediction and archived IQ captures.",
    whatWeAreBuilding:
      "SDR rack, antenna rotator interface, pass scheduling software, and calibration sources.",
    whyItMatters:
      "Ground segment capability is essential for any student space mission lifecycle.",
    fundingBreakdown: [
      { label: "RF front-end", amount: 65000 },
      { label: "Antenna system", amount: 48000 },
      { label: "Compute & storage", amount: 42000 },
      { label: "Software licenses", amount: 28000 },
      { label: "Integration", amount: 37000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Link budget and station requirements set.",
      },
      {
        name: "Design",
        status: "in-progress",
        description: "RF chain and software architecture in progress.",
      },
      {
        name: "Simulation",
        status: "upcoming",
        description: "Pass prediction and demod simulation.",
      },
      {
        name: "Prototype",
        status: "upcoming",
        description: "Bench prototype assembly.",
      },
      {
        name: "Testing",
        status: "upcoming",
        description: "Live sky tests with reference beacons.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "Campus ground station demo day.",
      },
    ],
    team: [
      { name: "I. Malik", role: "RF Lead" },
      { name: "O. Pereira", role: "Software" },
    ],
    mentor: "Dr. [Mentor Name] — Communications (placeholder)",
    updates: [
      {
        date: "2026-05-22",
        title: "Architecture review",
        content: "Preliminary RF chain diagram circulated to mentors.",
      },
    ],
  },
  {
    slug: "helios-edu",
    name: "HELIOS EDU",
    category: "Education",
    shortDescription:
      "Structured curriculum for introductory orbital mechanics and mission design workshops.",
    description:
      "HELIOS EDU packages mission design exercises, orbital mechanics labs, and instructor guides for semester-long aerospace education modules.",
    fundingGoal: 120000,
    amountRaised: 54000,
    supporterCount: 15,
    status: "Fundraising",
    featured: false,
    missionObjective:
      "Deploy a modular curriculum adopted by three campus clubs within the academic year.",
    whatWeAreBuilding:
      "Lab manuals, simulation worksheets, instructor slides, and assessment rubrics.",
    whyItMatters:
      "Consistent education pathways grow the pipeline of students ready for advanced projects.",
    fundingBreakdown: [
      { label: "Content development", amount: 42000 },
      { label: "Lab licenses", amount: 28000 },
      { label: "Print & distribution", amount: 18000 },
      { label: "Workshop events", amount: 32000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Learning outcomes defined with faculty input.",
      },
      {
        name: "Design",
        status: "in-progress",
        description: "Module sequencing and assessments drafted.",
      },
      {
        name: "Simulation",
        status: "upcoming",
        description: "Interactive sim exercises integrated.",
      },
      {
        name: "Prototype",
        status: "upcoming",
        description: "Pilot cohort materials released.",
      },
      {
        name: "Testing",
        status: "upcoming",
        description: "Feedback collection and revision cycle.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "Open curriculum launch event.",
      },
    ],
    team: [
      { name: "R. Menon", role: "Curriculum Lead" },
      { name: "S. Lee", role: "Instructional Design" },
    ],
    mentor: "Dr. [Mentor Name] — Aerospace Education (placeholder)",
    updates: [
      {
        date: "2026-06-30",
        title: "Module outline published",
        content: "Draft syllabus shared for internal review. Demo content.",
      },
    ],
  },
  {
    slug: "aether-gnc",
    name: "AETHER GNC",
    category: "Avionics",
    shortDescription:
      "Guidance, navigation, and control firmware stack for sounding rocket and UAV test vehicles.",
    description:
      "AETHER GNC develops reusable flight software modules for attitude estimation, control allocation, and mission state management across SEDS vehicle platforms.",
    fundingGoal: 290000,
    amountRaised: 124000,
    supporterCount: 11,
    status: "Simulation",
    featured: false,
    missionObjective:
      "Certify a GNC software baseline against hardware-in-the-loop test scenarios shared across teams.",
    whatWeAreBuilding:
      "Embedded firmware, simulation harness, sensor calibration tools, and flight logging pipeline.",
    whyItMatters:
      "Shared avionics software reduces duplication and raises reliability across projects.",
    fundingBreakdown: [
      { label: "Dev boards & sensors", amount: 72000 },
      { label: "HIL rig", amount: 68000 },
      { label: "Software tooling", amount: 38000 },
      { label: "Documentation", amount: 24000 },
      { label: "Test campaigns", amount: 88000 },
    ],
    milestones: [
      {
        name: "Concept",
        status: "completed",
        description: "Software requirements and interfaces agreed.",
      },
      {
        name: "Design",
        status: "completed",
        description: "Module architecture and API contracts defined.",
      },
      {
        name: "Simulation",
        status: "in-progress",
        description: "HIL scenarios expanded for multi-vehicle configs.",
      },
      {
        name: "Prototype",
        status: "upcoming",
        description: "Flight-ready firmware branch tagged.",
      },
      {
        name: "Testing",
        status: "upcoming",
        description: "Closed-loop bench and tethered tests.",
      },
      {
        name: "Demonstration",
        status: "upcoming",
        description: "Cross-team integration demo.",
      },
    ],
    team: [
      { name: "Y. Nakamura", role: "GNC Lead" },
      { name: "W. Hughes", role: "Embedded Systems" },
      { name: "Z. Ahmed", role: "Simulation" },
    ],
    mentor: "Dr. [Mentor Name] — Flight Software (placeholder)",
    updates: [
      {
        date: "2026-07-18",
        title: "HIL scenario pack v0.3",
        content: "Added failure injection cases for sensor dropout.",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
