const apiBaseUrl = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export async function submitEnquiry(payload) {
  const response = await fetch(`${apiBaseUrl}/api/enquiries`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    const validationMessage = result.errors
      ? Object.values(result.errors).flat()[0]
      : null;
    throw new Error(validationMessage || result.message || "Unable to submit your enquiry.");
  }

  return result;
}
