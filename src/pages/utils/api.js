// src/utils/apiRequest.js

/**
 * Temporary API request helper for hackathon.
 * Supports GET, POST, PUT, DELETE requests.
 * Handles JSON requests/responses and errors.
 *
 * Usage:
 * const data = await apiRequest({ url: "/api/user/profile", method: "GET" });
 * const res = await apiRequest({ url: "/api/admin/users", method: "POST", body: { name: "John" } });
 */

export const apiRequest = async ({ url, method = "GET", body = null }) => {
  try {
    const options = {
      method,
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (body) options.body = JSON.stringify(body);

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "API request failed");
    }

    // Try to parse JSON, else return empty object
    const data = await response.json().catch(() => ({}));
    return data;
  } catch (error) {
    console.error("API Request Error:", error);
    return { error: error.message || "Something went wrong" };
  }
};
