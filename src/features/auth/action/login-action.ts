import { clientHttp } from '@/shared/api/client.ts';
import type { LoginRequest } from '@/features/auth/types/auth-req.ts';
import type { LoginResult } from '@/features/auth/types/auth-res.ts';

export const loginAction = async (
    request: LoginRequest,
): Promise<LoginResult> => {
    const { data } = await clientHttp.post<LoginResult>('/auth/login', request);
    return data;
};
