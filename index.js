import { faker } from "@faker-js/faker";

function criarUsuario() {
    return {
        nome: faker.person.fullName(),
        email: faker.internet.email(),
        cidade: faker.location.state()
    };
}

const usuarios = faker.helpers.multiple(criarUsuario, {
    count: 5
});

console.log(usuarios);