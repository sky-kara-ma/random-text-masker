# ランダムテキストマスカー

任意のテキストを、ランダムに「█」に変換します。

![概要](assets/readme_screenshot.png)

<br><br>

## 使い方

1. テキスト欄に変換したいテキストを入力
2. スライダーで変換の程度を調整。右に行くほど█が増えます。
3. 変換を押す

<br><br>

## 変換処理

- 変換処理において、AIは一切使用しておりません。
- すべての変換処理は、分かち書きライブラリ「[BudouX](https://developers-jp.googleblog.com/2023/09/budoux-adobe.html)」を用いてブラウザ上で行われます。サーバーなどへの送信は一切発生しません。

## 備考

このサイトはゲーム「新月同行」にインスパイアされたものです。
（ファンメイドコンテンツであり公式とは一切関係ありません。）
みんなもやろう新月同行

<br><br><br><br>

----------- 以下、セットアップ方法 -----------

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
