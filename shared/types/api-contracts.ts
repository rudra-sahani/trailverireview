import { UserRole, FeedbackSource, Severity } from './common.js';
import { EvidenceNode } from './evidence.js';
import { ClaimCandidate } from './claims.js';
import { BiasFlag } from './bias.js';
import { DraftReport, FinalReport, ReportClaim } from './reports.js';
import { AuditLogEntry, AgentRunRecord } from './audit.js';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

export interface UserProfile {
  id: string;
  employee_code: string;
  full_name: string;
  email: string;
  role: UserRole;
  job_title?: string;
  department_id?: string | null;
  department_name?: string;
  team_id?: string | null;
  team_name?: string;
  manager_id?: string | null;
  organization_id?: string | null;
  organization_name?: string | null;
  avatar_url?: string | null;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface OrganizationRecord {
  id: string;
  name: string;
  logo_url?: string | null;
  industry?: string | null;
  company_size?: string | null;
  website?: string | null;
  timezone: string;
  default_review_cycle: string;
  language: string;
  review_frequency: string;
  org_code: string;
  created_at: string;
  updated_at: string;
}

export interface InvitationRecord {
  id: string;
  organization_id: string;
  organization_name?: string;
  email: string;
  role: UserRole;
  department_id?: string | null;
  department_name?: string;
  team_id?: string | null;
  team_name?: string;
  invitation_code: string;
  token: string;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
  invited_by?: string | null;
  invited_by_name?: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface CreateOrganizationRequest {
  name: string;
  logo_url?: string;
  industry?: string;
  company_size?: string;
  website?: string;
  timezone?: string;
  default_review_cycle?: string;
  language?: string;
  review_frequency?: string;
  departments?: { name: string; description?: string }[];
  teams?: { name: string; department_name?: string }[];
  managers?: { full_name: string; email: string; job_title?: string; department_name?: string }[];
}

export interface JoinOrganizationRequest {
  codeOrToken: string;
}

export interface CreateInvitationRequest {
  email: string;
  role: UserRole;
  department_id?: string;
  team_id?: string;
}

export interface AuthLoginRequest {
  email: string;
  password?: string;
}

export interface AuthLoginResponse {
  user: UserProfile;
  token: string;
  role: UserRole;
}

export interface RawFeedbackSubmission {
  reviewId?: string;
  sourceType: FeedbackSource;
  title?: string;
  content: string;
  subjectEmployeeId: string;
  authorRole: 'self' | 'peer' | 'manager';
  authorId?: string | null;
  metadata?: Record<string, any>;
}

export interface ReviewCycleRecord {
  id: string;
  employee_id: string;
  employee_name?: string;
  manager_id: string;
  manager_name?: string;
  review_period: string;
  status: string;
  started_at?: string | null;
  finalized_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface UpdateClaimDecisionRequest {
  action: 'APPROVE' | 'REJECT' | 'EDIT';
  editedText?: string | null;
  comment?: string | null;
  acknowledgedHighSeverityBias?: boolean;
}

export interface EscalatedQueueItem {
  reviewId: string;
  employeeId: string;
  employeeName: string;
  pipelineStage: string;
  failureReason: string;
  retryCount: number;
  status: string;
  createdAt: string;
}
