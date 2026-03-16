import AxiosHelper, { type AxiosConfig } from "../../../Api/AxiosHelper";
import type { PagedResponse } from "../../../Shared/Models/PagedModels";
import type { FilterIncidentRequest, IncidentRequest, IncidentResponse } from "../Models/IncidentModels";

export const IncidentRepository = () => {

  const getAll = async (filter: FilterIncidentRequest): Promise<PagedResponse<IncidentResponse>> => {
    const config: AxiosConfig = {
      url: 'Incident',
      method: 'GET',
      params: filter,
      contentType: "multipart/form-data"
    };
    return await AxiosHelper.fetch<PagedResponse<IncidentResponse>>(config);
  };

  const getById = async (id: string): Promise<IncidentResponse> => {
    const config: AxiosConfig = {
      url: `Incident/${id}`,
      method: 'GET',
      contentType: 'application/json'
    };
    return await AxiosHelper.fetch<IncidentResponse>(config);
  };

  const create = async (data: IncidentRequest): Promise<IncidentResponse> => {
    const config: AxiosConfig = {
      url: 'Incident',
      method: 'POST',
      contentType: 'application/json',
      data: data
    };
    return await AxiosHelper.fetch<IncidentResponse>(config);
  };

  const updateStatus = async (id: string, status: string): Promise<IncidentResponse> => {
    const config: AxiosConfig = {
      url: `Incident/${id}/${status}`,
      method: 'PATCH',
      contentType: 'application/json'
    };
    return await AxiosHelper.fetch<IncidentResponse>(config);
  };

  return {
    getAll,
    getById,
    create,
    updateStatus
  }
}