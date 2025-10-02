import axios from "axios"

export const postSignIn = async(params) => {
    const result = await axios.post("https://forbw.onrender.com/employees/enter", params);
    return result;
}