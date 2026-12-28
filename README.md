This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## Yönetim ve portföy ön izleme erişimi

`/yonetim` ve `/portfoy/oncesleme/*` yolları, geliştirme sunucusunda yerel çalışma için açıktır. Canlı veya diğer geliştirme dışı dağıtımlarda geçici HTTP Basic Auth parola kapısı kullanılır.

Dağıtım sağlayıcısının ortam değişkenlerine şu iki değeri ekleyin:

- `YESA_ADMIN_USER`: Yönetim giriş kullanıcı adı.
- `YESA_ADMIN_PASSWORD`: Güçlü ve benzersiz yönetim parolası.

Bu değerleri Git'e eklemeyin veya kaynak koda yazmayın. Her iki değişken de tanımlı değilse bu yollar güvenli varsayılan olarak `503` yanıtı verir ve herkese açılmaz. Bu geçici kapı, kalıcı çok kullanıcılı hesap/rol sistemi değildir; gerçek müşteri verileri veya çevrimiçi başvuru kayıtları etkinleştirilmeden önce kalıcı kimlik doğrulama ve yetkilendirme kurulmalıdır. Yönetim ekranındaki kayıtlar hâlâ yalnızca tarayıcıdaki IndexedDB/localStorage ön izleme alanında tutulur.

## Canonical site adresi ve arama motorları

Canlı yayına geçmeden önce dağıtım ortamında `NEXT_PUBLIC_SITE_URL` değişkenini sitenin gerçek ana adresiyle tanımlayın. Örnek biçim: `https://alanadiniz.com` (örnek adresi gerçek alan adınızla değiştirin; sonuna sayfa yolu eklemeyin).

Bu adres tanımlandığında Next.js metadata tabanı, `/sitemap.xml` ve `/robots.txt` doğru ana alan adına göre üretilir. Değişken tanımlı değilse sitemap boş kalır ve robots dosyası yanlış bir alan adına sitemap bağlantısı vermez. Bu değişken bir parola değildir; canlı site adresidir.

