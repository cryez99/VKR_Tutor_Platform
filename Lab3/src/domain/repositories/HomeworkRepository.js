class IHomeworkRepository {
  async findById(id) {
    throw new Error("Метод не применен.");
  }
  async save(submission) {
    throw new Error("Метод не применен.");
  }
}

module.exports = { IHomeworkRepository };
