const endpoint = 'https://wss.nbpdcl.co.in/fgweb/web/json/plugin/com.fluentgrid.cp.api.SpmIntegrationsData/service';
const headers = {
  Accept: 'application/json, text/plain, */*',
  'Accept-Language': 'en-IN,en-GB;q=0.9,en-US;q=0.8,en;q=0.7',
  'Content-Type': 'application/json',
  Origin: 'https://wss.nbpdcl.co.in',
  Referer: 'https://wss.nbpdcl.co.in/cportal/'
};

const accountRequests = [
  {
    label: 'New Wala',
    payload: {
      encryptedKey: 'cHekwEjLeePSCha7SF37LyfdzM5KZGPeYjJojzCwvH93eM6h2pF9U4iBGQvahN+jidtVAh3GA9TnG7kq3P8NF7iw1uBPmVZvqhP32TW3q87l+aWXges4iqGTKeVIXcLWHYWa/KsUITxVqAAU7IrsG5xR8Owj7bqp1JHyb5f56f4ewKnYffRY5NTBMkjHGyxtZ7tk1fXlMsUsT7mOrTmhmPugdHTYojcw9/0dJfxCo1tlAUhIGiiMYbAyMTiCuFhnvpJxrlYW7EMf07GGbYpaTDBBa0pUpgAXRXKqA9ExeLh3ZKBp5dT2X62lMejcVhZuJO+WP6tPYLLL3FHLPoHROQ==',
      payload: 'b6QafmxSfBv5NRoBCsS2HtMcBU6D15cCR+IOiKMVW3u/6gTT11XNH2sxnOpotcszDx36AkohWgqcjWqF0Dnq1DMDKbudlGNyMcFYuTFsZMe83RPs5HIRPO+CAzg0iz6l3klhKYg2JdE5AK37gRPxzokpDApUFUpvTL6i0WlWhTV9GlGjxzED4Td2Dw43LC2/MSIRPyfhGNM4ca4BFx1qNaQYEVWNmEtck9vcBL4jZEk=',
      iv: '60ff831ca922bca5d903997683ee89e8'
    }
  },
  {
    label: 'Purna Ghar Wala',
    payload: {
      encryptedKey: 'apWl/6DI5d56Olu7mgSwJpKD1QpHkTe7n4pV2gU0WeaNnnHtJgzvUU0WHgkT5U/q1iO+eZnrmXLe+SwUsl5vzc59TU94rHs3JVLIMswNLLVLZEQdlW9eKjJu7E8dHvxU9HMlxFVYWsb3t7A5qFr6AiiNmyCMWlYzzFe6u99SHbRarn4wNvESyezmDVnMG4S+AGJ1HYetMZQaEsBp/Jo4+cw6j2Hbbs+aQjiN+2Hix1llByA7IScZRpT72/GydUVHIiyIAKc7sPGxDw8u6Sjk4yDzXBKi6TTnbU0cng8WFlQkkBOnLmOyt9qlOkl152hd0NKaoRZoA9kpYECeCNm+Mg==',
      payload: 'B/IoCuqIYxrkrqDRZLELr8G8A39fZmq+MEKBwueAljI1UvDPP8buDJKHkmaztg9zS9YmGPzQcJf2dRA6xG0hZWmruS45kTKKyAtgyaQeC1V0L6JwJ9XBwy8VPG6lWtfXnrpwntkjXHsT+ZWsGcCba7Z4DNQSk0Kxzge+6FybYwJLFCWOUtmriu15Tbgl5qDa+48SM+cEYeqLB4c6RQOMhKn5Zk6B9wmkLftoAuURrts=',
      iv: '74f5d2be08b89b12e25a9d3dc9f32401'
    }
  }
];

async function fetchAccount(request) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(request.payload),
      signal: AbortSignal.timeout(20000)
    });
    const body = await response.text();

    if (!response.ok) {
      return { label: request.label, error: `NBPDCL returned HTTP ${response.status}.` };
    }

    return { label: request.label, response: JSON.parse(body) };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Request failed.';
    return { label: request.label, error: `NBPDCL request failed: ${message}` };
  }
}

export function fetchAccountResponses() {
  return Promise.all(accountRequests.map(fetchAccount));
}