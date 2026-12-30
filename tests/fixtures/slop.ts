export async function loadUser(id: any): Promise<any> {
  try {
    console.log("loading user", id);
    const response = await fetch(`/api/users/${id}`);
    return await response.json();
  } catch (e) {}
}

export function saveUser(id: any, body: unknown) {
  try {
    fetch(`/api/users/${id}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => {});
  } catch (error) {}
}
