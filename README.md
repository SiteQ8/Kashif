# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> Kashif

<!-- film -->
![Ten seconds of Kashif: a message to support is scanned before it is sent, and a card number and a password turn up](about/flow.gif)

Check a text before you send it. There may be a key or a card number in it.

**[Open it](https://siteq8.github.io/Kashif/)** | [How it works](https://siteq8.github.io/Kashif/about/) | [بالعربية](#بالعربية)
<!-- /film -->

It reads code, settings files, logs and chats. For every key, password and card number it recognizes, it shows the line with the secret masked, how bad it is and what to do about it. The scan runs in the browser and sends nothing: there is no server behind the page, and it works with no internet. Kashif (كاشف) is Arabic for one who reveals.

## Run it

To keep a copy of your own, clone it and open the file:

```bash
git clone https://github.com/SiteQ8/Kashif.git
# then open Kashif/index.html in a browser, there is nothing to build
```

Paste the text or drop files on the page, several at once if you like, up to 5 MB each, and press Scan.

## What it recognizes

It has a pattern for each of these:

| How bad | What |
|---|---|
| Critical | Keys of AWS, GitHub, GitLab, Stripe, Google Cloud, Azure storage, DigitalOcean and language model services, private keys, database addresses with a password in them, passwords inside web addresses, payment card numbers |
| High | Slack, Google, Twilio, SendGrid, npm, PyPI, Hugging Face, Telegram, Shopify and Heroku keys, JSON web tokens, Kuwaiti IBANs |
| Medium | Passwords and secrets in plain text, in code and in settings files, and after «كلمة المرور» in a chat, authorization headers, Stripe test keys, IBANs of nine other countries |
| Low | Internal addresses |
| Information | Email addresses |

A card number counts only when its check digit is right, with spaces between its groups or without. Beyond the patterns, a string of 28 characters or more that looks too random to be a word is reported too, with its entropy.

## What you get

- The line each secret stands in, with every secret on it masked.
- What to do: where to revoke it, what to read afterwards, what to use in its place.
- A report in Markdown or JSON, with masked values only.

## Asking a model about a finding

This is optional and off until you fill it in. You type the address of a service that accepts the common chat completions request, the name of its model, and a key if it needs one. It can be a service on your own machine. Kashif then sends the kind of secret, where it is and its masked line, and shows the answer. The three fields are kept only until you close the page.

## Limits

- It recognizes shapes. A password in plain words has none, so finding nothing is not proof that nothing is there.
- It knows `password` and names like it in English, and «كلمة المرور», «الرقم السري» and a few more in Arabic. A secret under a name in another language is not found.
- It does not check whether a key still works.
- A secret that appears several times in a file is reported once, at its first line.
- It reads text one line at a time, so a value broken over two lines is missed, and of a private key it marks the first line only.
- Scan only files that are yours or that you have permission to read.

## When the secret is real

1. Revoke it first. Assume it was copied the moment it was shared.
2. Issue a new one, and read the log of the service for the time the old one was out.
3. Take it out of the git history with `git filter-repo` or BFG. Deleting the file is not enough.
4. Keep secrets in a vault, check commits before they are saved, and give each key the least access and an end date.

## Adding a pattern

Each pattern is one entry of `RULES` in `index.html`: a name, how bad it is, the regular expression, and what to do. The table on the page is drawn from the same list. `node tests/scan.test.js` asks the page's own code what it finds in a few lines, so run it after a change.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

The chapter on data protection in my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), explains data loss prevention. Kashif is the smallest example of it, and students can try it on a text of their own. When a key with a new shape appears, it is added here first.

Kashif is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
افحص النص قبل أن ترسله، فقد يكون فيه مفتاح سري أو رقم بطاقة.

**[افتحها](https://siteq8.github.io/Kashif/)** | [شرحها](https://siteq8.github.io/Kashif/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

فصل أمن البيانات في كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) يشرح أدوات منع تسريب البيانات، وكاشف أصغر مثال عليها يجربه الطالب على نص من عنده، وإذا ظهر نوع جديد من المفاتيح أضفت شكله هنا أولا.

كاشف من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
