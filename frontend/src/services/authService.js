import Cookies from "js-cookie";
import {loginUser, registerUser} from "./api";

export const login = async (email, password) => {
    const data = await loginUser(email,password) ;    
    if (data.token){
        Cookies.set("authToken", data.token, {expires: 7});
    }
    return data;
};

export const register = async (userData) => {
    return await registerUser(userData);
};

export const logout = () => {
    Cookies.remove("authToken")
}

export const isLoggedIn = () => {
    return !!Cookies.get("authToken");
}