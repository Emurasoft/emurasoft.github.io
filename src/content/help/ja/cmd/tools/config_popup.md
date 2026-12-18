# \[構成の選択 (ポップアップ メニュー)\] コマンド

## 概要

ポップアップ メニューを表示して構成を選択します。

## 説明

ポップアップ メニューを表示して、\[指定する構成を選択\] コマンドと \[構成の定義\] コマンドから選択します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[ツール\] \- \[構成の選択\] \- \[構成の選択 (ポップアップ メニュー) (S)\]
- ツール バー: ![構成の選択](../../images/configpopup.webp) (右側の矢印の部分)
- ステータス バー: (構成名をダブル クリック)
- 既定のショートカット: SHIFT + F11
- 既定のショートカット (Mac): ⇧F11

## プラグイン コマンド ID

```
EEID_CONFIG_POPUP (4220)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4220);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4220
```
