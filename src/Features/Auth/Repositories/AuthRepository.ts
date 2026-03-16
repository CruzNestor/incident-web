import AxiosHelper, { type AxiosConfig } from "../../../Api/AxiosHelper";
import type { LoginRequest, LoginResponse } from "../Models/AuthModels";

export const AuthRepository = () => {

  const login = async (data: LoginRequest): Promise<LoginResponse> => {
    const config: AxiosConfig = {
      url: 'Auth/login',
      method: 'POST',
      data: data,
      contentType: 'application/json'
    };
    return await AxiosHelper.fetch<LoginResponse>(config);
  };

  return {
    login
  }
}
