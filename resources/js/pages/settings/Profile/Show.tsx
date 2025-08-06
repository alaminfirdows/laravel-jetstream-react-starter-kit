import SectionBorder from '@/components/SectionBorder';
import useTypedPage from '@/hooks/use-typed-page';
import AppLayout from '@/layouts/app-layout';
import DeleteUserForm from '@/pages/settings/partials/DeleteUserForm';
import LogoutOtherBrowserSessions from '@/pages/settings/partials/LogoutOtherBrowserSessionsForm';
import TwoFactorAuthenticationForm from '@/pages/settings/partials/TwoFactorAuthenticationForm';
import UpdatePasswordForm from '@/pages/settings/partials/UpdatePasswordForm';
import UpdateProfileInformationForm from '@/pages/settings/partials/UpdateProfileInformationForm';
import { Session } from '@/types';

interface Props {
    sessions: Session[];
    confirmsTwoFactorAuthentication: boolean;
}

export default function Show({ sessions, confirmsTwoFactorAuthentication }: Props) {
    const page = useTypedPage();

    return (
        <AppLayout>
            <div>
                <div className="mx-auto max-w-7xl py-10 sm:px-6 lg:px-8">
                    {page.props.jetstream.canUpdateProfileInformation ? (
                        <div>
                            <UpdateProfileInformationForm user={page.props.auth.user!} />

                            <SectionBorder />
                        </div>
                    ) : null}

                    {page.props.jetstream.canUpdatePassword ? (
                        <div className="mt-10 sm:mt-0">
                            <UpdatePasswordForm />

                            <SectionBorder />
                        </div>
                    ) : null}

                    {page.props.jetstream.canManageTwoFactorAuthentication ? (
                        <div className="mt-10 sm:mt-0">
                            <TwoFactorAuthenticationForm requiresConfirmation={confirmsTwoFactorAuthentication} />

                            <SectionBorder />
                        </div>
                    ) : null}

                    <div className="mt-10 sm:mt-0">
                        <LogoutOtherBrowserSessions sessions={sessions} />
                    </div>

                    {page.props.jetstream.hasAccountDeletionFeatures ? (
                        <>
                            <SectionBorder />

                            <div className="mt-10 sm:mt-0">
                                <DeleteUserForm />
                            </div>
                        </>
                    ) : null}
                </div>
            </div>
        </AppLayout>
    );
}
