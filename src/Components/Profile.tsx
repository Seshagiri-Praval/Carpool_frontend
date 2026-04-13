import { useEffect, useState } from "react"
import { type IUserDetails } from "../types/CarPool"
import { CarpoolUrls } from "../constants/carpoolurls";
import axios from "axios";

export default function Profile() {
    const [profileData, setProfileData] = useState<IUserDetails>();
    useEffect(() => {
        try {
            axios.get(CarpoolUrls.profile)
                .then(res => {
                    if (res.data) {
                        console.log(res.data, res.status, res.statusText);
                        setProfileData(res.data);
                    }
                })
                .catch(error => {
                    if (error.response) {
                        console.log(error.response, error.status, error.statusText)
                    }
                }
                )
        }
        catch (error) {
            console.log(error)
        }
    }, [])

    return (
        <div className="profile-container">
        </div>
    )
}