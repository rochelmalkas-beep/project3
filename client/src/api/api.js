const BASE_URL = 'http://localhost:3000';
const TIMEOUT_MS = 8000;

const JSON_HEADERS = { 'Content-Type': 'application/json' };

const STATUS_MESSAGES = {
  400: 'The request was invalid. Please check your input and try again.',
  404: 'The requested data could not be found.',
  500: 'Something went wrong on the server. Please try again later.',
};

const messageForStatus = (status) =>
  STATUS_MESSAGES[status] || 'Something went wrong. Please try again.';

const timeoutAfter = (ms) =>
  new Promise((_, reject) => {
    setTimeout(() => reject(new Error('TIMEOUT')), ms);
  });

async function sendRequest(url, options) {
  let response;
  try {
    response = await Promise.race([fetch(url, options), timeoutAfter(TIMEOUT_MS)]);
  } catch (error) {
    if (error.message === 'TIMEOUT') {
      throw new Error('The operation was not confirmed. Check the list to see if it completed before trying again.');
    }
    throw new Error('The server is unavailable. Please try again later.');
  }
  if (!response.ok) {
    throw new Error(messageForStatus(response.status));
  }
  return response.json();
}

export const getItems = (resource, params = {}) =>
  sendRequest(`${BASE_URL}/${resource}?${new URLSearchParams(params)}`);

export const addItem = (resource, data) =>
  sendRequest(`${BASE_URL}/${resource}`, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  });

export const updateItem = (resource, id, data) =>
  sendRequest(`${BASE_URL}/${resource}/${id}`, {
    method: 'PATCH',
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  });

export const deleteItem = (resource, id) =>
  sendRequest(`${BASE_URL}/${resource}/${id}`, { method: 'DELETE' });