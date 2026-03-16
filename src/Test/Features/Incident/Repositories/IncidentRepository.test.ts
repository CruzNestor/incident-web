import { describe, it, expect, vi } from "vitest";
import AxiosHelper from "../../../../Api/AxiosHelper";
import { IncidentRepository } from "../../../../Features/Incident/Repositories/IncidentRepository";
import { getToken } from "../../../../Api/AxiosClient";

vi.mock("../../../../Api/AxiosHelper");

vi.mock("../../../../Api/AxiosClient", () => ({
  getToken: vi.fn()
}))

describe("IncidentRepository", () => {

  it("should return incident when getById is called", async () => {

    const mockIncident = {
      id: "123",
      title: "Test Incident",
      description: "Test description",
      severity: "HIGH",
      status: "OPEN",
      serviceId: "service-1"
    };

    (getToken as any).mockReturnValue("fake-token");
    (AxiosHelper.fetch as any).mockResolvedValue(mockIncident);

    const repo = IncidentRepository();

    const result = await repo.getById("123");

    expect(AxiosHelper.fetch).toHaveBeenCalled();
    expect(result).toEqual(mockIncident);
  });

});