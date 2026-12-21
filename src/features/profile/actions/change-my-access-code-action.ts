import { clientHttp } from '@/shared/api/client.ts';
import type { ChangeMyAccessCodeRequest } from '@/features/profile/types/change-my-access-code-req.ts';

/** El aviso de éxito lo muestra el interceptor con el mensaje del API. */
export const changeMyAccessCodeAction = async (
    request: ChangeMyAccessCodeRequest,
): Promise<void> => {
    await clientHttp.post('/profile/access-code', request);
};
