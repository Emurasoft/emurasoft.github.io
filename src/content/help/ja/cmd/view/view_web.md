# \[Webブラウザー\] コマンド

## 概要

Webブラウザーの表示/非表示を切り替えます。

## 説明

Webブラウザーの表示/非表示を切り替えます。Microsoft Edge WebView2 ランタイムが利用できない場合、このコマンドは利用できません。

## 実行方法

- 既定のメニュー: \[表示\] \- \[Webブラウザー\]
- [すべてのコマンド](../../glossary/allcommands): \[表示\] \- \[Webブラウザー\]
- ツール バー: ![Webブラウザー](../../images/view_web.webp)
- ステータス バー: なし
- 既定のショートカット: なし

## プラグイン コマンド ID

```
EEID_VIEW_WEB (23243)
```

## マクロ

### \[JavaScript\]

```javascript
WebBar.Visible = !WebBar.Visible;
```

### \[VBScript\]

```vbscript
WebBar.Visible = Not WebBar.Visible
```
