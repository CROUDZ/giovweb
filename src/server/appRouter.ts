import { emailRouter } from './routers/email';
import { router } from './trpc';

export const appRouter = router({
  email: emailRouter,
});
export type AppRouter = typeof appRouter;
