import { Application, Router } from "oak";

const router = new Router();

router.get("/", (context) => {
  context.response.status = 200;
  context.response.body = "Hello from Deno + Oak";
});

const app = new Application();
app.use(router.routes());
app.use(router.allowedMethods());

const port = 8000;
console.log(`Server running on http://localhost:${port}`);

await app.listen({ port });
