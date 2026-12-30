-- First administrator. Sign up with this email, confirm it, and the panel will claim the invite.
-- Change the email before applying if the hotel uses another address.
insert into public.staff_invites (email, role)
values ('officialfounderjourney@gmail.com', 'admin')
on conflict (email) do nothing;
