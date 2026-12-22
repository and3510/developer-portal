import { createTemplateAction } from '@backstage/plugin-scaffolder-node';

export const createCalculateTimeAction = () => {
  return createTemplateAction({
    id: 'util:calculate-time',
    schema: {
      // O Backstage agora injeta o "z" (Zod) aqui automaticamente para validação
      input: (z) => z.object({
        startTime: z.number().describe('Timestamp de quando o formulário foi aberto'),
      }),
    },
    async handler(ctx) {
      const endTime = Date.now();
      
      // O Zod já garante que o startTime existe e é um número. 
      // Não precisamos mais forçar a tipagem!
      const startTime = ctx.input.startTime;

      const diffInMilliseconds = endTime - startTime;
      const diffInSeconds = (diffInMilliseconds / 1000).toFixed(2);
      const diffInMinutes = (diffInMilliseconds / 1000 / 60).toFixed(2);

      ctx.logger.info(`⏳ Tempo total (Preenchimento + Pipeline): ${diffInSeconds} segundos (${diffInMinutes} minutos)`);

      // Expõe o resultado para o template usar
      ctx.output('totalTimeSeconds', diffInSeconds);
      ctx.output('totalTimeMinutes', diffInMinutes);
    },
  });
};