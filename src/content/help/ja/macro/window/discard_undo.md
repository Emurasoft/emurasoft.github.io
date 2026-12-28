# DiscardUndo プロパティ (Window オブジェクト)

EmEditor が置換、挿入、削除の速度を改善するために元に戻す情報を破棄するかどうかを取得、または設定します。

### \[JavaScript\]

```javascript
b = DiscardUndo;
DiscardUndo = b;
```

### \[VBScript\]

```vbscript
b = DiscardUndo
DiscardUndo = b
```

## 解説

このプロパティは、マクロが終了すると false に戻ります。Window オブジェクトが EmEditor のウィンドウでない場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、元に戻すための情報を保持せずに、巨大ファイルの文字列を置換します。

```javascript
DiscardUndo = true;
document.selection.Replace( "apple", "orange", eeReplaceAll );
DiscardUndo = false;
```

## バージョン

EmEditor Professional Version 14.4 以上で利用できます。
