const user1 = {
    Profil : {
        name : "Seetha",
        address: {
            city: "Tirunelveli",
        }
    }
};

console.log(user1.Profil?.name);
console.log(user1.Profil?.address?.city);
console.log(user1.Profil?.address?.pincode);

const user2 = {};

console.log(user2.Profil?.name);
console.log(user2.Profil?.address?.city);
console.log(user2.Profil?.address?.pincode);