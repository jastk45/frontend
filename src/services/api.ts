import type { User } from "../types/user";

const API_URL = "https://gorest.co.in/public/v2/users";

export async function fetchUsersFromAPI(): Promise<User[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Error al obtener usuarios");
  }
  return response.json();
}
