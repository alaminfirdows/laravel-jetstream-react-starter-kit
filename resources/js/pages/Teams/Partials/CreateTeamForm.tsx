import ActionMessage from '@/components/ActionMessage';
import FormSection from '@/components/FormSection';
import InputError from '@/components/InputError';
import InputLabel from '@/components/InputLabel';
import PrimaryButton from '@/components/PrimaryButton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import useRoute from '@/hooks/use-route';
import useTypedPage from '@/hooks/use-typed-page';
import { useForm } from '@inertiajs/react';
import classNames from 'classnames';

export default function CreateTeamForm() {
    const route = useRoute();
    const page = useTypedPage();
    const form = useForm({
        name: '',
    });

    function createTeam() {
        form.post(route('teams.store'), {
            errorBag: 'createTeam',
            preserveScroll: true,
        });
    }

    return (
        <FormSection
            onSubmit={createTeam}
            title={'Team Details'}
            description={'Create a new team to collaborate with others on projects.'}
            renderActions={() => (
                <>
                    <ActionMessage on={form.recentlySuccessful} className="mr-3">
                        Saved.
                    </ActionMessage>

                    <PrimaryButton className={classNames({ 'opacity-25': form.processing })} disabled={form.processing}>
                        Save
                    </PrimaryButton>
                </>
            )}
        >
            <div className="col-span-6">
                <InputLabel value="Team Owner" />

                <div className="mt-2 flex items-center">
                    <img
                        className="h-12 w-12 rounded-full object-cover"
                        src={page.props.auth.user?.profile_photo_url}
                        alt={page.props.auth.user?.name}
                    />

                    <div className="ml-4 leading-tight">
                        <div className="text-gray-900 dark:text-white">{page.props.auth.user?.name}</div>
                        <div className="text-sm text-gray-700 dark:text-gray-300">{page.props.auth.user?.email}</div>
                    </div>
                </div>
            </div>

            <div className="col-span-6 sm:col-span-4">
                <Label htmlFor="name">Team Name</Label>

                <Input
                    id="name"
                    className="mt-1 block w-full"
                    value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)}
                    required
                    autoComplete="name"
                    placeholder="Name"
                />

                <InputError className="mt-2" message={form.errors.name} />
            </div>
        </FormSection>
    );
}
