# \[既定のワークスペースを消去\] コマンド

## 概要

既定のワークスペースを消去します。

## 説明

このコマンドを実行すると、Windows デスクトップ上の EmEditor ウィンドウの位置と開いているファイルのフル
パス名、カーソル位置など、前回 [\[既定のワークスペースを保存\] コマンド](save_workspace) を実行した時の状態を消去します。

## 実行方法

- 既定のメニュー: なし
- [すべてのコマンド](../../glossary/allcommands): \[ファイル\] \- \[ワークスペース\] \- \[既定のワークスペースを消去\]
- ツール バー: なし
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_ERASE_WORKSPACE (4450)
```

## マクロ

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4450);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4450
```
