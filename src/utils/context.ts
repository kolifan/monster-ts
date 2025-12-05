import {createContext} from "react"

interface ShmitterContextValue {
    user: {avatar: string, name: string};
    stats: {followers: number, following: number}
    changeAvatar: (url?: string) => void;
    incrementStatsFlrP: (e: React.MouseEvent<HTMLDivElement>) => void;
    incrementStatsFlnP: (e: React.MouseEvent<HTMLDivElement>) => void;
    incrementStatsFlrM: (e: React.MouseEvent<HTMLDivElement>) => void;
    incrementStatsFlnM: (e: React.MouseEvent<HTMLDivElement>) => void;
}

export const ShmitterContext = createContext<ShmitterContextValue | null>(null);