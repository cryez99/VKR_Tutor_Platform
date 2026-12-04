const { IHomeworkRepository } = require('../repositories/HomeworkRepository');

class PostgresHomeworkRepository extends IHomeworkRepository {
  async findById(id) {
    console.log(`[DB] SELECT * FROM homework_submission WHERE id = ${id}`);
    return {
      id: id,
      studentId: "student-123",
      taskId: "task-456",
      content: "",
      status: "submitted"
    };
  }

  async save(submission) {
    console.log(`[DB] SAVING submission ${submission.id} with status ${submission.status}`);
  }
}

module.exports = { PostgresHomeworkRepository };
