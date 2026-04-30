import "dotenv/config";

// /auth/token
async function getToken() {
  try {
    const authEndpoint = `${process.env.AUTH0_DOMAIN}/oauth/token`;
    const response = await fetch(authEndpoint, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        grant_type: "client_credentials",
        client_id: process.env.AUTH_CLIENT_ID,
        client_secret: process.env.AUTH_CLIENT_SECRET,
        audience: process.env.API_AUDIENCE,
      }),
    });
    const data = await response.json();
    return data;
  } catch (e) {
    console.error("error: ", e);
  }
}

async function fetchData() {
  const result = await getToken();
  const accessToken = result?.access_token;
  const apiEndpoint = process.env.API_AUDIENCE;

  try {
    const resp = await fetch(`${apiEndpoint}/protected-data`, {
      method: "GET",
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
    });

    if (!resp.ok) {
      switch (resp.status) {
        case 401:
          throw new Error("Unauthorized");
        default:
          throw new Error("Network response was not ok");
      }
    }

    const data = await resp.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

fetchData();
