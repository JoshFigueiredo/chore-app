import { User } from './user.types';

export type TeamMemberRole = 'admin' | 'member';

export interface TeamMember {
  id: string;
  userId: string;
  teamId: string;
  role: TeamMemberRole;
  joinedAt: Date;
  user?: User;
}

export interface Team {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
  members?: TeamMember[];
}

export interface CreateTeamDto {
  name: string;
  description?: string;
}

export interface UpdateTeamDto {
  name?: string;
  description?: string | null;
}

export interface AddTeamMemberDto {
  userId: string;
  role?: TeamMemberRole;
}
