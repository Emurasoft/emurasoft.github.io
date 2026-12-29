# ActiveString プロパティ (Document オブジェクト)

マウス ポインターがポイントしているアクティブな文字列を取得します。

### \[JavaScript\]

```javascript
document.ActiveString;
```

### \[VBScript\]

```vbscript
document.ActiveString
```

## 解説

このプロパティは、リンクなどのアクティブな文字列に対して EmEditor が実行するマクロで使用します。アクティブな文字列にマクロを割り当てるには、構成のプロパティの [\[リンク\] ページ](../../dlg/properties/link/index)を使用します。

## 例

### \[JavaScript\]

次の例では、アクティブな文字列の長さをツール チップに表示します。

```javascript
str = document.ActiveString;
ShowTip( str.length + " characters", eeShowTipActiveString );
```

## バージョン

EmEditor Professional Version 16.9 以上で利用できます。
