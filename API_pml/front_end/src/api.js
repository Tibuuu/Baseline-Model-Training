const API = "http://localhost:8000";

const request = async (path, options) => {
  const res = await fetch(API + path, options);
  if (!res.ok) {
    throw new Error("Request failed (" + res.status + ")");
  }
  return res.json();
};

const postJson = (path, body) =>
  request(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

export const postPredict = (row) => postJson("/predict", row);
export const getMetrics = () => request("/metrics");
export const getThreshold = () => request("/threshold");
export const postThreshold = (t) => postJson("/threshold", { threshold: t });
export const resetThreshold = () => request("/threshold/reset", { method: "POST" });