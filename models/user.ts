export interface SafeUser {
  githubId: string;
  username: string;
  avatarUrl: string;
  githubJoinDate: string;
  platformJoinDate: string;
  email: string | null;
  repoName: string;
  lastCommitDate: string | null;
  termsAccepted: boolean;
}
