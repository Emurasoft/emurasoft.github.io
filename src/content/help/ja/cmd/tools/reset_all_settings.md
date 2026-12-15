# \[すべての設定をリセット\] コマンド

## 概要

EmEditor のすべての設定をリセットして EmEditor を再起動します。

## 説明

EmEditor のすべての設定をリセットして EmEditor を再起動します。確認の後、EmEditor はすべての文書を閉じ (変更された文書は保存するかどうか確認します)、ワークスペースを復元せずに再起動します。

## 実行方法

- 既定のメニュー: \[ツール\] \- \[すべての設定をリセット\]
- [すべてのコマンド](../../glossary/allcommands): \[ツール\] \- \[すべての設定をリセット\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_RESET_ALL (3860)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3860);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3860
```
