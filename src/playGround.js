function person(name) {
  this.name = name;
}

const p = new person("John Doe");
person.prototype.sayHello = function () {
  console.log("Hello, " + this.name);
  return;
};
new person("Alice").sayHello();
