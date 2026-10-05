export type ProjectStatus = "en_cours" | "termine" | "en_attente";
export type StepStatus = "termine" | "en_cours" | "a_venir";
export type DeliverableKind = "pdf" | "xlsx" | "zip" | "link";

export type Step = {
  title: string;
  status: StepStatus;
  progress: number;
};

export type Deliverable = {
  id?: number;
  name: string;
  kind: DeliverableKind;
  size?: string;
  isInvoice?: boolean;
  href?: string;
  hasFile?: boolean;
};

export type Project = {
  id: string;
  title: string;
  client: string;
  service: string;
  status: ProjectStatus;
  statusLabel: string;
  progress: number;
  dates: { label: string; value: string }[];
  steps: Step[];
  deliverables: Deliverable[];
};