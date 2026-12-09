# JDS Energy Orçamentos

App de orçamentos, agenda, clientes e recibos para serviços elétricos. Roda no navegador, pode ser instalado na tela inicial e funciona sem internet.

Os dados digitados ficam só no aparelho (IndexedDB) e não são enviados a este repositório. Use **Ajustes > Baixar backup** para guardar ou passar os dados para outro aparelho. **Nunca coloque o arquivo de backup aqui.**

## App Android

Baixe o APK mais recente no celular: [jds-energy.apk](https://github.com/Deeividblendon/jds-energy/releases/latest/download/jds-energy.apk). O Android vai pedir permissão para instalar apps desta fonte.

O APK é montado pelo GitHub Actions (`.github/workflows/android.yml`) a cada mudança no app, com [Capacitor](https://capacitorjs.com). A chave de assinatura fica só no segredo `ANDROID_KEYSTORE` do repositório; sem a mesma chave, o Android não aceita atualizar o app.
