<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="Kashif">
  </picture>
</p>
<!-- /logo -->

# Kashif

Kashif is a page where you paste code, a settings file, a log or a chat before you send it. It points to every key, password and card number it recognizes, says how bad each one is and what to do about it. The name is Arabic for one who reveals (كاشف).

The scan runs in the browser and sends nothing. There is no server behind the page, and it works with no internet.

<a href="https://siteq8.github.io/Kashif/"><img src="about/shot-en.webp" width="820" alt="The page after scanning the sample: how many findings of each kind, and the first ones with most of the secret hidden under a yellow highlight"></a>

## Run it

Open [siteq8.github.io/Kashif](https://siteq8.github.io/Kashif/), or take a copy and open the file:

```bash
git clone https://github.com/SiteQ8/Kashif.git
# then open Kashif/index.html in a browser, there is nothing to build
```

Paste the text or drop files on the page, several at once if you like, up to 5 MB each, and press Scan. The sample on the page shows what a result looks like.

## What it recognizes

There are 35 patterns:

| How bad | What |
|---|---|
| Critical | Keys of AWS, GitHub, GitLab, Stripe, Google Cloud, Azure storage, DigitalOcean and language model services, private keys, database addresses with a password in them, passwords inside web addresses, payment card numbers |
| High | Slack, Google, Twilio, SendGrid, npm, PyPI, Hugging Face, Telegram, Shopify and Heroku keys, JSON web tokens, Kuwaiti IBANs |
| Medium | Passwords and secrets in plain text, in code and in settings files, authorization headers, Stripe test keys, IBANs of nine other countries |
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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Kashif is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Kashif knows each kind of key by its shape and by the steps that revoke it. A new kind that shows up in leaked files is added here and to the pages of the book on data loss prevention. It adds:

- What a developer does when a key leaks: revoke it before investigating, read the log of its use, then clean the history of the repository (chapter 9, Application Security and Open Banking)
- Checking a file or a message before it is shared, for the account numbers, cards and addresses that the data chapter is about (chapter 10, Data Protection and Privacy Engineering)
- A practical lesson for awareness sessions that anyone can try, on a sample with several secrets in it (chapter 21, People, Culture and Workforce)

The [About page](https://siteq8.github.io/Kashif/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

كاشف صفحة تلصق فيها شيفرة أو سجلا أو محادثة قبل أن ترسلها، فتدلك على ما تتعرف عليه من مفاتيح وكلمات مرور وأرقام بطاقات وتبين ما تفعله بكل منها، والفحص كله داخل متصفحك.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

يعرف كاشف كل نوع من المفاتيح بشكله وخطوات إلغائه، والنوع الجديد الذي يظهر في الملفات المسربة يضاف إليه وإلى شرح منع تسريب البيانات في الكتاب.

- ما يفعله المطور حين يتسرب مفتاحه: يلغيه قبل أن يحقق، ثم يقرأ سجل استخدامه، ثم ينظف تاريخ المستودع (الفصل 9، أمن التطبيقات والتطوير الآمن)
- فحص الملف أو الرسالة قبل المشاركة، بحثا عن أرقام الآيبان والبطاقات وعناوين البريد التي يتكلم عنها فصل البيانات (الفصل 11، أمن البيانات والخصوصية)
- درس عملي في التوعية يجربه غير المختص، بعينة فيها أكثر من سر واحد (الفصل 17، العنصر البشري والتوعية الأمنية)

في [صفحة عن الأداة](https://siteq8.github.io/Kashif/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE).
