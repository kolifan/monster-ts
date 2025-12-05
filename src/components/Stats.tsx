import Avatar from "./Avatar";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context";

const Stats = () => {
    const ctx = useContext(ShmitterContext);
    if (!ctx) {
        throw new Error("ShmitterContext missing");
    }
    const {user, stats, incrementStatsFlrP, incrementStatsFlnP, incrementStatsFlrM, incrementStatsFlnM} = ctx;

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar size="md"/>
                {user.name}
            </div>
            <div className={'stats'} onClick={incrementStatsFlrP} onContextMenu={incrementStatsFlrM}>
                <div>Followers: {stats.followers}</div>
            </div>
            <div className={'stats'} onClick={incrementStatsFlnP} onContextMenu={incrementStatsFlnM}>
                <div>Following: {stats.following}</div>
            </div>
        </div>
    )
}

export default Stats;