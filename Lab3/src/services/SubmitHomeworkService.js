class SubmitHomeworkService {
  /**
   * @param {import('../repositories/HomeworkRepository').IHomeworkRepository} repo 
   * @param {import('./AIGradingService').IAIGradingService} aiService 
   */
  constructor(repo, aiService) {
    this.repo = repo;
    this.aiService = aiService;
  }

  async execute(submissionId, content) {
    // KISS: простая валидация
    if (!content || content.trim().length < 5) {
      throw new Error("Submission content is too short.");
    }

    const submission = await this.repo.findById(submissionId);
    if (!submission) {
      throw new Error("Submission not found");
    }

    submission.content = content;
    submission.status = 'checking';
    await this.repo.save(submission);

    // DRY: логика вызова ИИ вынесена в отдельный интерфейс
    try {
      const result = await this.aiService.gradeSubmission(content, "Math Task 1");
      submission.grade = result.score;
      submission.feedback = result.feedback;
      submission.status = 'graded';
    } catch (error) {
      submission.status = 'submitted';
      submission.feedback = "AI is temporarily unavailable. Tutor will check manually.";
    }

    await this.repo.save(submission);
    return submission;
  }
}

module.exports = { SubmitHomeworkService };
