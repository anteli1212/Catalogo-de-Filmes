import { EntitySchema } from "typeorm";

const filme = new EntitySchema({
  name: "Filmes",
  tableName: "filmes",
  columns: {
    id: { primary: true, type: "int", generated: "increment" },
    nome: { type: "varchar", length: 100, nullable: false },
    genero: { type: "varchar", length: 50, nullable: false },
    diretor:{type: "varchar", length: 50, nullable: false},
    ano: { type: "int", nullable: false },
    capa: {type: "varchar", length: 255, nullable: false},
    createdAt: {
      type: "datetime",
      nullable: false,
      default: () => "CURRENT_TIMESTAMP",
    },
  },
});

export default filme;
