import { clientHttp } from '@/shared/api/client.ts';
import type { ChangeAccessCodeRequest } from '@/features/auth/types/auth-req.ts';
import type { EmployeeLoginResponse } from '@/features/auth/types/auth-res.ts';

/** Cambia el código temporal por el del empleado e inicia la sesión. */
export const changeAccessCodeAction = async (
    request: ChangeAccessCodeRequest,
): Promise<EmployeeLoginResponse> => {
    const { data } = await clientHttp.post<EmployeeLoginResponse>(
        '/auth/access-code/change',
        request,
    );
    return data;
};
