import axios from "axios";
const API_URL = "http://localhost:5000/api/auth";

export const SignupUser = async (UserData) => {
    try {
        const res = await axios.post(`${API_URL}/signup`, UserData);
        return res.data;

    } catch (err) {
        console.log("server error,err")
    }

}

export const LoginUser = async (UserData) => {
    try {
        const res = await axios.post(`${API_URL}/login`, UserData)
        return res.data

    } catch (err) {
        console.log("server error")
    }
}