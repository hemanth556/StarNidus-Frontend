import Api from "./api_instance";

export async function getVerificationRequests(page, signal) {
  const response = await Api.get("/companies/verification-requests", { params: { page }, signal });
  return response.data;
}

export async function saveVerificationRequest({ companyId, details }) {
  const response = companyId
    ? await Api.patch(`/companies/verification-requests/${encodeURIComponent(companyId)}`, details)
    : await Api.post("/companies", details);
  return response.data;
}

export async function getCompanyReviewQueue(page, signal) {
  const response = await Api.get("/admin/companies/pending", { params: { page }, signal });
  return { ...response.data, data: response.data.companies };
}

export async function reviewCompany({ companyId, decision, reason, expectedUpdatedAt }) {
  const response = await Api.patch(`/admin/companies/${encodeURIComponent(companyId)}/review`, {
    decision, reason, expectedUpdatedAt,
  });
  return response.data;
}
