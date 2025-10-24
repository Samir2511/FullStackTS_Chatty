export interface JwtPayload {
    userId: string;
    email: string;
    name?: string | undefined;
    role?: string | undefined;
    profilePic?: string | undefined;
}

export interface TokenResponse {
    accessToken: string;
    user: {
        id: string;
        email: string;
        role?: string;
    }
}

export const UserRole = {
  USER: "user",
  MOD: "moderator",
  ADMIN: "admin",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];


export interface registerUserData {
    userId: string;
    name: string;
    email: string;
    profilePic?: string | undefined;
    role?: string | undefined;
    accessToken?: string;
}
