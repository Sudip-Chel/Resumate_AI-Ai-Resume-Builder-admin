export default {
  async generate(ctx) {
    try {
      const { prompt } = ctx.request.body;

      if (!prompt) {
        return ctx.badRequest("Prompt is required");
      }

      const aiResponse = await strapi
        .service("api::ai.ai")
        .generate(prompt);

      ctx.send({
        success: true,
        data: aiResponse,
      });
    } catch (error) {
      ctx.internalServerError(error.message);
    }
  },
};
