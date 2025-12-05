import {useState} from 'react'
import './App.css'
import Navigation from "./components/Navigation";
import Body from "./components/Body";
import {ShmitterContext} from "./utils/context";

function App() {
    const [user, setUser] = useState({
        avatar: 'https://gravatar.com/avatar/000?d=monsterid',
        name: 'Monster',
    })

    const [stats, setStats] = useState({
        followers: 42,
        following: 12,
    })

    const changeAvatar = (url?: string) => {
        setUser({...user, avatar: url || user.avatar})
    }

    const incrementStatsFlrP = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        setStats(prev => ({
            ...prev,
            followers: prev.followers + 1,
        }));
    };

    const incrementStatsFlnP = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        setStats(prev => ({
            ...prev,
            following: prev.following + 1,
        }));
    };

    const incrementStatsFlrM = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        setStats(prev => ({
            ...prev,
            followers: Math.max(0, prev.followers - 1),
        }));
    };

    const incrementStatsFlnM = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        setStats(prev => ({
            ...prev,
            following: Math.max(0, prev.following - 1),
        }));
    };

    return (
        <div className={'app'}>
            <ShmitterContext.Provider value={{user, stats, changeAvatar, incrementStatsFlrP, incrementStatsFlnP, incrementStatsFlrM, incrementStatsFlnM}}>
                <Navigation/>
                <Body/>
            </ShmitterContext.Provider>
        </div>
    )
}

export default App
