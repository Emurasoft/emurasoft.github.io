# ShowTip メソッド (Window オブジェクト)

ツール チップを表示します。

### \[JavaScript\]

```javascript
ShowTip( strTip, flags );
```

### \[VBScript\]

```vbscript
ShowTip strTip, flags
```

## パラメーター

`strTip`

ツール チップに表示するテキストを指定します。テキストの長さは 3,999 文字を超えることができません。文字列には、次の形式を使用して、クリック可能なテキストを含めることができます: "\<a href="url"\>clickable text\</a\>"

`flags`

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| eeShowTipActiveString | マウス ポインターがポイントされているアクティブな文字列にツール チップを表示します。 |
| eeShowTipCurrentCaret | キャレット位置にツール チップを表示します。 |
| eeShowTipCurrentMouse | マウス ポインター位置にツール チップを表示します。 |
| eeShowTipHide | 既にツール チップが表示されている場合、非表示にします。 |

## バージョン

EmEditor Professional Version 16.9 以上で利用できます。
