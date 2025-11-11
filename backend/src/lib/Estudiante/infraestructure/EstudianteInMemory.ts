import { Estudiante } from "../domain/Estudiante";
import { EstudianteId } from "../domain/EstudianteId";

export class ProductosInMemory {
  private estudiante: Estudiante[] = [];

  async create(estudiante: Estudiante): Promise<void> {
    this.estudiante.push(estudiante);
  }

  async getAll(): Promise<Estudiante[]> {
    return this.estudiante;
  }

  async getOneById(id: EstudianteId): Promise<Estudiante | null> {
    return this.estudiante.find((p) => p.id.value === id.value) || null;
  }

  async edit(estudiante: Estudiante): Promise<void> {
    const index = this.estudiante.findIndex(
      (p) => p.id.value === estudiante.id.value
    );

    if (index === -1) {
      throw new Error("Estudiante no encontrado");
    }

    this.estudiante[index] = estudiante;
  }

  async delete(id: EstudianteId): Promise<void> {
    this.estudiante = this.estudiante.filter((p) => p.id.value !== id.value);
  }
}
