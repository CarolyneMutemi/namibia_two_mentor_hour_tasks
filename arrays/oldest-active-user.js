const users = [
  { name: "Tangi", age: 29, isActive: true },
  { name: "Katrina", age: 42, isActive: false },
  { name: "Paulus", age: 36, isActive: true },
  { name: "Ndapewa", age: 24, isActive: true },
];

function getOldestActiveUser(userList) {
  if (!Array.isArray(userList)) {
    throw new Error("Expected an array of users");
  }

  const activeUsers = userList.filter((user) => Boolean(user.isActive));

  if (activeUsers.length === 0) {
    return null;
  }

  return activeUsers.reduce((oldest, current) =>
    current.age > oldest.age ? current : oldest
  );
}

const oldestActive = getOldestActiveUser(users);
console.log("Oldest active user:", oldestActive);