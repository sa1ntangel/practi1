const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

console.log("Исходные данные:");
console.log(users);

function getActiveUsers(userArray) {

  let activeUsers = userArray.filter(function(user) {
    return user.isActive === true;
  });
  return activeUsers;
}


const getUserNames = (userArray) => {

  let names = userArray.map(function(user) {
    return user.name;
  });
  return names;
};


function findUserById(userArray, id) {

  let foundUser = userArray.find(function(user) {
    return user.id === id;
  });
  
  
  if (foundUser) {
    return foundUser;
  } else {
    return null;
  }
}


function getUsersStatistics(userArray) {
  
  let total = userArray.length;
  
  
  let active = userArray.filter(function(user) {
    return user.isActive === true;
  }).length;
  

  let inactive = total - active;
  

  return {
    total: total,
    active: active,
    inactive: inactive
  };
}


function getAverageAge(userArray) {

  if (userArray.length === 0) {
    return 0;
  }
  

  let sumAge = userArray.reduce(function(acc, currentUser) {
    return acc + currentUser.age;
  }, 0);
  

  let average = sumAge / userArray.length;
  return average;
}


function groupUsersByCity(userArray) {
  let result = {};
  
  
  userArray.forEach(function(user) {
    
    if (!result[user.city]) {
      result[user.city] = [];
    }
   
    result[user.city].push(user);
  });
  
  return result;
}



console.log("\n Задание 1: Активные пользователи ");
let activeUsers = getActiveUsers(users);
console.log(activeUsers);

console.log("\n Задание 2: Имена пользователей ");
let userNames = getUserNames(users);
console.log(userNames);

console.log("\n Задание 3: Поиск пользователя ");
console.log("Поиск пользователя с id=2:");
let user2 = findUserById(users, 2);
console.log(user2);

console.log("Поиск пользователя с id=99 (не существует):");
let user99 = findUserById(users, 99);
console.log(user99);

console.log("\n Задание 4: Статистика ");
let statistics = getUsersStatistics(users);
console.log(statistics);

console.log("\n Задание 5: Средний возраст ");
let averageAge = getAverageAge(users);
console.log("Средний возраст: " + averageAge);

console.log("\n Задание 6: Группировка по городам ");
let groupedByCity = groupUsersByCity(users);
console.log(groupedByCity);



console.log("\n Дополнительные примеры ");


console.log("Первые 2 пользователя:");
let firstTwoUsers = users.slice(0, 2);
console.log(firstTwoUsers);


console.log("Деструктуризация первого пользователя:");
let firstUser = users[0];
let {name, age, city} = firstUser;
console.log("Имя: " + name + ", возраст: " + age + ", город: " + city);


console.log("Поиск пользователя по имени 'Ivan':");
let ivan = users.find(function(user) {
  return user.name === "Ivan";
});
console.log(ivan);


console.log("Пользователи старше 20 лет:");
let usersOver20 = users.filter(function(user) {
  return user.age > 20;
});
console.log(usersOver20);


console.log("Пользователи с возрастом +1:");
let usersAgePlus1 = users.map(function(user) {
  
  return {
    id: user.id,
    name: user.name,
    age: user.age + 1,
    city: user.city,
    isActive: user.isActive
  };
});
console.log(usersAgePlus1);


console.log("Сумма всех возрастов:");
let totalAge = users.reduce(function(acc, user) {
  return acc + user.age;
}, 0);
console.log("Общая сумма возрастов: " + totalAge);


console.log("\n Проверка исходных данных ");
console.log("Исходный массив users не изменился:");
console.log(users);


const greetUser = (user) => {
  console.log("Привет, " + user.name + " из " + user.city + "!");
};

console.log("\n Приветствия пользователям ");
users.forEach(greetUser);