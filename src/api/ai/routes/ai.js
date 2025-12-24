export default {
  routes: [
    {
      method: "POST",
      path: "/ai/generate",
      handler: "ai.generate",
      config: {
        auth: false, // set true later if needed
      },
    },
  ],
};
