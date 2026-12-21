import { clientHttp } from '@/shared/api/client.ts';
import type { EmployeeIdentity } from '@/features/auth/types/auth-req.ts';

/** «Olvidé mi código»: avisa al administrador de la empresa. */
export const requestAccessCodeResetAction = async (
    request: EmployeeIdentity,
): Promise<void> => {
    await clientHttp.post('/auth/access-code/request-reset', request);
};
