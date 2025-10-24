import { create } from "zustand";
import {axiosInstance, setAccessToken} from "../lib/axios";
import toast from "react-hot-toast";
import {io} from "socket.io-client";


export const useAuthStore = create((set, get) => ({
    authUser: null,
    isRegistering: false,
    isLoggingIn: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,
    onlineUsers: [],
    socket: null,

    checkAuth: async () => {
        try {
            const refreshRes  = await axiosInstance.post("/auth/refresh");
            
            setAccessToken(refreshRes.data.accessToken);
            
            const userRes = await axiosInstance.get("/auth/check");
            set({ authUser: userRes.data });

            get().connectSocket();
        } catch (error) {
            set({authUser: null});
        } finally {
            set({isCheckingAuth: false});
        }
    },

    register: async(data) => {
        set({isRegistering: true});
        try {
           const res = await axiosInstance.post("/auth/register", data);
           if (res.data.accessToken) {
                setAccessToken(res.data.accessToken);
            }
           set({authUser: res.data});
           toast.success("Registration successful!");
           get().connectSocket();
        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        } finally {
            set({isRegistering: false});
        }
    },
    login: async(data) => {
        set({isLoggingIn: true});
        try {
            const res = await axiosInstance.post("/auth/login", {email: data.email, password: data.password});
            
            if (res.data.accessToken) {
                setAccessToken(res.data.accessToken);
            }
            set({authUser: res.data});
            toast.success("Login successful!");
            get().connectSocket();
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
        } finally {
            set({isLoggingIn: false});
        }
    },
    logout: async() => {
        try {
            await axiosInstance.post("/auth/logout");
            setAccessToken(null);
            set({authUser: null});
            toast.success("Logged out successfully");
            get().disconnectSocket();
        } catch (error) {
            toast.error(error.response?.data?.message || "Logout failed");
        }
    },
    updateProfile: async(data) => {
        set({isUpdatingProfile: true});
        try {
            const res = await axiosInstance.put("/auth/update-profile", data);
            set({authUser: res.data});
            toast.success("Profile updated successfully!");
        } catch (error) {
            toast.error(error.response?.data?.message || "Profile update failed");
        } finally {
            set({isUpdatingProfile: false});
        }
    },

    connectSocket: () => {
        const {authUser} = get();
        if (!authUser || get().socket?.connected) return;
        
        const socket = io(import.meta.env.VITE_BASE_URL || "http://localhost:8000", {
            query: {
                userId: authUser.userId
            }
        });
        socket.connect();
        set({socket: socket});
        socket.on("getOnlineUsers", (userIds) => {
            set({onlineUsers: userIds});
        });
    },
    disconnectSocket: () => {
        if(get().socket?.connected) get().socket.disconnect();
    },
}));
