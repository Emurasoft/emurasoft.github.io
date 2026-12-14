# \[絵文字を入力\] コマンド

## 概要

Windows の絵文字パネルを開いて、絵文字、顔文字、記号を入力します。

## 説明

カーソル位置に Windows の絵文字パネル (Windows ロゴ キー + ピリオドと同じパネル) を開きます。パネルで選択した絵文字、顔文字、記号は、カーソル位置に文字として入力されます。GIF などの画像は入力できません。このコマンドは Windows 10 バージョン 1709 以降で使用でき、文書が書き換え禁止の場合は使用できません。

## 実行方法

- 既定のメニュー: \[挿入\] \- \[絵文字\]
- [すべてのコマンド](../../glossary/allcommands): \[挿入\] \- \[絵文字\]
- ツール バー: ![絵文字を入力](../../images/insert_emoji.webp)
- ステータス バー: なし
- 既定のショートカット: なし
- 既定のショートカット (Mac): ⌃⌘Space

## プラグイン コマンド ID

```
EEID_INSERT_EMOJI (23294)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23294);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23294
```
