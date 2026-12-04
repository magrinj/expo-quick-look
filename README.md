<a href="https://magrinj.github.io/expo-quick-look/">
  <img src="./.github/assets/banner.png" alt="expo-quick-look: not a WebView, the system viewer" width="100%" />
</a>

<div align="center">

[![npm version](https://img.shields.io/npm/v/@magrinj/expo-quick-look?color=17A957)](https://www.npmjs.com/package/@magrinj/expo-quick-look)
[![npm downloads](https://img.shields.io/npm/dm/@magrinj/expo-quick-look?color=17A957)](https://www.npmjs.com/package/@magrinj/expo-quick-look)
[![CI](https://github.com/magrinj/expo-quick-look/actions/workflows/ci.yml/badge.svg)](https://github.com/magrinj/expo-quick-look/actions/workflows/ci.yml)
[![platforms](https://img.shields.io/badge/platforms-iOS%20%7C%20Android%20%7C%20Web-455049)](https://magrinj.github.io/expo-quick-look/docs/platform-differences/)
[![license](https://img.shields.io/npm/l/@magrinj/expo-quick-look?color=0F1411)](./LICENSE)

**[Documentation](https://magrinj.github.io/expo-quick-look/docs/)** · **[Quick start](#quick-start)** · **[API](https://magrinj.github.io/expo-quick-look/docs/api/preview-file/)** · **[Example app](./example)**

</div>

Native file preview for Expo. One call opens a local file or a URL in QuickLook on iOS, in the apps the user already has on Android, and in a new tab on the web. Remote files are downloaded for you, with your auth headers.

| iOS | Android |
|:---:|:-------:|
| <video src="https://github.com/user-attachments/assets/dea18630-4d38-425c-8839-73c46b2cbdfe" width="300" /> | <video src="https://github.com/user-attachments/assets/25238d03-597d-4609-aff7-a691e2a2714c" width="300" /> |

| Web |
|:---:|
| <video src="https://github.com/user-attachments/assets/e25183d0-8a7a-403e-83e4-6f4a007d2127" width="640" /> |

```ts
import ExpoQuickLook from '@magrinj/expo-quick-look';

await ExpoQuickLook.previewFile({
  uri: 'https://api.example.com/documents/123/download',
  requestOptions: {
    headers: { Authorization: `Bearer ${token}` },
  },
});
```

## Features

- 📄 **The system viewer.** `QLPreviewController` on iOS, an `ACTION_VIEW` chooser on Android, a browser tab on the web. No WebView, no PDF renderer to ship.
- 🌐 **URLs and auth.** URLs are downloaded with your headers and named from `Content-Disposition`, the URL path or `Content-Type`, so an endpoint without an extension still opens as a PDF.
- 🗂️ **Several files.** `previewFiles` opens one swipeable QuickLook preview on iOS.
- ✏️ **Markup on iOS.** Save edits into a copy or into the original, and get the paths back as events.
- 🔔 **Dismiss events on iOS.** `onWillDismiss` when the close animation starts, `onDismiss` when the preview is gone.
- 🖼️ **Thumbnails on iOS** with `QLThumbnailGenerator`.
- 🧪 **A Jest mock** at `@magrinj/expo-quick-look/mock`.

## Quick start

**Requirements:** an Expo [development build](https://docs.expo.dev/develop/development-builds/introduction/) (the module is not in Expo Go) and iOS 15.1 or later. The example app runs on Expo SDK 57.

**1. Install**

```sh
npx expo install @magrinj/expo-quick-look
```

**2. Rebuild the app**, for example with `npx expo run:ios` and `npx expo run:android`. There is no config plugin and nothing to configure.

**3. Preview a file**

```ts
await ExpoQuickLook.previewFile({ uri: 'https://example.com/report.pdf' });
```

> [!TIP]
> On iOS the promise resolves when the user closes the preview. On Android and the web it resolves as soon as the viewer opens. See [Platform differences](https://magrinj.github.io/expo-quick-look/docs/platform-differences/).

## Documentation

Everything is at **[magrinj.github.io/expo-quick-look](https://magrinj.github.io/expo-quick-look/docs/)**:

- [Guides](https://magrinj.github.io/expo-quick-look/docs/guides/remote-files/): remote files, authenticated downloads, multi-file preview, editing, events, thumbnails, web and testing
- [API reference](https://magrinj.github.io/expo-quick-look/docs/api/preview-file/): `previewFile`, `previewFiles`, `canPreview`, `generateThumbnail`, events and types
- [Platform differences](https://magrinj.github.io/expo-quick-look/docs/platform-differences/)
- [Troubleshooting](https://magrinj.github.io/expo-quick-look/docs/troubleshooting/): every error message and its cause

Coding agents can read the docs as [llms.txt](https://magrinj.github.io/expo-quick-look/llms.txt).

## Example app

[`example/`](./example) calls every function on iOS, Android and the web: local and remote files, authenticated downloads against a small test server, multi-file preview, markup, thumbnails and an event log.

## Author

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/magrinj"><img src="https://images.weserv.nl/?url=avatars.githubusercontent.com/u/3551795&w=160&h=160&fit=cover&mask=circle&output=png" width="80" alt="Jérémy Magrin" /></a><br />
      <b><a href="https://github.com/magrinj">Jérémy Magrin</a></b><br />
      <sub>Wrote the iOS, Android and web modules, the example app and the docs.</sub><br /><br />
      <a href="https://buymeacoffee.com/magrinj"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?logo=buymeacoffee&logoColor=000" alt="Buy me a coffee" /></a>
    </td>
  </tr>
</table>

<p align="center">
  <a href="https://useffect.sh/seal/magrinj/expo-quick-look"><img width="120" src="https://useffect.sh/seal/magrinj/expo-quick-look.svg" alt="Maintained by useffect.sh"></a><br />
  <sub>Jérémy is part of <a href="https://useffect.sh">useffect.sh</a>, a collective of senior React Native engineers.</sub>
</p>

### Contributors

<a href="https://github.com/magrinj/expo-quick-look/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=magrinj/expo-quick-look" alt="Contributors" />
</a>

Contributions are welcome: see [CONTRIBUTING.md](./.github/CONTRIBUTING.md).

## Acknowledgements

- [Expo Modules API](https://docs.expo.dev/modules/overview/), which the native code is written with.
- Apple's [QuickLook](https://developer.apple.com/documentation/quicklook) framework, which does the previewing, the markup and the thumbnails on iOS.
- [PDFObject](https://pdfobject.com) and [Lorem Picsum](https://picsum.photos), for the sample PDF and image in the example app.

## License

[MIT](./LICENSE)
