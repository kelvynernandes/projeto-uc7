import express from "express";
import { fakerPT_BR as faker } from "@faker-js/faker";

const app = express();
const PORT = 3000;

const cidades = [
  // Norte
  "Rio Branco", "Macapá", "Manaus", "Belém", "Porto Velho", "Boa Vista", "Palmas",
  // Nordeste
  "Maceió", "Salvador", "Fortaleza", "São Luís", "João Pessoa", "Recife", "Teresina", "Natal", "Aracaju",
  // Centro-Oeste
  "Brasília", "Goiânia", "Cuiabá", "Campo Grande",
  // Sudeste
  "Vitória", "Belo Horizonte", "Rio de Janeiro", "São Paulo",
  // Sul
  "Curitiba", "Porto Alegre", "Florianópolis",
  // Interior, litoral e Grande São Paulo
  "Osasco", "Barueri", "Guarulhos", "Campinas", "Santos", "Sorocaba",
];



function criarUsuario() {
  const primeiroNome = faker.person.firstName();
  const sobrenome = faker.person.lastName();

  return {
    nome: `${primeiroNome} ${sobrenome}`,
    email: faker.internet.email({ firstName: primeiroNome, lastName: sobrenome }).toLowerCase(),
    cidade: faker.helpers.arrayElement(cidades),
  };
}

app.use(express.static("public"));

app.get("/usuario", (req, res) => {
  res.json(criarUsuario());
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});