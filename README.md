<h1 align="center">sagarshah.dev</h1>

<p align="center">
  <b>I'm Sagar. I build web products end to end.</b><br>
  This is my site, and all the code behind it.
</p>

<p align="center">
  <a href="https://sagarshah.dev">See it live</a> ·
  <a href="https://sagarshah.dev/#contact">Work with me</a> ·
  <a href="#make-it-yours">Make it yours</a>
</p>

<a href="https://sagarshah.dev"><img src=".github/screenshot.png" width="100%" alt="The first screen: Hi, I'm Sagar. I build web products end to end. Under it my email address, two buttons, and a dotted globe with a pin on Ahmedabad, India."></a>

## From the first line to launch day, and after

TimiTomi is booking software for class studios. I wrote its first line and still build it, in a small team. One studio in Lisbon runs on it every day, and any other studio can sign up. [See it on my site](https://sagarshah.dev/#services).

<a href="https://sagarshah.dev/#services"><img src=".github/launch.gif" width="100%" alt="A short clip. Four steps light up one after the other: first line of code, first studio online, open to every studio, still building. With the second step the studio's real booking page appears beside them, live at mokoboko.xyz."></a>

## Products I helped build

[TimiTomi](https://www.timitomi.com) gives class studios a booking page in their own colours. [Fiskil](https://docs.fiskil.com) lets people share their bank data with the apps they choose. [Lantern](https://withlantern.com) spots a signal and runs the next steps for sales teams. [Wingie](https://www.wingie.com) compares and books flights. All four are live, with real users.

<p align="center">
  <a href="https://sagarshah.dev/#work"><img src=".github/work.png" width="61.8%" alt="Two of the four products on my site: TimiTomi with the booking pages of three studios, each in its own colours, and Wingie with a plane on its way from New York to Istanbul over a dotted globe."></a>
  <a href="https://sagarshah.dev"><img src=".github/phone.png" width="35.2%" alt="The first screen on a phone."></a>
</p>

> Great guy, highly recommended for any COMPLEX front-end development job! His skills are top-notch and he will be an amazing addition to any team.
>
> **Eugen Esanu**, founder of shosho.design

## Built the way I'd build yours

| Accessibility | SEO | Speed, desktop | Speed, phone |
|:-:|:-:|:-:|:-:|
| **100** | **100** | **100** | **89** |

Measured with Google Lighthouse on 24 December 2026. Nothing jumps while the page loads.

- **Only three small parts need JavaScript.** The FAQ, the demos and the animations are plain HTML and CSS.
- **The look lives in one file.** Change [`tokens.ts`](src/design/tokens.ts) and the whole page follows. A section that brings its own colours fails the check.
- **The words are checked too.** A dead link fails the check, and so does "a decade of experience" once it's out of date.
- **One person, with AI in the loop.** AI agents work in this code under [written rules](AGENTS.md), and the same check holds them to it.

**Got something you want built?** [Tell me what you're working on](https://sagarshah.dev/#contact).

## Make it yours

The code is free to use. You need Node 22.18 or newer.

```bash
git clone https://github.com/shahsagarm/sagarshah.dev.git
cd sagarshah.dev
npm install
npm run dev
```

| To change | Open |
|---|---|
| The words | [`src/content/`](src/content/) |
| The look | [`src/design/tokens.ts`](src/design/tokens.ts) |
| The fonts | [`src/app/fonts.ts`](src/app/fonts.ts) |
| The pictures | [`src/assets/images/`](src/assets/images/) |
| The resume | [`public/files/`](public/files/) |

Then run `npm run verify`. When it passes, put it online. Google Analytics stays off until you set `GOOGLE_ANALYTICS_ID`.

The code is [MIT](LICENSE). My words, photos, resume, client logos and quotes are about real people, so please replace them.

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · [design rules](DESIGN.md)

This is version 3. The first two are still online: v1 ([site](https://v1.sagarshah.dev), [code](https://github.com/shahsagarm/sagarshah.dev/tree/v1)) and v2 ([site](https://v2.sagarshah.dev), [code](https://github.com/shahsagarm/sagarshah.dev/tree/v2)).
