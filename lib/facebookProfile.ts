import type { User } from '@/types';

export async function fetchFacebookProfile(accessToken: string): Promise<User> {
  const res = await fetch(
    `https://graph.facebook.com/v21.0/me?fields=id,name,picture.type(large)&access_token=${encodeURIComponent(accessToken)}`,
  );
  const profile = (await res.json()) as {
    id?: string;
    name?: string;
    email?: string;
    picture?: { data?: { url?: string } };
    error?: { message?: string };
  };

  if (!res.ok || profile.error || !profile.id) {
    throw new Error(profile.error?.message ?? 'Could not load your Facebook profile.');
  }

  return {
    id: String(profile.id),
    name: profile.name ?? 'Commuter',
    email: profile.email ?? `${profile.id}@facebook.pilafy.app`,
    photo: profile.picture?.data?.url,
    provider: 'facebook',
  };
}
