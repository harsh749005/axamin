import axios from "axios";
export const getAccessToken = async (firebaseToken) => {
    try {
const response = await axios.post(
    "https://gate-server-new.salmonsmoke-2ff84997.centralindia.azurecontainerapps.io/user/exchange-token",
    { firebase_token: firebaseToken },    // <-- put token inside the body
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
        );
        // console.log("i got response",response)
        const { access_token:token } = response.data;
        // also store it in local storage
        // localStorage.setItem("token",  token );
        // console.log("i got token",token)
        return token;
    } catch (error) {
        console.error("Error getting access token:", error);
        return null;
    }
}