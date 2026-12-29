_Last updated: December 30, 2026_

GameTime lets you post when you're playing a game and see when your friends are. This page explains what the app keeps, where it keeps it, and who can see it. It covers the iPhone app that is listed on the App Store as "GameTime: Game Session Planner" (called GameTime below).

## The short version

- There are no accounts, no ads, no analytics and no tracking.
- Your data lives in your own iCloud. I can't read it.
- Only friends you invite can see your sessions.
- The one thing I can read is a report you send about someone.
- I don't sell or share your personal information.
- You can erase everything from Settings > Delete my data.

## What is stored in your iCloud

GameTime uses CloudKit, Apple's iCloud storage for apps. Everything below is saved in your private iCloud database, under your Apple Account. I (the developer) have no access to it.

- Your profile: display name, emoji, color, and any looks you picked, such as a ring, effect, background, theme or name signature. When you say you're free now, or plan times you'll be free, the times and the notes you chose are saved on your profile too.
- The platforms you say you play on, if you pick any in Edit profile.
- Your list of games you want to play, and whether friends can see it. While they can, a copy of the list is on your profile.
- Sessions you host, who is on each one, and your copies of past sessions.
- Your all-time Hosted and Joined totals, and the stats you share with friends (see below). The app works your stats out on your device from your copies of past sessions.
- Reactions and quick replies you leave on a session. They are picked from a fixed list, so you never type them.
- Polls you post on which game to play. Your vote in a poll is saved in the host's iCloud with that session's signups, like joining a session is.
- If you have GameTime Pro, that one of your devices has it and until when, so your other devices keep your Pro looks. Friends can't see this.
- Settings that follow your account: Hide my stats, which stats friends can see, new session defaults, the clock, and your notification switches.
- Your nicknames for friends, your muted and blocked lists, and your friend groups (each group's name and who is in it). These are never shared.

## What your friends can see

When you accept someone's invite link, or they accept yours, you each share a read-only copy of your sessions and profile with the other, and a place where friends can add themselves to a session. Friends can see:

- Your profile, including whether you're free now, the times you've planned to be free and your notes, and your sessions.
- The platforms you've picked in Edit profile. If you pick none, nothing is shown.
- The games you want to play, unless you turn off Show on my profile in Settings > Sessions > Games I want to play. This is the list that was called My games before version 2.5, when only you could see it. The example games the list starts with aren't shown.
- Reactions and quick replies on a session. They are saved with the session's signups, so the people on that session can see them.
- Your vote in a poll. Everyone who can see the session sees the votes. Your friends see your vote with your name, and people who aren't your friends see only that someone voted.
- Who is on each session.
- Your stats. Unless you turn them off, friends see your Hosted and Joined totals, how many sessions you've played and their total planned time, your five most played games (with sessions and time for each), your weekly streaks, and your badges.
- Two more stats, only if you turn them on: the day of the week you usually play, and how many sessions you had on each day of the last 12 weeks.

Each stat has its own switch in Settings > Privacy, and Hide my stats turns them all off. Your stats never show friends who you play with or how many friends you have. They do count sessions you posted to a friend group, so your most played games can include a game you only post there.

If you post a session to a friend group, only the friends in that group can see it. They can't see the group's name. People who aren't your friends can't see your sessions or profile. Anyone with your invite link can become your friend, so share it carefully. You can remove or block a friend from their profile at any time, and that ends their access.

When a friend's session changes, the app leaves a short notice (a title, a message and the session's ID) in the other person's iCloud so their device can show a notification. These notices are deleted after 24 hours.

A friend's app keeps its own copy of a session once it has ended. That copy can include the names of people who were on it, and it stays on their side. If you later remove or block that friend, your name is taken off their kept copies of sessions you shared.

## Reports

If you report a profile or session, the report is saved to a public CloudKit database that only I can read. A report contains:

- The reason you picked and the optional note you wrote.
- Your iCloud user ID and the reported person's iCloud user ID.
- The reported person's display name.
- For a session report: the session's ID and game title.
- The app version.

I use reports only to keep GameTime safe, which is my reason for keeping them. I can't remove anyone's content or account, because it lives in their own iCloud. What I can do is change the lists that names, games, reactions, quick replies and notes are picked from, so if something on them is being misused, I remove it. I can change the game list at any time. The other lists are built into the app, so changing them takes an app update.

