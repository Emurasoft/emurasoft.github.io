# \[書き換え禁止\] コマンド

## 概要

現在のファイルの書き換え禁止のオン/オフを切り替えます。

## 説明

書き換え禁止のオン/オフを切り替えます。書き換え禁止がオンの間は、文書を編集できません。

高速ビュー モードでは、書き換え禁止をオンにすると編集もオフになり、オフにすると編集できるようになります。文書に保存されていない編集内容がある場合は、保存するかどうかを確認します。詳細は、[高速ビュー モードで巨大ファイルを開いて編集する](../../howto/file/file_fast_view)を参照してください。

## 実行方法

- 既定のメニュー: \[編集\] \- \[書き換え禁止\]
- [すべてのコマンド](../../glossary/allcommands): \[編集\] \- \[高度な操作\] \- \[書き換え禁止\]
- ツール バー: ![書き換え禁止](../../images/read_only.webp)
- ステータス バー: \[書禁\] の項目をダブル クリック
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_READ_ONLY (4113)
```

## マクロ

### \[JavaScript\]

```javascript
document.ReadOnly=true;
or
document.ReadOnly=false;
```

### \[VBScript\]

```vbscript
document.ReadOnly=true
or
document.ReadOnly=false
```
