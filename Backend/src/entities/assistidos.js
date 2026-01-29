import { EntitySchema } from "typeorm";

const assistidos = new EntitySchema({
  name: "Assistidos",
  tableName: "Assistidos",
  columns: {
    id: { primary: true, type: "int", generated: "increment" },
    data_assistido: { type: "datetime", nullable: false, default: () => "CURRENT_TIMESTAMP" },
    deleted_at:{type: "datetime", nullable: true}
  },
  relations: {
    usuario: {
      target: "User",
      type: "many-to-one",
      joinColumn: {
      name: "usuario_id"
    }
    },
    filme: {
      target: "Filmes",
      type: "many-to-one",
      joinColumn: {
        name: "filme_id"
      }
    },
  },
});

export default assistidos;