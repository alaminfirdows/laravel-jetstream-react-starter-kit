import AppLayout from '@/layouts/app-layout';
import APITokenManager from '@/pages/API/Partials/APITokenManager';
import { ApiToken } from '@/types';

interface Props {
    tokens: ApiToken[];
    availablePermissions: string[];
    defaultPermissions: string[];
}

export default function ApiTokenIndex({ tokens, availablePermissions, defaultPermissions }: Props) {
    return (
        <AppLayout>
            <div>
                <div className="mx-auto max-w-7xl py-10 sm:px-6 lg:px-8">
                    <APITokenManager tokens={tokens} availablePermissions={availablePermissions} defaultPermissions={defaultPermissions} />
                </div>
            </div>
        </AppLayout>
    );
}
