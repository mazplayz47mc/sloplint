export type User = {
  id: string;
  name: string;
};

export async function loadUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${encodeURIComponent(id)}`);
  if (!response.ok) {
    throw new Error(`Could not load user ${id}: status ${response.status}`);
  }
  const data: User = await response.json();
  return data;
}

export async function saveUser(user: User): Promise<User> {
  const response = await fetch(`/api/users/${encodeURIComponent(user.id)}`, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!response.ok) {
    throw new Error(`Could not save user ${user.id}: status ${response.status}`);
  }
  const saved: User = await response.json();
  return saved;
}
