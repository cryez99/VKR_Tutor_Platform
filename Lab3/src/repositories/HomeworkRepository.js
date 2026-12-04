class IHomeworkRepository {
  async findById(id) {
    throw new Error("Метод неактивен");
  }
  async save(submission) {
    throw new Error("Метод неактивен");
  }
}

module.exports = { IHomeworkRepository };
