import ApplicationApi from "../api/ApplicationApi";

export async function submitFeedback(payload) {
  return await ApplicationApi.post("/feedbacks", payload);
}
