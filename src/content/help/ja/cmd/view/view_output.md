# \[アウトプット バー\] コマンド

## 概要

アウトプット バーの表示/非表示を切り替えます。

## 説明

アウトプット バーの表示/非表示を切り替えます。アウトプット バーでは、定義された外部ツールで、 [\[アウトプット バーを使用する\] チェック ボックス](../../dlg/tools/properties/index) がチェックされている場合に、外部ツールの標準出力と標準エラーを表示します。

## 実行方法

- 既定のメニュー: \[表示\] \- \[アウトプット\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[アウトプット バー\] \- \[アウトプット\]
- ツール バー: ![アウトプット バー](../../images/view_output.webp)
- ステータス バー: なし
- 既定のショートカット: Alt+2

## プラグイン コマンド ID

```
EEID_VIEW_OUTPUT (4420)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4420);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4420
```
