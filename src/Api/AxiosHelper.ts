import { type AxiosRequestConfig, type ResponseType } from "axios";
import axiosClient from "./AxiosClient";

export interface AxiosConfig {
  url: string,
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  data?: any,
  params?: Record<string, any>,
  contentType?: string,
  responseType?: ResponseType,
}

export default class AxiosHelper {

  public static async fetch<ResponseT = any>(request: AxiosConfig): Promise<ResponseT> {
    const config: AxiosRequestConfig = {
      url: request.url,
      method: request.method,
      headers: {
        'Content-Type': request.contentType ?? 'application/json'
      },
      params: request.params,
      data: request.data,
      responseType: request.responseType,
    };
    const response = await axiosClient<ResponseT>(config);
    return response.data;
  }
  
}
