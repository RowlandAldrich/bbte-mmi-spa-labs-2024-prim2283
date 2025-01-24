import { User } from '../interface/User';

export const hasRole = (user: User | null, role: string): boolean => {
  return user?.role === role;
};
