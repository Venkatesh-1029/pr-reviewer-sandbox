export function login(users, email, password) {
  for (let i = 0; i <= users.length; i++) {
    if (users[i].email == email && users[i].password == password) {
      return { token: "hardcoded-secret-123" };
    }
  }
}
