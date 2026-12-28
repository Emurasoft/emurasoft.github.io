# InsertDate メソッド (Selection オブジェクト)

時刻と日付を挿入します。

### \[JavaScript\]

```javascript
document.selection.InsertDate( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertDate nFlags
```

## 引数

`nFlags`

次の値のいずれかを指定します。

|     |     |
| --- | --- |
| eeDateTimeDate | 時刻、日付の順番に挿入します。 |
| eeDateDateTime | 日付、時刻の順番に挿入します。 |

## 解説

時刻と日付の形式は、 \[カスタマイズ\] ダイアログ ボックスの [\[形式\] ページ](../../dlg/customize/format/index) で設定できます。 \[システムの形式を使用する\] チェック ボックスがオンの場合は、Windows で設定された形式が使用されます。

## 例

### \[JavaScript\]

次の例では、日付と時刻を挿入します。

```javascript
document.selection.InsertDate( eeDateDateTime );
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
