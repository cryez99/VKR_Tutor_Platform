class HomeworkController {
  /**
   * @param {import('../services/SubmitHomeworkService').SubmitHomeworkService} submitService 
   */
  constructor(submitService) {
    this.submitService = submitService;
  }

  async handleSubmit(req, res) {
    try {
      const { submissionId, content } = req.body;
      const result = await this.submitService.execute(submissionId, content);
      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = { HomeworkController };
