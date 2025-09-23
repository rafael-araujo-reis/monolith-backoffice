export interface UserProfile {
  uid: string;
  displayName: string;
  role: 'admin' | 'user' | 'manager' | string;
}
