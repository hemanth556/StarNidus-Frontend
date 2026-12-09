import Api from "./api_instance";

export function signIn(credentials) {
  return Api.post("/auth/login", credentials);
}

export async function signUp(details) {
  const { firstName, lastName, emailId, password } = details;
  if (!firstName || !lastName || !emailId || !password) {
    throw new Error("Please enter all the fields");
  }

  const response = await Api.post("/auth/signup", details);
  return response.data;
}

export function signOut() {
  return Api.post("/auth/logout");
}
