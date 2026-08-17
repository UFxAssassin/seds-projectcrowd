export type ProjectCategory =
  | "Aerospace"
  | "Propulsion"
  | "Robotics"
  | "Avionics"
  | "Space Systems"
  | "Research"
  | "Education"
  | "Other";

export type ProjectStatus =
  | "Concept"
  | "Design"
  | "Simulation"
  | "Prototype"
  | "Testing"
  | "Demonstration"
  | "Active"
  | "Fundraising";

export type MilestoneStatus = "completed" | "in-progress" | "upcoming";

export interface TeamMember {
  name: string;
  role: string;
}

export interface ProjectUpdate {
  date: string;
  title: string;
  content: string;
}

export interface FundingBreakdownItem {
  label: string;
  amount: number;
}

export interface Milestone {
  name: string;
  status: MilestoneStatus;
  description: string;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  shortDescription: string;
  description: string;
  fundingGoal: number;
  amountRaised: number;
  supporterCount: number;
  status: ProjectStatus;
  featured: boolean;
  missionObjective: string;
  whatWeAreBuilding: string;
  whyItMatters: string;
  fundingBreakdown: FundingBreakdownItem[];
  milestones: Milestone[];
  team: TeamMember[];
  mentor: string;
  updates: ProjectUpdate[];
}

export interface DemoImpactStats {
  /** Demo placeholder — not live data */
  isDemo: true;
  projects: number;
  students: number;
  fundingRaised: number;
  supporters: number;
}

export type ProjectSortOption =
  | "featured"
  | "most-funded"
  | "least-funded"
  | "newest"
  | "name";