I delete a report once I've dealt with it, and no later than 12 months after it was sent. Delete my data does not remove reports. To have a report removed sooner, email me at the address below.

## The game list

The games you pick from come from a file on this website, [gametime.json](/projects/game-time/gametime.json). The file also says whether GameTime is still running, the oldest app version allowed to run, and whether GameTime Pro and the Supporter Pack are for sale. Name words, avatar emoji, reactions, quick replies and Free now notes are built into the app. About once a week the app downloads the file from `colebraswell.com`, and you can also check for a new one in Settings.

Version 2.0 and earlier download the same file about every two days from `raw.githubusercontent.com`, which is run by GitHub.

The request carries nothing about you or your account, but like any web request it reveals your IP address to the companies that deliver the file. This website is hosted on GitHub Pages and reached through Cloudflare, so that is Cloudflare and GitHub, or only GitHub for version 2.0 and earlier. See [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/) and [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) for how they handle that. I don't use those requests to identify or track anyone.

## Recap cards

When a session you were on ends, you can share a recap card: a picture made on your device. It shows the game, the date and length, the session's tags, the names of the people who were on it, how many times you've played that game, and how many times you've played with the friend on it you play with most, by name. Hide my stats leaves both counts off. Turning off Top games leaves off just the times you've played the game, and turning off Session time leaves off just the times you've played with that friend. The card uses each person's display name, never your nicknames for them.

You can also share a recap of a month. It shows how many sessions you played, their total time, how many friends you played with and your most played games, with nobody's name on it. Stats you've turned off are left out, and you can't share one while Hide my stats is on.

The picture goes where you send it, using the iOS share sheet. I don't receive it, and once it's sent I can't take it back or control who sees it. Share it only with people you're comfortable showing those names to.

## What stays on your device

Reminders and the widget are made on your device from your sessions. They aren't sent anywhere else. The same goes for your device's search and Siri: GameTime gives them the game, the time and the platform of your upcoming sessions, with no names, so you can find a session or ask Siri about it. That stays on your device, and it is removed when you sign out or delete your data. Notification access is optional, and you can turn it off in Settings or in your device's settings.

## Suggested games

When you look at when your friends are free, the app can suggest a game from the most played games each of you shares. That's worked out on your device. If your device has Apple Intelligence, its on-device model is asked which platforms a game is on, and which game best fits the note a friend put on their free time. It gets only game titles and the note, never names or stats, and nothing is sent to Apple or to me.

## Purchases

GameTime Pro and the Supporter Pack are optional, and Apple handles both. I never see your payment details. The looks you pick with Pro and the Supporter Pack's heart badge are part of your profile, so your friends see them.

## Delete my data

Settings > Delete my data erases your profile, sessions, friends and history from iCloud, and the settings saved on your device. Upcoming sessions you host are cancelled, and your friends are told. Then the app starts you fresh with a new random profile. Your purchases aren't affected.

It can't remove:

- Your name on past sessions that friends kept their own copies of.
- Reports you sent or that were sent about you (email me to have one removed).

Deleting the app doesn't delete your iCloud data. Use Delete my data first.

## Where your data is stored

Your iCloud data is stored by Apple, and the game list is delivered by GitHub and Cloudflare. They may use servers outside your country. See [Apple's privacy policy](https://www.apple.com/legal/privacy/) for how Apple protects iCloud data.

## Your rights

Depending on where you live, you may have the right to see the personal data I hold about you, correct it, have it deleted, or object to how I use it. The only personal data I hold is in reports, so email me and I'll tell you whether there's a report you sent or one about you, and delete it if you ask. I won't tell anyone who reported them. Everything else is in your own iCloud, where Delete my data erases it.

If you're in the EU or UK and unhappy with how I've handled your data, you can complain to your local data protection authority.

## Age

GameTime is for adults 18 and older. Where the law requires it, the app asks Apple for your age range and won't open for people under 18. Apple shares only the range, never your birthday, and it stays on your device. I never see it. If you believe someone under 18 has sent a report, email me and I'll delete it.

## Changes

If this policy changes, the date at the top changes with it, and the history is in [this website's repository on GitHub](https://github.com/founding5067/website).

## Contact

Questions, or a request to remove a report: public@colebraswell.com
