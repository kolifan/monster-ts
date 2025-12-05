import {useContext} from "react";
import {ShmitterContext} from "../utils/context";

const Avatar = ({ size }: { size: string }) => {
    const ctx = useContext(ShmitterContext);

    if (!ctx) {throw new Error("ShmitterContext missing");}

    const { user, changeAvatar } = ctx;

    return (
        <img
            src={user.avatar}
            alt={user.name}
            className={`user-avatar ${size}`}
            onClick={() => {
                const url = prompt("Enter a new avatar URL");
                changeAvatar(url ?? undefined);
            }}
        />
    )
}

export default Avatar;