class IAIGradingService {
  async gradeSubmission(content, taskTitle) {
    throw new Error("Method not implemented.");
  }
}

class OpenAIGradingService extends IAIGradingService {
  async gradeSubmission(content, taskTitle) {
    console.log(`[AI] Sending to OpenAI: ${content}`);
    return { score: 85, feedback: "Good job, but check step 3." };
  }
}

class MockGradingService extends IAIGradingService {
  async gradeSubmission(content, taskTitle) {
    return { score: 100, feedback: "Perfect (Mock)." };
  }
}

module.exports = { IAIGradingService, OpenAIGradingService, MockGradingService };
