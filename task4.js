function myName() {
  console.log("меня зовут МАКСИМ");
}
for (let i = 1; i < 10; i++) {
  myName();
}

let apple = 10;
function even(apple) {
  if (apple % 2 === 0) {
    console.log("четное количество яблок");
  } else {
    console.log("не четное количество яблок");
  }
}
even(apple);

for (let apple = 1; apple <= 10; apple++) {
  even(apple);
}

function checkNumbers(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      console.log("Четное число");
    } else if (i % 3 === 0) {
      console.log("Делится на 3");
    } else {
      console.log(i);
    }
  }
}

checkNumbers(33);

function shopping(money) {
  while (money >= 200) {
    money = money - 200;
    console.log(money);
  }
  console.log("недостаточно средств!");
}
shopping(700);

function checkPassword() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    if (password === "javascript123") {
      console.log("Доступ разрешён!");
      break;
    }
    if (attempt === 3) {
      console.log("Доступ заблокирован!");
    }
  }
}
checkPassword();
