// /**
//  * fetchModel - Fetch a model from the web server.
//  *
//  * @param {string} url      The URL to issue the GET request.
//  *
//  */
// function fetchModel(url) {
//   const models = null;
//   return models;
// }

// export default fetchModel;

/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url  The URL to issue the GET request.
 * @returns {Promise}   A Promise that resolves with the JSON-decoded model data.
 */
const BASE_URL = "http://localhost:8081";

function fetchModel(url, options = {}) {
  return fetch(BASE_URL + url, {
    credentials: "include", // ← 4: credentials: "include"
    ...options,
  }).then((response) => {
    if (!response.ok) {
      const error = new Error(
        `Request to ${url} failed: ${response.status} ${response.statusText}`,
      );
      error.status = response.status;
      return Promise.reject(error);
    }
    return response.json();
  });
}

export default fetchModel;