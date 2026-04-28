const INITIAL_USERS = [
    { ad: "Apo", soyad: "Kavak", email: "ornek@c.o", password: "Apo123456?" },
    { ad: "Ali", soyad: "Salak", email: "alis@c.o", password: "Ali123456?" }
];

export const getUsers = () => {
    const stored = localStorage.getItem("myUsers");
    if (!stored) {
        localStorage.setItem("myUsers", JSON.stringify(INITIAL_USERS));
        return INITIAL_USERS;
    }
    return JSON.parse(stored);
};

export const addUser = (user) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem("myUsers", JSON.stringify(users));
};

export const updateUserPassword = (email, newPassword) => {
    const users = getUsers();
    const index = users.findIndex(u => u.email === email);
    if (index === -1) return false;
    
    users[index].password = newPassword;
    localStorage.setItem("myUsers", JSON.stringify(users));
    return true;
};