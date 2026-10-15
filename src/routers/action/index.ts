import api, { authApi } from "@/api";
import { redirect } from "react-router";
import type { ActionFunctionArgs } from "react-router";
import { AxiosError } from "axios";
import useAuthStore, { Status } from "@/store/authStore";
import { queryClient } from "@/api/query";

export const loginAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData();
  const credentials = Object.fromEntries(formData);
  // const authData = {
  //   phone: formData.get("phone"),
  //   password: formData.get("password"),
  // };
  try {
    const response = await authApi.post("login", credentials);
    if (response.status !== 200) {
      return { error: response?.data?.message || "Login Failed!" };
    }
    // const baseUrl = import.meta.env.VITE_API_URL;
    // const response =await fetch(`${baseUrl}login`,{
    //   method :"POST",
    //   headers : {
    //     "Content-Type" : "application/json"
    //   },
    //   body : JSON.stringify(credentials),
    //   credentials : "include"
    // });

    const redirectTo = new URL(request.url).searchParams.get("redirect") || "/";
    return redirect(redirectTo);
  } catch (err) {
    if (err instanceof AxiosError) {
      return err.response?.data || { error: "Login Failed!" };
    }
    console.log("Login Api Error" + err);
    throw err;
  }
};

export const logoutAction = async () => {
  try {
    const response = await api.post("logout");
    if (response.status !== 200) {
      return { error: response.data || "Logout Failed!" };
    }
    return redirect("/login");
  } catch (err) {
    if (err instanceof AxiosError) {
      return err.response?.data || { error: "Logout Failed!" };
    }
    console.log("Logout Api Error" + err);
    throw err;
  }
};


export const registerAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();
  const credentials = Object.fromEntries(formData);
  try {
    const response = await authApi.post("register", credentials);
    if (response.status !== 200) {
      return { error: response?.data?.message || "Register Failed!" };
    }
    const data = response.data ;
    authStore.setAuth(data.phone , data.token, Status.otp);

    return redirect("/register/otp");
  } catch (err) {
    if (err instanceof AxiosError) {
      return err.response?.data || { error: "Register Failed!" };
    }
    console.log("Login Api Error" + err);
    throw err;
  }
};


export const otpAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();

  const credentials = {
    phone : authStore.phone_no ,
    token : authStore.token,
    otp : formData.get("otp")
  };
  try {
    const response = await authApi.post("verify-otp", credentials);
    if (response.status !== 200) {
      return { error: response?.data?.message || "Verify OTP Failed!" };
    }
    const data = response.data ;
    authStore.setAuth(data.phone , data.verifyToken, Status.confirm);

    return redirect("/register/confirm-password");
  } catch (err) {
    if (err instanceof AxiosError) {
      return err.response?.data || { error: "Sending OTP Failed!" };
    }
    console.log("Sending OTP Error" + err);
    throw err;
  }
};


export const confirmAction = async ({ request }: ActionFunctionArgs) => {
  const authStore = useAuthStore.getState();
  const formData = await request.formData();

  const credentials = {
    phone : authStore.phone_no ,
    token : authStore.token,
    password : formData.get("password")
  };
  try {
    const response = await authApi.post("confirm-password", credentials);
    if (response.status !== 201 && response.status !== 200) {
      return { error: response?.data?.message || "Registration Failed!" };
    }
    authStore.clearAuth();
    
    return redirect("/");

  } catch (err) {
    if (err instanceof AxiosError) {
      return err.response?.data || { error: "Registration Failed!" };
    }
    console.log("Sending OTP Error" + err);
    throw err;
  }
};

export const favouriteAction = async ({ request , params }: ActionFunctionArgs) => {
  if(!params.productId){
      throw new Error("Product ID is required for favourite action");
  }
  const formData = await request.formData();
  const productId = Number(params.productId);
  const data = { 
    productId,
    favourite : formData.get("favourite") === "true" 
  }
console.log(formData.get("favourite"))
  try{
    const response = await api.patch(`user/products/toggle-favourite`, data);
    if (response.status !== 200) {
      return { error: response?.data?.message || "Favourite Action Failed!" };
    }
    await queryClient.invalidateQueries({queryKey : ["products", "detail", productId]});
    return response.data;
  }catch(err){
    if (err instanceof AxiosError) {
      return err.response?.data || { error: "Favourite Action Failed!" };
    }
    console.log("Favourite Action Error" + err);
    throw err;
  }
};